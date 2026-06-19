import {
  ChangeDetectionStrategy, Component, inject, signal,
  input, effect, output, computed
} from '@angular/core';
import { ClientesShopifyService } from '../../database.service';
import { SharedImportsModule } from '../../../../../common/shared-imports.module';
import { MessageService, ConfirmationService } from 'primeng/api';

@Component({
  selector: 'app-recuperacion-backup',
  imports: [
    SharedImportsModule
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './recuperacion-backup.html',
  styleUrl: './recuperacion-backup.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecuperacionBackup {
  protected readonly clientesShopifyService = inject(ClientesShopifyService);
  protected readonly messageService = inject(MessageService);
  protected readonly confirmationService = inject(ConfirmationService);

  visible = input<boolean>(false);
  onHide = output<void>();

  protected readonly isVisible = signal(false);
  protected readonly recovering = signal(false);

  // Búsqueda Única para Actualizar
  protected codcliUnico = signal<string>('');
  protected dataBusqueda = signal<any[]>([]);
  protected loading = signal(false);
  protected crearNuevo = signal<boolean>(true);

  // View state: 'email' | 'codcli'
  protected agrupacionModo = signal<'email' | 'codcli'>('email');

  // Selecciones
  protected produccionSeleccionado = signal<any | null>(null);
  protected respaldoSeleccionado = signal<any | null>(null);

  /** Agrupa los resultados de dataBusqueda según el modo activo */
  protected readonly gruposAgrupados = computed(() => {
    const mapa = new Map<string | number, any[]>();
    const modo = this.agrupacionModo();

    for (const item of this.dataBusqueda()) {
      let key: string | number;
      if (modo === 'email') {
        key = (item.EMAIL || '').trim() || 'Sin Email';
      } else {
        key = item.CODCLI as number;
      }

      if (!mapa.has(key)) mapa.set(key, []);
      mapa.get(key)!.push(item);
    }
    return Array.from(mapa.entries()).map(([llave, registros]) => ({
      llave,
      registros
    }));
  });

  constructor() {
    effect(() => {
      if (this.visible()) this.showModal();
    });
  }

  protected showModal(): void {
    this.isVisible.set(true);
    this.dataBusqueda.set([]);
    this.produccionSeleccionado.set(null);
    this.respaldoSeleccionado.set(null);
    this.crearNuevo.set(false);
  }

  protected handleHide(): void {
    this.isVisible.set(false);
    this.dataBusqueda.set([]);
    this.produccionSeleccionado.set(null);
    this.respaldoSeleccionado.set(null);
    this.crearNuevo.set(false);

    this.onHide.emit();
  }

  protected updateVisible(value: boolean): void {
    this.isVisible.set(value);
    if (!value) this.handleHide();
  }

  protected buscarUnico(): void {
    const cod = parseInt(this.codcliUnico().trim(), 10);
    if (isNaN(cod) || cod <= 0) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Debe ingresar un código válido.',
      });
      return;
    }

    this.loading.set(true);
    this.dataBusqueda.set([]);
    this.produccionSeleccionado.set(null);
    this.respaldoSeleccionado.set(null);

    // Usamos el mismo endpoint que compara pero enviando un solo código
    this.clientesShopifyService.compararClientesBackup([cod]).subscribe({
      next: (response) => {
        this.dataBusqueda.set(response.data ?? []);
        this.loading.set(false);

        if (!response.data || response.data.length === 0) {
          this.messageService.add({ severity: 'info', summary: 'Sin resultados', detail: 'No se encontraron datos.' });
        }
      },
      error: (error) => {
        console.error('Error al buscar cliente único:', error);
        this.loading.set(false);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Ocurrió un error en la búsqueda.' });
      }
    });
  }

  protected setAgrupacionModo(modo: 'email' | 'codcli'): void {
    this.agrupacionModo.set(modo);
  }

  protected setRespaldo(item: any): void {
    this.respaldoSeleccionado.set(item);
  }

  protected setProduccion(item: any): void {
    this.produccionSeleccionado.set(item);
  }

  protected confirmarActualizacion(): void {
    const produccion = this.produccionSeleccionado();
    const respaldo = this.respaldoSeleccionado();

    if (!produccion) {
      this.messageService.add({ severity: 'warn', summary: 'Atención', detail: 'Seleccione un registro de Producción.' });
      return;
    }
    if (!respaldo) {
      this.messageService.add({ severity: 'warn', summary: 'Atención', detail: 'Seleccione un registro de Respaldo.' });
      return;
    }

    console.log('Datos de producción a afectar:', produccion);
    console.log('Datos de respaldo a usar:', respaldo);

    this.confirmationService.confirm({
      message: `¿Estás seguro de actualizar el cliente <strong>${produccion.NOMBRE}</strong> de producción con los datos de backup del código <strong>${respaldo.NOMBRE}</strong>?`,
      header: '1. Confirmar Actualización de Base de Datos',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, actualizar BD',
      rejectLabel: 'Cancelar',
      accept: () => {
        this.ejecutarActualizacionBD(produccion, respaldo);
      }
    });
  }

  private ejecutarActualizacionBD(produccion: any, respaldo: any): void {
    this.recovering.set(true);

    const payload = {
      clienteProduccion: produccion,
      clienteRespaldo: respaldo,
      crearNuevo: this.crearNuevo()
    };

    this.clientesShopifyService.recuperarClientesBackup(payload).subscribe({
      next: (response) => {
        const { pais, newCodcli } = response.data as any;

        if (!pais) {
          this.recovering.set(false);
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'El servidor no devolvió el país.' });
          return;
        }

        this.recovering.set(false);
        this.messageService.add({
          severity: 'success',
          summary: 'Actualización Exitosa',
          detail: `El cliente fue actualizado correctamente en la base de datos.`,
        });

        const emailProduccion = produccion.EMAIL?.trim() || '';
        const emailRespaldo = respaldo.EMAIL?.trim() || '';
        const nuevoCodcli = newCodcli;
        const respaldoCodcli = respaldo.CODCLI;
        const nuevoNombre = respaldo.NOMBRE;

        if (emailProduccion) {
          this.confirmationService.confirm({
            message: `Cliente actualizado en BD. ¿Quieres buscar en Shopify el email de producción (<strong>${emailProduccion}</strong>)?`,
            header: '2. Buscar en Shopify Producción',
            icon: 'pi pi-search',
            acceptLabel: 'Sí, buscar en Shopify',
            rejectLabel: 'Saltar',
            accept: () => {
              this.buscarYActualizarProduccionShopify(pais, emailProduccion, emailRespaldo, nuevoCodcli, respaldoCodcli, nuevoNombre);
            },
            reject: () => {
              this.preguntarActualizarRespaldoShopify(pais, emailRespaldo, respaldoCodcli, nuevoNombre);
            }
          });
        } else {
          this.preguntarActualizarRespaldoShopify(pais, emailRespaldo, respaldoCodcli, nuevoNombre);
        }
      },
      error: (error) => {
        this.recovering.set(false);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Ocurrió un error al ejecutar la actualización en BD.' });
      }
    });
  }

  private buscarYActualizarProduccionShopify(pais: string, emailProd: string, emailResp: string, nuevoCodcli: number, respaldoCodcli: number, nuevoNombre: string): void {
    this.recovering.set(true);
    this.clientesShopifyService.getClienteShopifyByEmail(pais, emailProd).subscribe({
      next: (shopifyResponse) => {
        this.recovering.set(false);
        const rawId: string = shopifyResponse?.id ?? shopifyResponse?.data?.id ?? '';
        const shopifyIdNumerico = rawId.split('/').pop() ?? '';

        if (!shopifyIdNumerico) {
          this.messageService.add({ severity: 'warn', summary: 'No encontrado', detail: `No se encontró en Shopify el email de producción: ${emailProd}` });
          this.preguntarActualizarRespaldoShopify(pais, emailResp, respaldoCodcli, nuevoNombre);
          return;
        }

        this.confirmationService.confirm({
          message: `Cliente producción encontrado en Shopify (ID: <code>${shopifyIdNumerico}</code>). ¿Quieres actualizar su código de cliente a <strong>${nuevoCodcli}</strong>?`,
          header: 'Actualizar Shopify Producción',
          icon: 'pi pi-shopping-cart',
          acceptLabel: 'Sí, actualizar',
          rejectLabel: 'Saltar',
          accept: () => {
            this.recovering.set(true);
            this.clientesShopifyService.updateClienteShopifyCodeCli(pais, shopifyIdNumerico, String(nuevoCodcli)).subscribe({
              next: () => {
                this.recovering.set(false);
                this.messageService.add({ severity: 'success', summary: '¡Listo!', detail: `Codcli actualizado para producción en Shopify.` });
                this.preguntarActualizarRespaldoShopify(pais, emailResp, respaldoCodcli, nuevoNombre);
              },
              error: () => {
                this.recovering.set(false);
                this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Ocurrió un error al actualizar código en Shopify Producción.' });
                this.preguntarActualizarRespaldoShopify(pais, emailResp, respaldoCodcli, nuevoNombre);
              }
            });
          },
          reject: () => {
            this.preguntarActualizarRespaldoShopify(pais, emailResp, respaldoCodcli, nuevoNombre);
          }
        });
      },
      error: (err) => {
        this.recovering.set(false);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: `No se pudo buscar en Shopify.` });
        this.preguntarActualizarRespaldoShopify(pais, emailResp, respaldoCodcli, nuevoNombre);
      }
    });
  }

  private preguntarActualizarRespaldoShopify(pais: string, emailResp: string, respaldoCodcli: number, nuevoNombre: string): void {
    if (!emailResp) {
      this.finalizarLimpieza();
      return;
    }
    this.confirmationService.confirm({
      message: `Por último, ¿Quieres buscar en Shopify el email de respaldo (<strong>${emailResp}</strong>)?`,
      header: '3. Buscar en Shopify Respaldo',
      icon: 'pi pi-search',
      acceptLabel: 'Sí, buscar en Shopify',
      rejectLabel: 'Terminar',
      accept: () => {
        this.buscarYActualizarRespaldoShopify(pais, emailResp, respaldoCodcli, nuevoNombre);
      },
      reject: () => {
        this.finalizarLimpieza();
      }
    });
  }

  private buscarYActualizarRespaldoShopify(pais: string, emailResp: string, respaldoCodcli: number, nuevoNombre: string): void {
    this.recovering.set(true);
    this.clientesShopifyService.getClienteShopifyByEmail(pais, emailResp).subscribe({
      next: (shopifyResponse) => {
        this.recovering.set(false);
        const rawId: string = shopifyResponse?.id ?? shopifyResponse?.data?.id ?? '';
        const shopifyIdNumerico = rawId.split('/').pop() ?? '';

        if (!shopifyIdNumerico) {
          this.messageService.add({ severity: 'warn', summary: 'No encontrado', detail: `No se encontró en Shopify el email de respaldo: ${emailResp}` });
          this.finalizarLimpieza();
          return;
        }

        this.confirmationService.confirm({
          message: `Cliente respaldo encontrado en Shopify (ID: <code>${shopifyIdNumerico}</code>). ¿Quieres actualizar su codcli a <strong>${respaldoCodcli}</strong> y su nombre a <strong>${nuevoNombre}</strong>?`,
          header: 'Actualizar Shopify Respaldo',
          icon: 'pi pi-shopping-cart',
          acceptLabel: 'Sí, actualizar ambos',
          rejectLabel: 'Terminar',
          accept: () => {
            this.ejecutarActualizarShopifyRespaldo(pais, shopifyIdNumerico, respaldoCodcli, nuevoNombre);
          },
          reject: () => {
            this.finalizarLimpieza();
          }
        });
      },
      error: () => {
        this.recovering.set(false);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: `Fallo al buscar en Shopify.` });
        this.finalizarLimpieza();
      }
    });
  }

  private ejecutarActualizarShopifyRespaldo(pais: string, shopifyId: string, nuevoCodcli: number, nuevoNombre: string): void {
    this.recovering.set(true);
    this.clientesShopifyService.updateClienteShopifyCodeCli(pais, shopifyId, String(nuevoCodcli)).subscribe({
      next: () => {
        this.clientesShopifyService.updateClienteShopifyName(pais, shopifyId, nuevoNombre).subscribe({
          next: () => {
            this.recovering.set(false);
            this.messageService.add({ severity: 'success', summary: '¡Listo!', detail: `Actualizado codcli y nombre en Shopify Respaldo.` });
            this.finalizarLimpieza();
          },
          error: () => {
            this.recovering.set(false);
            this.messageService.add({ severity: 'warn', summary: 'Advertencia', detail: `Se actualizó codcli pero falló el nombre.` });
            this.finalizarLimpieza();
          }
        });
      },
      error: () => {
        this.recovering.set(false);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: `Ocurrió un error al actualizar Shopify Respaldo.` });
        this.finalizarLimpieza();
      }
    });
  }

  private finalizarLimpieza(): void {
    this.dataBusqueda.set([]);
    this.produccionSeleccionado.set(null);
    this.respaldoSeleccionado.set(null);
    this.crearNuevo.set(false);
  }
}
