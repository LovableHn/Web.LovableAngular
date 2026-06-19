import { Component, inject, input } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { ButtonModule } from 'primeng/button';
import { ZLO0064pService } from '../zlo0064p.service';
import { ApiResponse } from '../../../../../../models/api-response-models';

@Component({
  selector: 'app-finalizar',
  imports: [ConfirmDialog, ToastModule, ButtonModule],
  templateUrl: './finalizar.html',
  styleUrl: './finalizar.css',
  providers: [ConfirmationService, MessageService]
})
export class Finalizar {
  
  tipo = input<'tarea' | 'planeacion'>('tarea');
  id = input<string | undefined>(undefined);

  private readonly zlo0064pService = inject(ZLO0064pService);

  constructor(private confirmationService: ConfirmationService, private messageService: MessageService) {}

    terminarTarea(event: Event) {
        this.confirmationService.confirm({
            target: event.target as EventTarget,
            message: '¿Estás seguro de querer terminar la tarea?',
            header: 'Confirmación',
            closable: true,
            closeOnEscape: true,
            icon: 'pi pi-exclamation-triangle',
            rejectButtonProps: {
                label: 'Cancelar',
                severity: 'secondary',
                outlined: true,
            },
            acceptButtonProps: {
                label: 'Terminar',
            },
            accept: () => {
              this.zlo0064pService.terminarTarea(this.id()!).subscribe({
                next: (response: ApiResponse<any>) => {
                  this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Tarea terminada correctamente' });
                },
                error: (error: any) => {
                  this.messageService.add({ severity: 'error', summary: 'Error', detail: error.message });
                }
              });
            },
        });
    }

    finalizarPlaneacion(event: Event) {
        this.confirmationService.confirm({
            target: event.target as EventTarget,
            message: '¿Estás seguro de querer finalizar la planeación?',
            header: 'Confirmación',
            icon: 'pi pi-info-circle',
            rejectLabel: 'Cancelar',
            rejectButtonProps: {
                label: 'Cancelar',
                severity: 'secondary',
                outlined: true,
            },
            acceptButtonProps: {
                label: 'Finalizar',
                severity: 'danger',
            },

            accept: () => {
                this.zlo0064pService.finalizarPlaneacion(this.id()!).subscribe({
                  next: (response: ApiResponse<any>) => {
                    this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Planeacion finalizada correctamente' });
                  },
                  error: (error: any) => {
                    this.messageService.add({ severity: 'error', summary: 'Error', detail: error.message });
                  }
                });
            },
        });
    }
}
