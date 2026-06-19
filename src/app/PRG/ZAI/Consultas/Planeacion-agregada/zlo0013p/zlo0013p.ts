import { Component, ChangeDetectionStrategy, signal, OnInit, ViewChild, ElementRef, Renderer2, inject } from '@angular/core';
import { Table } from 'primeng/table';
import { ModalImage } from '../modal-image/modal-image';
import { ModalApartado } from '../modal-apartado/modal-apartado';
import { ModalVentas } from '../modal-ventas/modal-ventas';
import { Filter } from '../filter/filter';
import { FilterPayload } from '../../../../../../models/zlo0013p.models/FilterPayload.model';
import { ZLO0013pService } from '../zlo0013p.service';
import { Estilo } from '../../../../../../models/DB/estilo-model';
import { SharedImportsModule } from '../../../../../common/shared-imports.module';
import { Columns } from '../../../../../../models/primeng.models/columns-primeng-model';
import { Breadcrumbs } from '../../../../../../models/primeng.models/breadcrums-primeng-model';
import { FormatNumberTablePipe } from '../../../../../../core/utils/format-number-table.pipe';
import { ExportExcel } from '../../../../../common/export-excel/export-excel';
import { MultiSelectModule } from 'primeng/multiselect';

@Component({
    selector: 'app-zlo0013-p',
    imports: [SharedImportsModule, MultiSelectModule, ModalImage, ModalVentas, ModalApartado, Filter, FormatNumberTablePipe, ExportExcel],

    templateUrl: './zlo0013p.html',
    styleUrl: './zlo0013p.css',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ZLO0013P implements OnInit {
    protected readonly zlo0013pService = inject(ZLO0013pService);
    protected readonly modalImageVisible = signal(false);
    protected readonly modalVentasData = signal<Estilo & { payload: FilterPayload }>({} as Estilo & { payload: FilterPayload });
    protected readonly modalImageData = signal<Estilo>({} as Estilo);
    protected readonly breadcrumbItems = signal<Breadcrumbs[]>([{ label: 'ZAI' }, { label: 'Analisis de informacion' }, { label: 'Consultas' }, { label: 'ZLO0013P' }]);
    protected readonly modalVentasVisible = signal(false);
    protected readonly modalApartadoVisible = signal(false);
    protected readonly modalApartadoData = signal<Estilo>({} as Estilo);
    protected readonly dataExcel = signal<any>({ columns: [], rows: [] });

    @ViewChild('tableAnalis', { read: ElementRef }) tableRef!: ElementRef;
    @ViewChild('tableAnalis') table!: Table;

    public ultimoFiltro: FilterPayload | undefined;
    setUltimoFiltro(payload: FilterPayload): void {
        this.ultimoFiltro = payload;
        this.filtrarDatos();
    }

    columnas: Columns[] = [
        { field: "MARCA", header: "MARCA" },
        { field: "ESTILO", header: "ESTILO" },
        { field: "COLOR", header: "COLOR" },
        { field: "TALLA", header: "TALLA" },
        { field: "TIPINV", header: "T/INV" },
        { field: "UNIVAA", header: "DOC. VEN. AÑO/ACT", class: "col-azul-celeste" },
        { field: "VALVAA", header: "VAL. VEN. AÑO/ACT" },
        { field: "UPRMAC", header: "PROM. MES" },
        { field: "NUMMES", header: "# MESES" },
        { field: "UVENRE", header: "UND VTAS. MES/ANT" },
        { field: "UVNRPR", header: "PERDIDA. VTAS" },
        { field: "UVNRPR", header: "PROM. PERDIDA VTAS" },
        { field: "INVAPA", header: "APARTADO VENDEDOR" },
        { field: "APAVXC", header: "APARTADO VENTA X CATALOGO" },
        { field: "INVPTE", header: "INVENTARIO DISPONIBLE" },
        { field: "INVPRO", header: "INVENTARIO PROCESO" },
        { field: "INVCOR", header: "INVENTARIO CORTADO" },
        { field: "INVPR1", header: "CORTE" },
        { field: "MESINV", header: "MESES INV ANTES MTP" },
        { field: "INVMTP", header: "INV. MTP" },
        { field: "MESINV", header: "MESES INV" },
        { field: "INVPG1", header: "PROGRAMA 1" },
        { field: "INVPG2", header: "PROGRAMA 2" },
        { field: "INVPGR", header: "PROGRAMA TOTAL" },
        { field: "LEATIE", header: "LEAD TIME" },
        { field: "NECPRO", header: "MESES PRG 12M" },
        { field: "UPRM1A", header: "PROM.MEN. 12M" },
        { field: "NUMME1", header: "# MESES 12M" },
        { field: "MESIN6", header: "MESES INV. 6M" },
        { field: "UPRM6A", header: "PROM. MEN. 6M" },
        { field: "NUMME6", header: "# MESES 6M" },
        { field: "UPRMAV", header: "PROM X MES AÑO/ANT" },
        { field: "NUMMEV", header: "# MESES AÑO/ANT" },
        { field: "DOCANT", header: "DOC. VEND. AÑO/ANT." },
        { field: "VALANT", header: "VALOR VENDIDO AÑO/ANT" },
        { field: "CODCAT", header: "CODIGO CATÁLOGO" },
        { field: "IMPORT", header: "IMPORTADO" },
        { field: "DOCVAL", header: "DOC. TOTALES" },
        { field: "NUEINV", header: "NUEVO INV." },
        { field: "BALANCE", header: "NUEVO BALANCE" },
        { field: "MATPRIMA", header: "MAT. PRIMA EN ALMACEN" }
    ];
    columnasSeleccionadas: Columns[] = []

    protected readonly dataSource = signal<any[]>([]);
    protected readonly dataTableDetailsFilters: string[] = ["ESTILO"];
    constructor(private renderer: Renderer2) { }

    filtrarDatos(searchVal: string = '0'): void {
        const payload: FilterPayload = this.ultimoFiltro as FilterPayload;
        if (!payload) return;

        this.zlo0013pService.list(payload, searchVal).subscribe({
            next: (response) => {
                this.dataSource.set(response.data);
                this.dataExcel.set({ columns: this.columnasSeleccionadas, rows: response.data });
            },
            error: (error) => {
                console.error('Error:', error);
            }
        });
    }

    protected onSearch(event: Event): void {
        const input = event.target as HTMLInputElement;
        const searchValue = input.value.trim();

        if (!searchValue) {
            // Si el campo está vacío, limpiar filtro y recargar datos sin filtro
            this.table.clear();
            if (this.ultimoFiltro) {
                this.filtrarDatos('0');
            }
            return;
        }
        this.table.clear();
        this.filtrarDatos(searchValue);
    }

    ngOnInit(): void {
        this.tableheader();
    }

    protected tableheader(): void {
        this.columnasSeleccionadas = this.columnas
    }

    protected onRowDblClick(element: any): void {
        if (element.TIPINV === 'TOTALE' || element.TIPINV === 'TOTALM' || element.TIPINV === 'TOTAL') {
            return;
        }

        this.modalVentasData.set({ estilo: element.ESTILO, payload: this.ultimoFiltro as FilterPayload });
        this.modalVentasVisible.set(true);
    }
    protected onModalVentasHide(): void {
        this.modalVentasVisible.set(false);
    }

    protected onEstiloClick(event: Event, element: any): void {
        event.stopPropagation();
        if (!element.ESTILO || !element.MARCA) {
            return;
        }
        this.modalImageData.set(new Estilo(element.ESTILO, undefined, element.COLOR));
        this.modalImageVisible.set(true);
    }

    protected onModalImageHide(): void {
        this.modalImageVisible.set(false);
        this.modalImageData.set(new Estilo());
    }

    protected onApartadoVendedorClick(event: Event, element: any): void {
        event.stopPropagation();
        if (!element.INVAPA || element.INVAPA === '0' || element.TIPINV === 'TOTALE' || element.TIPINV === 'TOTALM' || element.TIPINV === 'TOTAL') {
            return;
        }
        this.modalApartadoData.set(new Estilo(
            element.ESTILO,
            element.MARCA,
            element.COLOR,
            element.TALLA,
            [
                { data: 0, nombre: "vend" },
                { data: "Vendedores", nombre: "nombre" },
            ]
        ));
        this.modalApartadoVisible.set(true);
    }

    protected onApartadoCatalogoClick(event: Event, element: any): void {
        event.stopPropagation();
        if (!element.APAVXC || element.APAVXC === '0' || element.TIPINV === 'TOTALE' || element.TIPINV === 'TOTALM' || element.TIPINV === 'TOTAL') {
            return;
        }
        this.modalApartadoData.set(new Estilo(
            element.ESTILO,
            element.MARCA,
            element.COLOR,
            element.TALLA,
            [
                { data: 1, nombre: "vend" },
                { data: "Ventas por Catálogo", nombre: "nombre" },
            ]
        ));
        this.modalApartadoVisible.set(true);
    }

    protected onModalApartadoHide(): void {
        this.modalApartadoVisible.set(false);
        this.modalApartadoData.set(new Estilo());
    }

    protected isTotalRow(element: any): boolean {
        return element.TIPINV === 'TOTALE' || element.TIPINV === 'TOTALM' || element.TIPINV === 'TOTAL';
    }

    protected hideRows(event: any): void {
        const header = event.itemValue.header
        const isVisible = this.columnasSeleccionadas.some((col: any) => header === col.header)
        this.toggleColumnVisibility(header, isVisible);


    }
    protected toggleColumnVisibility(header: string, visible: boolean): void {
        const table = this.tableRef.nativeElement as HTMLElement;
        const headers = table.querySelectorAll('thead th');
        let colIndex = -1;

        // Buscar índice de columna por su texto
        headers.forEach((th, index) => {
            if (th.textContent?.trim() === header) {
                colIndex = index;
            }
        });

        if (colIndex === -1) return;

        const headerCell = headers[colIndex];
        const rows = table.querySelectorAll('tbody tr');

        if (visible) {
            if (headerCell) this.renderer.removeStyle(headerCell, 'display');
            rows.forEach(row => {
                const cell = row.querySelectorAll('td')[colIndex];
                if (cell) this.renderer.removeStyle(cell, 'display');
            });
        } else {
            if (headerCell) this.renderer.setStyle(headerCell, 'display', 'none');
            rows.forEach(row => {
                const cell = row.querySelectorAll('td')[colIndex];
                if (cell) this.renderer.setStyle(cell, 'display', 'none');
            });
        }
    }
}

