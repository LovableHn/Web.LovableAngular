import { Component, ChangeDetectionStrategy, signal, OnInit, ViewChild, ElementRef, Renderer2, inject } from '@angular/core';
import { OrdenesService } from '../../../../../common/ordenes/ordenes.service';
import { Columns } from '../../../../../../models/primeng.models/columns-primeng-model';
import { Breadcrumbs } from '../../../../../../models/primeng.models/breadcrums-primeng-model';
import { SharedImportsModule } from '../../../../../common/shared-imports.module';
import { Table } from 'primeng/table';

@Component({
  selector: 'app-ordenes',
  imports: [
    SharedImportsModule,
  ],
  templateUrl: './ordenes.html',
  styleUrl: './ordenes.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Ordenes implements OnInit {
  protected readonly ordenesService = inject(OrdenesService);

  protected readonly dataSource = signal<any[]>([]);
  protected readonly loading = signal<boolean>(false);

  protected readonly paises = ["GT", "CR", "HN", "SV", "RD", "NI", "INT"];
  protected paisSeleccionado = signal<string>("HN");

  protected readonly breadcrumbItems = signal<Breadcrumbs[]>([
    { label: 'SPF' },
    { label: 'Base de Datos' },
    { label: 'Órdenes en Línea' },
  ]);

  @ViewChild('tableOrdenes', { read: ElementRef }) tableRef!: ElementRef;
  @ViewChild('tableOrdenes') table!: Table;

  columnas: Columns[] = [
    { field: 'SITWEB', header: 'Sitio Web' },
    { field: 'NUMORD', header: 'No. Orden' },
    { field: 'CODCLI', header: 'Código Cliente' },
    { field: 'NOMCLI', header: 'Nombre Cliente' },
    { field: 'DIRENV', header: 'Dirección Envío' },
    { field: 'METPAG', header: 'Médodo Pago' },
    { field: 'TOTUNI', header: 'Total Unidades' },
    { field: 'SUBTOT', header: 'Subtotal' },
    { field: 'DESCUE', header: 'Descuento' },
    { field: 'TIPDES', header: 'Tipo Descuento' },
    { field: 'NOMDES', header: 'Nombre Descuento' },
    { field: 'COSENV', header: 'Costo Envío' },
    { field: 'IMPUES', header: 'Impuesto' },
    { field: 'TOTORD', header: 'Total Orden' },
    { field: 'FECHAS', header: 'Fecha' },
    { field: 'ORDSTS', header: 'Estado Orden' },
  ];

  columnasSeleccionadas: Columns[] = [];
  expandedRows = {};

  constructor(private renderer: Renderer2) { }

  ngOnInit(): void {
    this.columnasSeleccionadas = this.columnas;
    this.loadOrdenes();
  }

  protected onChangePais(): void {
    this.loadOrdenes();
  }

  protected loadOrdenes(): void {
    this.loading.set(true);
    this.ordenesService.getOrdenesEnLinea(this.paisSeleccionado()).subscribe({
      next: (response: any) => {
        this.dataSource.set(response.data || []);
        this.loading.set(false);
      },
      error: (error: any) => {
        console.error('Error cargando órdenes:', error);
        this.loading.set(false);
      },
    });
  }

  protected onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    const searchValue = input.value.trim();
    if (!searchValue) {
      this.table.clear();
      return;
    }
    this.table.filterGlobal(searchValue, 'contains');
  }

  protected hideRows(event: any): void {
    const header = event.itemValue.header;
    const isVisible = this.columnasSeleccionadas.some((col: any) => header === col.header);
    this.toggleColumnVisibility(header, isVisible);
  }

  protected toggleColumnVisibility(header: string, visible: boolean): void {
    const table = this.tableRef.nativeElement as HTMLElement;
    const headers = table.querySelectorAll('thead.p-datatable-thead:first-child th');
    let colIndex = -1;

    headers.forEach((th, index) => {
      // Offset by 1 to ignore expansion row toggle column
      // actually, let's keep it robust
      if (th.textContent?.trim() === header) {
        colIndex = index;
      }
    });

    if (colIndex === -1) return;

    const headerCell = headers[colIndex];
    const rows = table.querySelectorAll('tbody.p-datatable-tbody > tr:not(.p-datatable-row-expansion)');

    if (visible) {
      if (headerCell) this.renderer.removeStyle(headerCell, 'display');
      rows.forEach((row) => {
        const cell = row.querySelectorAll('td')[colIndex];
        if (cell) this.renderer.removeStyle(cell, 'display');
      });
    } else {
      if (headerCell) this.renderer.setStyle(headerCell, 'display', 'none');
      rows.forEach((row) => {
        const cell = row.querySelectorAll('td')[colIndex];
        if (cell) this.renderer.setStyle(cell, 'display', 'none');
      });
    }
  }
}
