import {
  ChangeDetectionStrategy, Component, inject, signal,
  input, effect, output
} from '@angular/core';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ClientesShopifyService } from '../../database.service';
import { ClientesService } from '../../../../../common/clientes/clientes.service';
import { SharedImportsModule } from '../../../../../common/shared-imports.module';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-shopify-cliente',
  imports: [
    SharedImportsModule
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './shopify-cliente.html',
  styleUrl: './shopify-cliente.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopifyCliente {
  protected readonly clientesShopifyService = inject(ClientesShopifyService);
  protected readonly clientesService = inject(ClientesService);
  protected readonly messageService = inject(MessageService);
  protected readonly confirmationService = inject(ConfirmationService);

  visible = input<boolean>(false);
  onHide = output<void>();

  protected readonly isVisible = signal(false);
  protected readonly loadingBusqueda = signal(false);
  protected readonly loadingActualizacion = signal(false);

  protected readonly paises = ["GT", "CR", "HN", "SV", "RD", "NI", "INT"];
  protected paisSeleccionado = signal<string>("HN");

  protected emailBusqueda = signal<string>('');
  protected shopifyIdSeleccionado = signal<string | null>(null);
  protected clienteEncontrado = signal<any | null>(null);

  protected nuevoFirstName = signal<string>('');
  protected nuevoLastName = signal<string>('');
  protected nuevoCodcli = signal<string>('');
  protected maxCodcli = signal<any>(null);
  protected codcliOriginal = signal<string>('');

  constructor() {
    effect(() => {
      if (this.visible()) this.showModal();
    });
  }

  protected showModal(): void {
    this.isVisible.set(true);
    this.resetForm();
  }

  protected handleHide(): void {
    this.isVisible.set(false);
    this.resetForm();
    this.onHide.emit();
  }

  protected updateVisible(value: boolean): void {
    this.isVisible.set(value);
    if (!value) this.handleHide();
  }

  private resetForm(): void {
    this.emailBusqueda.set('');
    this.clienteEncontrado.set(null);
    this.shopifyIdSeleccionado.set(null);
    this.nuevoFirstName.set('');
    this.nuevoLastName.set('');
    this.nuevoCodcli.set('');
    this.maxCodcli.set(null);
    this.codcliOriginal.set('');
  }

  protected buscarClienteShopify(): void {
    const email = this.emailBusqueda().trim();
    const pais = this.paisSeleccionado();

    if (!email) {
      this.messageService.add({ severity: 'warn', summary: 'Atención', detail: 'Ingrese un email válido.' });
      return;
    }

    this.loadingBusqueda.set(true);
    this.clienteEncontrado.set(null);
    this.shopifyIdSeleccionado.set(null);
    this.maxCodcli.set(null);

    this.clientesService.getMaxId().subscribe({
      next: (res: any) => {
        const val = res.data;
        if (Array.isArray(val) && val.length > 0) {
          this.maxCodcli.set(Object.values(val[0])[0]);
        } else if (typeof val === 'object' && val !== null) {
          this.maxCodcli.set(Object.values(val)[0]);
        } else {
          this.maxCodcli.set(val);
        }
      },
      error: (err: any) => console.error('Error fetching max codcli', err)
    });

    this.clientesShopifyService.getClienteShopifyByEmail(pais, email).subscribe({
      next: (response) => {
        console.log(response)
        this.loadingBusqueda.set(false);
        const data = response?.data || response;

        const rawId: string = data?.id ?? '';
        const shopifyIdNumerico = rawId.split('/').pop() ?? '';

        if (!shopifyIdNumerico) {
          this.messageService.add({ severity: 'info', summary: 'Sin resultados', detail: `No se encontró en Shopify el email: ${email}` });
          return;
        }

        this.clienteEncontrado.set(data);
        this.shopifyIdSeleccionado.set(shopifyIdNumerico);

        // Prellenar los campos en base a lo que se encontró, para facilitar la edición
        this.nuevoFirstName.set(data?.firstName?.trim() || data?.name?.split(' ')[0] || '');
        this.nuevoLastName.set(data?.lastName?.trim() || data?.name?.split(' ').slice(1).join(' ') || '');

        let currentCodcli = '';
        if (data?.metafields?.edges) {
          const codcliEdge = data.metafields.edges.find((e: any) => e.node?.key === 'codcli');
          if (codcliEdge) {
            currentCodcli = codcliEdge.node.value;
          }
        }
        this.nuevoCodcli.set(currentCodcli || '');
        this.codcliOriginal.set(currentCodcli || '');

        this.messageService.add({ severity: 'success', summary: 'Encontrado', detail: 'Cliente encontrado en Shopify.' });
      },
      error: (err) => {
        console.error('Error al buscar en Shopify:', err);
        this.loadingBusqueda.set(false);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: `Ocurrió un error al buscar en Shopify.` });
      }
    });
  }

  protected confirmarActualizacion(): void {
    const id = this.shopifyIdSeleccionado();
    const firstName = this.nuevoFirstName().trim();
    const lastName = this.nuevoLastName().trim();
    const codcli = this.nuevoCodcli().trim();

    if (!id) return;
    if (!firstName && !lastName && !codcli) {
      this.messageService.add({ severity: 'warn', summary: 'Atención', detail: 'Debe ingresar al menos un dato (Nombre, Apellido o Código) para actualizar.' });
      return;
    }

    this.confirmationService.confirm({
      message: `¿Está seguro de actualizar el cliente de Shopify con los nuevos datos?`,
      header: 'Confirmar Actualización',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, actualizar',
      rejectLabel: 'Cancelar',
      accept: () => {
        this.ejecutarActualizacionShopify(id, firstName, lastName, codcli);
      }
    });
  }

  private ejecutarActualizacionShopify(id: string, firstName: string, lastName: string, codcli: string): void {
    const pais = this.paisSeleccionado();
    this.loadingActualizacion.set(true);

    const requests = [];

    if (codcli) {
      requests.push(this.clientesShopifyService.updateClienteShopifyCodeCli(pais, id, codcli));
    }
    if (firstName || lastName) {
      requests.push(this.clientesShopifyService.updateClienteShopifyName(pais, id, firstName, lastName));
    }
    if (codcli) {
      const email = this.clienteEncontrado()?.email
        || this.clienteEncontrado()?.defaultEmailAddress?.emailAddress
        || this.emailBusqueda().trim();
      const original = this.codcliOriginal();
      if (email && original) {
        requests.push(this.clientesShopifyService.actualizarCodcliEmail(original, email, codcli));
      }
    }

    if (requests.length === 0) {
      this.loadingActualizacion.set(false);
      return;
    }

    forkJoin(requests).subscribe({
      next: () => {
        this.loadingActualizacion.set(false);
        this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Actualización en Shopify completada correctamente.' });
        this.buscarClienteShopify();
      },
      error: (err) => {
        console.error('Error al actualizar Shopify:', err);
        this.loadingActualizacion.set(false);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Ocurrió un error en uno de los requests de actualización hacia Shopify.' });
        this.buscarClienteShopify();

      },
    });
  }
}
