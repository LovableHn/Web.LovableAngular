import { Component, ChangeDetectionStrategy, signal, OnInit, ViewChild, ElementRef, Renderer2, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { Table } from 'primeng/table';
import { Card } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { InputIconModule } from 'primeng/inputicon';
import { IconFieldModule } from 'primeng/iconfield';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { MultiSelectModule } from 'primeng/multiselect';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { ClientesService } from '../../../../../common/clientes/clientes.service';
import { Columns } from '../../../../../../models/primeng.models/columns-primeng-model';
import { Breadcrumbs } from '../../../../../../models/primeng.models/breadcrums-primeng-model';
import { RecuperacionBackup } from '../recuperacion-backup/recuperacion-backup';
import { ShopifyCliente } from '../shopify-cliente/shopify-cliente';
import { ClientesRepetidos } from '../clientes-repetidos/clientes-repetidos';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-clientes',
  imports: [
    Card,
    CommonModule,
    TableModule,
    MultiSelectModule,
    FormsModule,
    InputIconModule,
    IconFieldModule,
    InputTextModule,
    BreadcrumbModule,
    ButtonModule,
    SelectModule,
    RecuperacionBackup,
    ShopifyCliente,
    ClientesRepetidos,
    TagModule,
  ],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Clientes implements OnInit {
  protected readonly clientesService = inject(ClientesService);

  protected readonly dataSource = signal<any[]>([]);
  protected readonly loading = signal<boolean>(false);
  protected readonly showRecuperacionModal = signal<boolean>(false);
  protected readonly showShopifyModal = signal<boolean>(false);
  protected readonly showRepetidosModal = signal<boolean>(false);

  protected readonly breadcrumbItems = signal<Breadcrumbs[]>([
    { label: 'SPF' },
    { label: 'Base de Datos' },
    { label: 'Clientes' },
  ]);

  protected readonly paises = ["GT", "CR", "HN", "SV", "RD", "NI", "INT"];
  protected paisSeleccionado = signal<string>("HN");
  protected openRecuperacionModal(): void {
    this.showRecuperacionModal.set(true);
  }
  protected closeRecuperacionModal(): void {
    this.showRecuperacionModal.set(false);
  }

  protected openShopifyModal(): void {
    this.showShopifyModal.set(true);
  }
  protected closeShopifyModal(): void {
    this.showShopifyModal.set(false);
  }

  protected openRepetidosModal(): void {
    this.showRepetidosModal.set(true);
  }
  protected closeRepetidosModal(): void {
    this.showRepetidosModal.set(false);
  }

  @ViewChild('tableClientes', { read: ElementRef }) tableRef!: ElementRef;
  @ViewChild('tableClientes') table!: Table;

  columnas: Columns[] = [
    { field: 'CODCLI', header: 'Codigo Cliente' },
    { field: 'NOMCLI', header: 'Nombre Cliente' },
    { field: 'SITWEB', header: 'Sitio Web' },
    { field: 'RTNCLI', header: 'RTN' },
    { field: 'IDECLI', header: 'Identidad' },
    { field: 'EMAIL', header: 'Email' },
    { field: 'DIRECC', header: 'Direccion' },
    { field: 'TELNUM', header: 'Telefono' },
    { field: 'FECHAS', header: 'Fecha Creacion' },
    { field: 'ESTADO', header: 'Estado' },
    { field: 'CTRSIN', header: 'Control Sincronizacion' },
    { field: 'CODCL1', header: 'Codigo Cliente 1' },
    { field: 'CODCL2', header: 'Codigo Cliente 2' },
    { field: 'CODASE', header: 'Codigo Asesor' },
    { field: 'ASI400', header: 'Asignado en AS400' },
    { field: 'GRUCLI', header: 'Grupo de cliente' },
    { field: 'FECINS', header: 'Fecha de inscripcion' },
    { field: 'FECREA', header: 'Fecha reactivacion' },
    { field: 'CLICRE', header: 'Cliente credito S/N' },
    { field: 'LICRDI', header: 'Limite credito disponible' },
    { field: 'DIAPLA', header: 'Dias de plazo' },
    { field: 'NIPEMA', header: 'Nivel Precio Maximo' },
    { field: 'REFERI', header: 'Codigo de Referido' },
  ];

  columnasSeleccionadas: Columns[] = [];

  constructor(private renderer: Renderer2) { }

  ngOnInit(): void {
    this.columnasSeleccionadas = this.columnas;
    this.loadClientes();
  }

  protected onChangePais(): void {
    this.loadClientes();
  }
  protected loadClientes(): void {
    this.loading.set(true);
    this.clientesService.getClientes(this.paisSeleccionado()).subscribe({
      next: (response: any) => {
        this.dataSource.set(response.data);
        this.loading.set(false);
      },
      error: (error: any) => {
        console.error('Error cargando clientes:', error);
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
    const headers = table.querySelectorAll('thead th');
    let colIndex = -1;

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
