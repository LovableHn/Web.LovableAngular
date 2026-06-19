import { Component, ChangeDetectionStrategy, inject, signal, input, output, effect } from '@angular/core';
import { Estilo } from '../../../../../../models/DB/estilo-model';
import { ZLO0013pService } from '../zlo0013p.service';
import { FilterPayload } from '../../../../../../models/zlo0013p.models/FilterPayload.model';
import { ListDetallesParams } from '../../../../../../models/zlo0013p.models/DetallesPayload.model';
import { Companias } from '../../../../../common/companias-select/companias';
import { SelectButton } from '../../../../../../models/primeng.models/select-button-primeng-model';
import { Select } from '../../../../../../models/primeng.models/select-primeng-model';
import { FormatNumberTablePipe } from '../../../../../../core/utils/format-number-table.pipe';
import { SharedImportsModule } from '../../../../../common/shared-imports.module';

@Component({
  selector: 'app-modal-ventas',
  imports: [SharedImportsModule, Companias, FormatNumberTablePipe],
  templateUrl: './modal-ventas.html',
  styleUrl: './modal-ventas.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ModalVentas {
  protected readonly zlo0013pService = inject(ZLO0013pService);

  // Inputs/outputs
  visible = input<boolean>(false);
  datos = input<Estilo & { payload: FilterPayload }>({} as Estilo & { payload: FilterPayload });
  onHide = output<void>();
  mode = input<'modal' | 'page'>('modal'); // 'modal' para dialog, 'page' para página completa

  // Inputs para modo page (desde zai-vision)
  estilo = input<string>('');
  marca = input<string>('');
  filterPayload = input<FilterPayload>({} as FilterPayload);
  companiaSeleccionada = input<Select>({ label: 'Solo Fabrica', value: '4' });

  // Outputs para modo page (hacia zai-vision)
  estiloChange = output<string>();
  companiaChange = output<Select>();
  filtroChange = output<FilterPayload>();

  anio = new Date().getFullYear().toString();

  protected readonly isVisible = signal(false);
  protected readonly estiloLocal = signal<string>('');
  protected readonly error = signal<string>('');
  protected readonly marcaLocal = signal<string>('');
  protected readonly companiaSeleccionadaLocal = signal<Select>({ label: 'Solo Fabrica', value: '4' });
  protected readonly filterPayloadLocal = signal<FilterPayload>({} as FilterPayload);
  protected readonly responsiveOptions = [
    { breakpoint: '1024px', numVisible: 3, numScroll: 3 },
    { breakpoint: '768px', numVisible: 2, numScroll: 2 },
    { breakpoint: '560px', numVisible: 1, numScroll: 1 }
  ];

  protected readonly dataTableDetailsFilters = signal([
    'MARCA ', 'ESTILO', 'COLOR', 'TALLA', 'TIPINV', 'UNIVAA', 'UPRMAC', 'NUMMES', 'UVENRE', 'UVNRPR', 'INVAPA', 'INVPTE', 'V1', 'V2', 'V3', 'V4', 'V5', 'V6', 'V7', 'V8', 'V9', 'V10', 'V11', 'V12', 'PV1', 'PV2', 'PV3', 'PV4', 'PV5', 'PV6', 'PV7', 'PV8', 'PV9', 'PV10', 'PV11', 'PV12']);
  protected readonly dataSourceResumen = signal<any[]>([])
  protected readonly dataSourceDetalles = signal<any[]>([])


  constructor() {
    // Effect para modo modal: sincronizar input visible() y datos
    effect(() => {
      if (this.mode() === 'modal') {
        this.isVisible.set(this.visible());
        this.estiloLocal.set(this.datos()?.estilo || "")
        this.loadResumen();
        if (!this.visible()) {
          this.error.set('');
        }
      }
    });

    // Effect para modo modal: sincronizar payload del input
    effect(() => {
      if (this.mode() === 'modal' && this.datos()?.payload) {
        this.filterPayloadLocal.set(this.datos().payload);
      }
    });

    // Effect para modo page: sincronizar inputs desde zai-vision
    effect(() => {
      if (this.mode() === 'page') {
        this.estiloLocal.set(this.estilo());
        this.marcaLocal.set(this.marca());
        this.companiaSeleccionadaLocal.set(this.companiaSeleccionada());
        this.filterPayloadLocal.set(this.filterPayload());
      }
    });

    // Effect para modo page: cargar detalles cuando cambie el payload
    effect(() => {
      const estilo = this.estiloLocal();

      if (estilo && this.mode() === 'page') {
        this.loadDetalles();
      }
    });

    // Effect para modo page: cargar resumen cuando cambie el estilo
    effect(() => {
      const estilo = this.estiloLocal();
      if (estilo && this.mode() === 'page') {
        this.loadResumen();
      }
    });
  }

  protected updateVisible(value: boolean): void {
    this.isVisible.set(value);
    if (!value) this.handleHide();
  }

  protected handleHide(): void {
    this.isVisible.set(false);
    this.onHide.emit();
  }

  protected loadResumen(): void {
    const estilo = this.estiloLocal();
    if (!estilo) return;

    this.zlo0013pService.listResumen(estilo, this.anio).subscribe({
      next: (response) => {
        this.dataSourceResumen.set(response.data);
      },
      error: (error) => {
        console.error('Error al cargar resumen:', error);
      }
    });

    if (this.mode() === 'modal') {
      this.loadDetalles();
    }
  }

  protected loadDetalles(): void {
    this.dataSourceDetalles.set([]);

    const payload = this.mode() === 'page'
      ? this.filterPayloadLocal()
      : this.datos()?.payload;

    const detallesPayload: ListDetallesParams = {
      Marca: payload?.marca?.value || payload?.marca?.label || '200',
      Plan: payload?.planificacionAgregada?.value || '4',
      Estado: payload?.analisisEstadistico?.value || '0',
      Inventarios: payload?.tipoInventario?.value || '1',
      Clasificacion: payload?.clasificacion?.value || '3',
      Orden: payload?.ordenarPor?.value || '1',
      Filtro: payload?.filtrarPor?.value || '3',
      Repro: payload?.noReprogramable?.value || '3',
      Btnor: payload?.direccion?.value || '0',
      Formato: payload?.formatoReporte?.value || '0',
      SearchVal: this.estiloLocal() || '',
      Anoactual: this.anio || '',
      GrupoCompania: this.companiaSeleccionadaLocal().value.toString() || '',
    };
    this.zlo0013pService.listDetalles(detallesPayload as ListDetallesParams).subscribe({
      next: (response) => {
        this.dataSourceDetalles.set(response.data);
      },
      error: (error) => {
        console.error('Error al cargar detalles:', error);
      }
    });
  }
  protected isTotalRow(element: any): boolean {
    return element.TIPINV === 'TOTALC';
  }

  protected onCompaniaSeleccionada(event: Select): void {
    this.companiaSeleccionadaLocal.set(event as SelectButton);
    this.loadDetalles();

    if (this.mode() === 'page') {
      this.companiaChange.emit(event);
    }
  }

  protected onEstiloChange(): void {
    const estilo = this.estiloLocal();
    if (this.mode() === 'page' && estilo) {
      this.estiloChange.emit(estilo);
    }
  }

  protected onFiltroChange(payload: FilterPayload): void {
    this.filterPayloadLocal.set(payload);
    if (this.mode() === 'page') {
      this.loadDetalles();
      this.filtroChange.emit(payload);
    }
  }

  protected volver(): void {
    window.location.href = 'https://portal.lovable.com.hn/LovablePHP/PRG/ZAI/ZLO0013P.php';
  }
}
