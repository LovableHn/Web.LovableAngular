import { ChangeDetectionStrategy, Component, OnInit, signal, inject } from '@angular/core';
import { ExportExcel } from '../../../../../common/export-excel/export-excel';

import { FormatNumberTablePipe } from '../../../../../../core/utils/format-number-table.pipe';
import { Zlo0001pService } from '../zlo0001p.service';
import { Zlo0001pFilterPayload } from '../../../../../../models/zlo0001p.models/FilterPayload.model';
import { Zlo0001pMerged, Zlo0001pCia } from '../../../../../../models/zlo0001p.models/zlo0001p.model';
import { Columns } from '../../../../../../models/primeng.models/columns-primeng-model';
import { Breadcrumbs } from '../../../../../../models/primeng.models/breadcrums-primeng-model';
import { forkJoin, of, Observable } from 'rxjs';
import { ApiResponse } from '../../../../../../models/api-response-models';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { SharedImportsModule } from '../../../../../common/shared-imports.module';

@Component({
  selector: 'app-zlo0001-p',
  standalone: true,
  imports: [
    SharedImportsModule, ExportExcel, FormatNumberTablePipe
  ],
  templateUrl: './index.html',
  styleUrl: './index.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ZLO0001P implements OnInit {
  protected readonly zlo0001pService = inject(Zlo0001pService);
  protected readonly router = inject(Router);

  protected readonly breadcrumbItems = signal<Breadcrumbs[]>([
    { label: 'ZFA' },
    { label: 'Finanzas' },
    { label: 'ZLO0001P' }
  ]);

  // Filtros
  protected isSearching = signal<boolean>(false);
  protected companias = signal<Zlo0001pCia[]>([]);

  // Variables del formulario
  protected compFiltro = signal<number>(0);
  protected fechaFiltro = signal<string>(new Date().toISOString().slice(0, 10).replace(/-/g, '')); // formato YYYYMMDD
  protected fechaFiltroInput = signal<string>(new Date().toISOString().slice(0, 10)); // formato YYYY-MM-DD
  protected tipoReporte = signal<number>(3); // 1: Unidades, 2: Transacciones, 3: Valores Dolares, 4: Valores Moneda Nacional

  protected tipoOpciones = [
    { label: 'Unidades', value: 1 },
    { label: 'Transacciones', value: 2 },
    { label: 'Valores Dólarizados', value: 3 },
    { label: 'Moneda Nacional', value: 4 }
  ];

  // Control de "Tabs" virtuales
  protected tabSeleccionado = signal<number>(1);
  protected tabOpciones = [
    { label: 'Día y Mes', value: 1 },
    { label: 'Anual', value: 2 },
    { label: 'Promedio por Transacción', value: 3 }
  ];

  // Datos fusionados
  protected dataSourceMerged = signal<Zlo0001pMerged[]>([]);
  protected dataExcel = signal<any[]>([]);

  // Columnas maestras (Todas)
  protected masterColumns: Columns[] = [
    { field: 'COMDES', header: 'Punto de venta', class: 'text-start' }
  ];

  // Conjuntos de columnas por Tab (Se llenan dinámicamente)
  protected columnsDiaMes: Columns[] = [];
  protected columnsAnual: Columns[] = [];
  protected columnsPromedios: Columns[] = [];

  // Columnas dinámicas que PrimeNG Grid va a leer
  protected columns: Columns[] = [];
  protected columnasSeleccionadas: Columns[] = [];

  ngOnInit() {
    this.cargarCompanias();
    this.actualizarColumnasPorTab();
    this.filtrarDatos();
  }

  // --- FILTROS Y EVENTOS ---
  onFechaChange(e: any) {
    // Convert YYYY-MM-DD to YYYYMMDD
    this.fechaFiltro.set(this.fechaFiltroInput().replace(/-/g, ''));
    this.filtrarDatos();
  }

  onFiltroChange() {
    this.filtrarDatos();
  }

  onTabChange() {
    if (this.tipoReporte() === 2 && this.tabSeleccionado() === 3) {
      // Las transacciones no tienen promedios, revertir a tabla 1
      this.tabSeleccionado.set(1);
    }
    this.actualizarColumnasPorTab();
  }

  cargarCompanias() {
    this.zlo0001pService.getCompanias(94, 1950).subscribe({
      next: (res) => {
        if (res.code === 200 && res.data) {
          this.companias.set(res.data);
        }
      }
    });
  }

  actualizarColumnasPorTab() {
    const currentYear = parseInt(this.fechaFiltroInput().substring(0, 4)) || new Date().getFullYear();
    const prevYear = currentYear - 1;

    let label1 = "Ventas día";
    let label2 = "Ventas mes actual";
    let label3 = "Venta Anual";
    let label4 = "Venta Año Comparación";

    if (this.tipoReporte() === 1) {
      label1 = "Unidades día";
      label2 = "Unidades mes";
      label3 = "Unidades Anual";
      label4 = "Unidades Año Comparación";
    } else if (this.tipoReporte() === 2) {
      label1 = "Trans. día";
      label2 = "Trans. mes";
      label3 = "Trans. Anual";
      label4 = "Trans. Año Comparación";
    }

    // Configurando las 3 matrices de columnas
    this.columnsDiaMes = [
      { field: 'COMDES', header: 'Punto de venta', class: 'text-start' },
      { field: 'SUBDIA', header: label1, class: 'text-end' },
      { field: 'SUBMES', header: label2, class: 'text-end' }
    ];

    if (this.tipoReporte() === 3 || this.tipoReporte() === 4) {
      this.columnsDiaMes.push(
        { field: 'SUBMES2', header: 'Comparativo mes anterior', class: 'text-end' },
        { field: 'SUBMES2VARIA', header: 'Variación', class: 'text-end' },
        { field: 'SUBMES2CRECI', header: 'Crecimiento', class: 'text-end' },
        { field: 'SUBMES3', header: `Comparativo mes actual ${prevYear}`, class: 'text-end' },
        { field: 'SUBMES3VARIA', header: 'Variación', class: 'text-end' },
        { field: 'SUBMES3CRECI', header: 'Crecimiento', class: 'text-end' }
      );
    }

    this.columnsAnual = [
      { field: 'COMDES', header: 'Punto de venta', class: 'text-start' },
      { field: 'ANO1', header: label3, class: 'text-end' },
      { field: 'ANO2', header: label4, class: 'text-end' },
      { field: 'VARIA', header: 'Variación', class: 'text-end' },
      { field: 'ANOCRECI', header: 'Crecimiento', class: 'text-end' }
    ];

    this.columnsPromedios = [
      { field: 'COMDES', header: 'Punto de venta', class: 'text-start' },
      { field: 'PRODIA', header: 'Promedio día', class: 'text-end' },
      { field: 'PROMES', header: 'Promedio Mes', class: 'text-end' },
      { field: 'PROANO', header: `Año ${currentYear}`, class: 'text-end' },
      { field: 'PROANO2', header: `Año ${prevYear}`, class: 'text-end' },
      { field: 'PROVARIA', header: 'Variación', class: 'text-end' },
      { field: 'PROCRECI', header: 'Crecimiento', class: 'text-end' }
    ];

    // Si tipoReporte == 2 (Transacciones), deshabilitar Tab Promedios en la UI
    if (this.tipoReporte() === 2) {
      if (this.tabSeleccionado() === 3) this.tabSeleccionado.set(1);
      this.tabOpciones = [
        { label: 'Día y Mes', value: 1 },
        { label: 'Anual', value: 2 }
      ];
    } else {
      this.tabOpciones = [
        { label: 'Día y Mes', value: 1 },
        { label: 'Anual', value: 2 },
        { label: 'Promedio por Transacción', value: 3 }
      ];
    }

    switch (this.tabSeleccionado()) {
      case 1:
        this.columns = [...this.columnsDiaMes];
        break;
      case 2:
        this.columns = [...this.columnsAnual];
        break;
      case 3:
        this.columns = [...this.columnsPromedios];
        break;
    }

    this.columnasSeleccionadas = [...this.columns];
  }

  // --- FETCH MASTER (FORKJOIN) ---
  filtrarDatos() {
    this.isSearching.set(true);
    let currentCase = this.tipoReporte();

    // Validar caso para enviar a la API
    // En PHP, CompFiltro "Todas" manda "AND T1.CODCIA > 0"
    let compFilterStr = this.compFiltro() === 0 ? "AND T1.CODCIA > 0" : `AND T1.CODCIA = ${this.compFiltro()}`;

    const payload: Zlo0001pFilterPayload = {
      fechaFiltro: this.fechaFiltro(),
      compFiltro: compFilterStr,
      usuario: 'MARVIN', // TODO: Reemplazar por auth user local si aplica
      vend: 1,
      case: currentCase
    };

    let obs1: Observable<ApiResponse<any[]>>;
    let obs2: Observable<ApiResponse<any[]>>;
    let obs3: Observable<ApiResponse<any[]>>;

    if (currentCase === 1) {
      obs1 = this.zlo0001pService.listUnidades1(payload);
      obs2 = this.zlo0001pService.listUnidades2(payload);
      obs3 = this.zlo0001pService.listUnidades3(payload);
    } else if (currentCase === 2) {
      obs1 = this.zlo0001pService.listTransacciones1(payload);
      obs2 = this.zlo0001pService.listTransacciones2(payload);
      obs3 = of({ code: 200, data: [] } as any); // Ajuste para cumplir con ApiResponse
    } else {
      obs1 = this.zlo0001pService.listValores1(payload);
      obs2 = this.zlo0001pService.listValores2(payload);
      obs3 = this.zlo0001pService.listValores3(payload);
    }

    forkJoin({
      res1: obs1.pipe(catchError(e => of({ code: 500, data: [] } as any))),
      res2: obs2.pipe(catchError(e => of({ code: 500, data: [] } as any))),
      res3: obs3.pipe(catchError(e => of({ code: 500, data: [] } as any)))
    }).subscribe(responses => {
      const resp1 = responses.res1.data || [];
      const resp2 = responses.res2.data || [];
      const resp3 = responses.res3.data || [];

      let mergedArr: Zlo0001pMerged[] = [];

      for (let i = 0; i < resp1.length; i++) {
        let r1 = resp1[i];
        let r2 = resp2[i] || {};
        let r3 = resp3[i] || {};

        let submes2 = parseFloat(r1.SUBMES2 || '0');
        let submes = parseFloat(r1.SUBMES || '0');
        let vm2creci = submes2 !== 0 ? ((submes / submes2) - 1) * 100 : 0;

        let submes3 = parseFloat(r1.SUBMES3 || '0');
        let vm3creci = submes3 !== 0 ? ((submes / submes3) - 1) * 100 : 0;

        let ano1 = parseFloat(r2.ANO1 || '0');
        let ano2 = parseFloat(r2.ANO2 || '0');
        let creciAnual = ano2 !== 0 ? ((ano1 / ano2) - 1) * 100 : 0;

        let proano = parseFloat(r3.PROANO || '0');
        let proano2 = parseFloat(r3.PROANO2 || '0');
        let creciPromedio = proano2 !== 0 ? ((proano / proano2) - 1) * 100 : 0;
        let varPromedios = proano - proano2;

        let mergedRow: Zlo0001pMerged = {
          CODSEC: r1.CODSEC,
          ID: r1.ID,
          COMDES: r1.COMDES,
          MON: r1.MON,
          VENDEDOR: r1.VENDEDOR,

          SUBDIA: parseFloat(r1.SUBDIA || '0'),
          SUBMES: submes,
          SUBMES2: submes2,
          SUBMES2VARIA: parseFloat(r1.SUBMES2VARIA || '0'),
          SUBMES2CRECI: vm2creci,
          SUBMES3: submes3,
          SUBMES3VARIA: parseFloat(r1.SUBMES3VARIA || '0'),
          SUBMES3CRECI: vm3creci,

          ANO1: ano1,
          ANO2: ano2,
          VARIA: parseFloat(r2.VARIA || '0'),
          ANOCRECI: creciAnual,

          PRODIA: parseFloat(r3.PRODIA || '0'),
          PROMES: parseFloat(r3.PROMES || '0'),
          PROANO: proano,
          PROANO2: proano2,
          PROVARIA: varPromedios,
          PROCRECI: creciPromedio
        };
        mergedArr.push(mergedRow);
      }

      this.dataSourceMerged.set(mergedArr);
      this.actualizarColumnasPorTab();
      this.prepararExcel(mergedArr);
      this.isSearching.set(false);
    });
  }

  // Define comportamiento onRowSelect
  onRowSelect(event: any) {
    const rowId = event.data.ID;
    if (event.data.VENDEDOR === '1' || event.data.VENDEDOR === '2') {
      // Ir a la ruta de análisis detalle
      this.router.navigate(['/ZFA/consultas/zlo0001pa'], { queryParams: { id: rowId, dat: this.fechaFiltro() } });
    }
  }

  // Helper de UI
  isTotalRow(row: Zlo0001pMerged): boolean {
    return row.COMDES ? row.COMDES.toUpperCase().includes('TOTAL') : false;
  }

  getClassForValue(value: number): string {
    if (!value) return '';
    return value < 0 ? 'text-danger fw-bold' : 'text-success fw-bold';
  }

  prepararExcel(data: Zlo0001pMerged[]) {
    // Mapeo simple para Excel de las columnas maestras visibles si es necesario
    this.dataExcel.set(data);
  }
}
