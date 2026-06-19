import { Component, inject,input } from '@angular/core';
import { Button } from 'primeng/button';
import { ExcelService } from './excel.service';

@Component({
  selector: 'app-export-excel',
  imports: [Button],
  templateUrl: './export-excel.html',
  styleUrl: './export-excel.css',
})
export class ExportExcel {
  protected readonly excelService = inject(ExcelService);

  data = input<any>();

  exportarExcel(): void {
    const dataToExport = this.data();
    
    
    this.excelService.exportExcel(dataToExport).subscribe({
      next: (data: ArrayBuffer) => {
        const blob = new Blob([data], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        });
    
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "reporte.xlsx";
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (error) => {
        console.error('Error al exportar a Excel:', error);
      }
    });
  }
}
