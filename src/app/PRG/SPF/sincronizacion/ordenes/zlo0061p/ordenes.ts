import { Component, signal, inject, OnInit } from '@angular/core';
import { CardModule } from 'primeng/card';
import { TerminalModule, TerminalService } from 'primeng/terminal';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { Subscription } from 'rxjs';
import { SyncronizacionService } from '../../sincronizacion.service';
import { Breadcrumbs } from '../../../../../../models/primeng.models/breadcrums-primeng-model';
import { Select } from '../../../../../../models/primeng.models/select-primeng-model';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
@Component({
  selector: 'app-ordenes',
  imports: [CardModule, TerminalModule, FormsModule, InputTextModule, ButtonModule, SelectModule, BreadcrumbModule, ToggleSwitchModule],
  providers: [TerminalService],
  templateUrl: './ordenes.html',
  styleUrl: './ordenes.css',
})
export class Ordenes implements OnInit {
  protected service = inject(SyncronizacionService);
  protected readonly log = signal<any[]>([])
  private sub?: Subscription;
  protected readonly breadcrumbItems = signal<Breadcrumbs[]>([
    { label: 'SPF' },
    { label: 'Sincronizacion' },
    { label: 'Ordenes' }
  ]);
  orden: string | undefined;
  countryCode: string = 'HN';
  tipoSincronizacion: string = 'dev-to-prod';
  todosOrdenes: boolean = false;

  ngOnInit(): void {
    console.log(this.countryCode);
  }
  countries = signal<Select[]>([
    { label: 'El Salvador', value: 'SV' },
    { label: 'República Dominicana', value: 'RD' },
    { label: 'Nicaragua', value: 'NI' },
    { label: 'Internacional', value: 'INT' },
    { label: 'Costa Rica', value: 'CR' },
    { label: 'Guatemala', value: 'GT' },
    { label: 'Honduras', value: 'HN' }
  ]);

  tiposSincronizacion = signal<Select[]>([
    { label: 'Desarrollo a producción', value: 'dev-to-prod' },
    { label: 'Shopify a desarrollo', value: 'shopify-to-prod' },
    { label: 'Eliminar orden de desarrollo', value: 'delete-order' },
    { label: 'Eliminar PO number de shopify', value: 'update-po-number' }
  ]);

  constructor(private terminalService: TerminalService) {
  }

  protected onTipoSincronizacionChange(tipo: string) {
    if (tipo === 'dev-to-prod') {
      this.todosOrdenes = false;
    }
  }

  sincronizarOrden() {
    console.log(this.countryCode);
    this.log.set([])
    this.sub = this.service.syncOrder(this.orden, this.countryCode, this.tipoSincronizacion, this.todosOrdenes).subscribe({
      next: (msg: any) => this.logger(msg),
      error: err => console.error('Error en logs', err)
    })

  }
  logger(msg: any) {
    this.log.update(arr => [...arr, msg]);
  }
} 
