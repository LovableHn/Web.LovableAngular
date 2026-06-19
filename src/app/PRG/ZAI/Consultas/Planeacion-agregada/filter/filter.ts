import { ChangeDetectionStrategy, Component, OnInit, output, signal } from '@angular/core';
import { Select } from '../../../../../../models/primeng.models/select-primeng-model';
import { RadioButton } from '../../../../../../models/primeng.models/radio-button-primeng-model';
import { SelectButton } from '../../../../../../models/primeng.models/select-button-primeng-model';
import { FilterPayload } from '../../../../../../models/zlo0013p.models/FilterPayload.model';
import { SharedImportsModule } from '../../../../../common/shared-imports.module';
import { RadioButtonModule } from 'primeng/radiobutton';


@Component({
  selector: 'app-filter',
  imports: [SharedImportsModule, RadioButtonModule],
  templateUrl: './filter.html',
  styleUrl: './filter.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Filter implements OnInit {
  ngOnInit(): void {
    this.filtrar();
  }

  onFiltro = output<FilterPayload>();

  formatoReportes = signal<Select[]>([{ label: "Todos", value: "0" },
  { label: "Analisis de compras", value: "10" },
  { label: "Analisis de inventario", value: "20" },
  { label: "Detalle sin NR", value: "30" }
  ])
  planeacionAgregada = signal<Select[]>([{ label: "Todos", value: "4" },
  { label: "Plan 60 dias", value: "1" },
  { label: "Plan 90 dias", value: "2" },
  { label: "Plan 30 dias", value: "3" },
  ])
  analisisEstadistico = signal<Select[]>([{ label: "Ninguno", value: "0" },
  { label: "Doc. Vend. Año/Act", value: "1" },
  { label: "Valor Vendido Año/Act", value: "2" },
  { label: "Prom x Mes Año/Act", value: "3" },
  { label: "Perdida de Ventas", value: "4" },
  { label: "Promedio Perdida de Ventas", value: "5" },
  { label: "Inventario PTE", value: "6" },
  { label: "Inventario Proceso", value: "7" },
  { label: "Inventario Cortado", value: "8" },
  { label: "Corte", value: "9" },
  { label: "Programa 1", value: "10" },
  { label: "Programa 2", value: "11" },
  { label: "Programa Total", value: "12" },
  { label: "Meses Inv.", value: "13" },
  { label: "Meses Inv. Antes MTP", value: "14" },
  { label: "Doc. Vend. Año/Ant", value: "15" },
  { label: "Valor Vendido Año/Ant", value: "16" },
  { label: "Prom x Mes Año/Ant", value: "17" }
  ])
  direcciones = signal<SelectButton[]>([{ label: "Ascendente", value: "1" },
  { label: "Descendente", value: "2" },
  ])

  direccionSeleccionada: SelectButton = this.direcciones()[0];

  formatoReportesSeleccionado: Select = this.formatoReportes()[0]
  planeacionAgregadaSeleccionado: Select = this.planeacionAgregada()[0]
  analisisEstadisticoSeleccionado: Select = this.analisisEstadistico()[0]

  tipoInventario = signal<RadioButton[]>([{ label: "En Línea", value: "1" },
  { label: "Descontinuado", value: "2" },
  { label: "Todo", value: "3" }
  ])

  clasificacion = signal<RadioButton[]>([{ label: "Todo", value: "3" },
  { label: "Local", value: "1" },
  { label: "Importado", value: "2" },
  ])

  ordenarPor = signal<RadioButton[]>([{ label: "Estilo y color", value: "1" },
  { label: "Talla", value: "2" },
  ])
  filtrarPor = signal<RadioButton[]>([{ label: "Todo", value: "3" },
  { label: "<= Lead Time", value: "1" },
  { label: "<= Lead Time + 1 Mes", value: "2" },
  ])

  noReprogramable = signal<RadioButton[]>([{ label: "Todo", value: "3" },
  { label: "Si", value: "1" },
  { label: "No", value: "2" }
  ])

  tipoInventarioSeleccionado = this.tipoInventario()[0]
  clasificacionSeleccionado = this.clasificacion()[0]
  ordenarPorSeleccionado = this.ordenarPor()[0]
  filtrarPorSeleccionado = this.filtrarPor()[0]
  noReprogramableSeleccionado = this.noReprogramable()[0]

  marcas = signal<SelectButton[][]>([
    [
      { label: "Boutique", value: "100", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/100.GIF" },
      { label: "Lovable", value: "200", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/200.GIF" },
      { label: "Lovable Sock", value: "210", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/210.GIF" },
      { label: "Lovable Maternal", value: "240", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/240.png" },
      { label: "Lovable Body", value: "250", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/250.JPG" },
      { label: "Splash", value: "450", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/450.GIF" },
      { label: "Lovable Swimwear", value: "460", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/460.png" },
      { label: "Lovable Swimwear BL", value: "470", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/460.png" },
      { label: "Lovable Kids Splash", value: "480", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/480.png" },
      { label: "FEMINA", value: "500", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/500.GIF" },
      { label: "Lovable Teens", value: "550", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/550.GIF" },
      { label: "Lovable Kids", value: "600", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/600.GIF" },
      { label: "DOLCE Amore", value: "650", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/650.GIF" },
    ],
    [
      { label: "Le Gemme", value: "700", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/700.GIF" },
      { label: "Seduccion", value: "800", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/800.GIF" },
      { label: "French Curves", value: "900", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/900.GIF" },
      { label: "Encantos", value: "360", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/360.GIF" },
      { label: "Lovable Body CARE", value: "920", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/920.png" },
      { label: "Andros Kids", value: "930", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/930.GIF" },
      { label: "Andros JR", value: "940", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/940.GIF" },
      { label: "Andros", value: "950", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/950.GIF" },
      { label: "Andros Swimwear", value: "910", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/910.png" },
      { label: "Andros Kids Swimwear", value: "990", src: "" },
      { label: "Lovable SPORT", value: "230", src: "https://portal.lovable.com.hn/LovablePHP/assets/img/icons/230.GIF" },
      { label: "Otras marcas", value: "res", src: "" },
      { label: "Todas las marcas", value: "all", src: "" }
    ]
  ])
  marcaSeleccionada: SelectButton = this.marcas()[1][2];

  visible: boolean = false;

  showDialog() {
    this.visible = !this.visible;
  }

  filtrar() {
    const payload: FilterPayload = {
      formatoReporte: this.formatoReportesSeleccionado,
      planificacionAgregada: this.planeacionAgregadaSeleccionado,
      analisisEstadistico: this.analisisEstadisticoSeleccionado,
      tipoInventario: this.tipoInventarioSeleccionado,
      clasificacion: this.clasificacionSeleccionado,
      ordenarPor: this.ordenarPorSeleccionado,
      filtrarPor: this.filtrarPorSeleccionado,
      noReprogramable: this.noReprogramableSeleccionado,
      marca: this.marcaSeleccionada,
      direccion: this.direccionSeleccionada ?? { label: "Ninguno", value: "0" }
    }
    this.visible = false
    this.onFiltro.emit(payload);
  }

  resetearFiltros(): void {
    this.direccionSeleccionada = this.direcciones()[0];
    this.formatoReportesSeleccionado = this.formatoReportes()[0];
    this.planeacionAgregadaSeleccionado = this.planeacionAgregada()[0];
    this.analisisEstadisticoSeleccionado = this.analisisEstadistico()[0];
    this.tipoInventarioSeleccionado = this.tipoInventario()[0];
    this.clasificacionSeleccionado = this.clasificacion()[0];
    this.ordenarPorSeleccionado = this.ordenarPor()[0];
    this.filtrarPorSeleccionado = this.filtrarPor()[0];
    this.noReprogramableSeleccionado = this.noReprogramable()[0];
    this.marcaSeleccionada = this.marcas()[1][2];
  }

}
