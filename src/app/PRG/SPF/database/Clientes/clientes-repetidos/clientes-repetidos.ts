import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal, model, output, effect } from '@angular/core';
import { ClientesService } from '../../../../../common/clientes/clientes.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ClientesShopifyService } from '../../database.service';
import { SharedImportsModule } from '../../../../../common/shared-imports.module';

@Component({
  selector: 'app-clientes-repetidos',
  imports: [SharedImportsModule],
  templateUrl: './clientes-repetidos.html',
  styleUrl: './clientes-repetidos.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ConfirmationService, MessageService]
})
export class ClientesRepetidos implements OnInit {
  protected readonly clientesService = inject(ClientesService);
  protected readonly clientesShopifyService = inject(ClientesShopifyService);
  protected readonly confirmationService = inject(ConfirmationService);
  protected readonly messageService = inject(MessageService);

  visible = model<boolean>(false);
  onHide = output<void>();
  protected readonly isVisible = signal(false);
  protected readonly gruposCodcli = signal<any[]>([]);
  protected readonly loadingGrupos = signal<boolean>(false);
  protected readonly filtroCodcli = signal<string>('');
  protected readonly gruposFiltrados = computed(() => {
    const filtro = this.filtroCodcli().trim().toLowerCase();
    if (!filtro) return this.gruposCodcli();
    return this.gruposCodcli().filter(g => String(g.EMAIL).toLowerCase().includes(filtro));
  });

  protected readonly detallesCliente = signal<any[]>([]);
  protected readonly loadingDetalles = signal<boolean>(false);
  protected readonly codcliSeleccionado = signal<string | number | null>(null);

  ngOnInit(): void {
    this.cargarGrupos();
  }

  constructor() {
    effect(() => {
      if (this.visible()) this.showModal();
    });
  }
  private cargarGrupos(): void {
    this.loadingGrupos.set(true);
    this.clientesService.getClientesAgrupados().subscribe({
      next: (response: any) => {
        this.loadingGrupos.set(false);
        this.gruposCodcli.set(response.data || []);
      },
      error: (error: any) => {
        console.error('Error cargando clientes agrupados:', error);
        this.loadingGrupos.set(false);
      }
    });
  }

  protected verDetalles(codcli: string | number): void {
    this.codcliSeleccionado.set(codcli);
    this.loadingDetalles.set(true);
    // Usamos el nuevo endpoint para repetidos
    this.clientesService.getClientesRepetidos(String(codcli)).subscribe({
      next: (response: any) => {
        this.loadingDetalles.set(false);
        this.detallesCliente.set(response.data || []);
      },
      error: (error: any) => {
        console.error(`Error cargando detalles para codcli ${codcli}:`, error);
        this.loadingDetalles.set(false);
      }
    });
  }

  protected showModal(): void {
    this.isVisible.set(true);
  }

  protected handleHide(): void {
    this.visible.set(false);
    this.isVisible.set(false);
    this.onHide.emit();
  }

  protected updateVisible(value: boolean): void {
    this.isVisible.set(value);
    if (!value) this.handleHide();
  }

  protected copiarQuery(): void {
    const clientes = this.detallesCliente();
    if (!clientes || clientes.length === 0) return;

    const emailsSet = new Set<string>();
    const codclisSet = new Set<string>();

    clientes.forEach(c => {
      const email = typeof c.EMAIL === 'string' ? c.EMAIL.trim() : '';
      if (email) emailsSet.add(`'${email}'`);
      const codcli = c.CODCLI !== undefined && c.CODCLI !== null ? String(c.CODCLI).trim() : '';
      if (codcli) codclisSet.add(codcli);
    });

    const emailsPart = Array.from(emailsSet).join(', ');
    const codclisPart = Array.from(codclisSet).join(', ');
    const query = `select RRN(T), T.* from marvin  /lo1145 T where email in   (${emailsPart})   or   codcli   in   (${codclisPart})`;

    const copiar = (text: string) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          this.messageService.add({ severity: 'success', summary: 'Copiado', detail: 'Query copiada al portapapeles.' });
        }).catch(() => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo copiar el texto.' });
        });
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed'; ta.style.left = '-999999px'; ta.style.top = '-999999px';
        document.body.appendChild(ta);
        ta.focus(); ta.select();
        try {
          const ok = document.execCommand('copy');
          this.messageService.add({ severity: ok ? 'success' : 'error', summary: ok ? 'Copiado' : 'Error', detail: ok ? 'Query copiada al portapapeles.' : 'No se pudo copiar.' });
        } catch (e) {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al copiar.' });
        }
        document.body.removeChild(ta);
      }
    };

    copiar(query);
  }

  protected confirmarEliminacion(cliente: any): void {
    if (!cliente.CODCLI || !cliente.EMAIL) {
      this.messageService.add({ severity: 'warn', summary: 'Atención', detail: 'El registro no tiene CODCLI o EMAIL válido para eliminar.' });
      return;
    }

    this.confirmationService.confirm({
      message: `¿Estás seguro de que deseas eliminar este registro (Email: ${cliente.EMAIL})?`,
      header: 'Confirmar Eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      accept: () => {
        this.eliminarRegistro(cliente);
      }
    });
  }

  private eliminarRegistro(cliente: any): void {
    this.clientesShopifyService.eliminarDireccionVacia(cliente.CODCLI, cliente.EMAIL, cliente.RRN).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Registro eliminado correctamente.' });
        const codcliActual = this.codcliSeleccionado();
        if (codcliActual) {
          this.verDetalles(codcliActual);
        }
      },
      error: (err) => {
        console.error('Error al eliminar registro:', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Ocurrió un error al intentar eliminar el registro.' });
      }
    });
  }

  protected confirmarRecuperarBackend(cliente: any): void {
    if (!cliente.CODCLI || !cliente.EMAIL) {
      this.messageService.add({ severity: 'warn', summary: 'Atención', detail: 'El registro no tiene CODCLI o EMAIL válido.' });
      return;
    }
    this.confirmationService.confirm({
      message: `¿Deseas eliminar el registro (Email: ${cliente.EMAIL}) y luego crear su backup desde el backend?`,
      header: 'Confirmar Recuperar de Backend',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, continuar',
      rejectLabel: 'Cancelar',
      accept: () => {
        this.recuperarBackend(cliente);
      }
    });
  }

  private recuperarBackend(cliente: any): void {
    this.clientesShopifyService.eliminarDireccionVacia(cliente.CODCLI, cliente.EMAIL, cliente.RRN).subscribe({
      next: () => {
        this.clientesShopifyService.crearBackup(String(cliente.CODCLI)).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Registro eliminado y backup creado correctamente.' });
            const codcliActual = this.codcliSeleccionado();
            if (codcliActual) this.verDetalles(codcliActual);
          },
          error: (err) => {
            console.error('Error al crear backup:', err);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Registro eliminado, pero ocurrió un error al crear el backup.' });
          }
        });
      },
      error: (err) => {
        console.error('Error al eliminar registro:', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Ocurrió un error al intentar eliminar el registro.' });
      }
    });
  }
}
