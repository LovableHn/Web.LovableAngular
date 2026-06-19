import { Component, signal, inject, OnInit } from '@angular/core';
import { CardModule } from 'primeng/card';
import { TerminalModule, TerminalService } from 'primeng/terminal';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { Subscription } from 'rxjs';
import { SyncronizacionService } from '../../sincronizacion.service';
import { Select } from '../../../../../../models/primeng.models/select-primeng-model';
import { Breadcrumbs } from '../../../../../../models/primeng.models/breadcrums-primeng-model';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
@Component({
  selector: 'app-clientes',
  imports: [CardModule, TerminalModule, FormsModule, InputTextModule, ButtonModule, SelectModule, BreadcrumbModule, ToggleSwitchModule],
  providers: [TerminalService],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css',
})
export class Clientes implements OnInit {
  protected service = inject(SyncronizacionService);
  protected readonly log = signal<any[]>([])
  private sub?: Subscription;
  protected readonly breadcrumbItems = signal<Breadcrumbs[]>([
    { label: 'SPF' },
    { label: 'Sincronizacion' },
    { label: 'Clientes' }
  ]);
  cliente: string | undefined;
  countryCode: string = 'HN';
  tipoSincronizacion: string = 'dev-to-prod';
  todosClientes: boolean = false;

  ngOnInit(): void {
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
    { label: 'Shopify a desarrollo', value: 'shopify-to-prod' }
  ]);

  constructor(private terminalService: TerminalService) {
  }

  protected onTipoSincronizacionChange(tipo: string) {
    if (tipo === 'dev-to-prod') {
      this.todosClientes = false;
    }
  }

  sincronizarCliente() {
    console.log(this.countryCode);
    this.log.set([])
    this.sub = this.service.syncClient(this.cliente, this.countryCode, this.tipoSincronizacion, this.todosClientes).subscribe({
      next: (msg: any) => this.logger(msg),
      error: err => console.error('Error en logs', err)
    })
  }

  logger(msg: any) {
    this.log.update(arr => [...arr, msg]);
  }
}

