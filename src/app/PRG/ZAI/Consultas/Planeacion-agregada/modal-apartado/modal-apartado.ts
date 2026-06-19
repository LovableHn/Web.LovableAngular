import { ChangeDetectionStrategy, Component, effect, inject, input, output, signal } from '@angular/core';
import { ZLO0013pService } from '../zlo0013p.service';
import { Estilo } from '../../../../../../models/DB/estilo-model';
import { SharedImportsModule } from '../../../../../common/shared-imports.module';

@Component({
  selector: 'app-modal-apartado',
  imports: [SharedImportsModule],
  templateUrl: './modal-apartado.html',
  styleUrl: './modal-apartado.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ModalApartado {
  protected readonly zlo0013pService = inject(ZLO0013pService);

  // Inputs/outputs
  visible = input<boolean>(false);
  datos = input<Estilo>({} as Estilo);
  onHide = output<void>();

  protected readonly isVisible = signal(false);
  protected readonly dataSourceApartado = signal<any[]>([])
  protected readonly nombre = signal<string>('');
  constructor() {
    // Sincroniza el input visible() con la señal local
    effect(() => {
      this.isVisible.set(this.visible());
      const datosValue = this.datos();
      if (datosValue) {
        this.nombre.set((datosValue as any).nombre || '');
      }
      if (this.visible()) {
        this.loadApartado();
      }
    });
  }
  protected handleHide(): void {
    this.isVisible.set(false);
    this.onHide.emit();
  }

  // Método para sincronizar cambios del p-dialog
  protected updateVisible(value: boolean): void {
    this.isVisible.set(value);
    if (!value) this.handleHide();
  }
  protected loadApartado(): void {
    const datosValue = this.datos();
    if (!datosValue) return;

    const payload = {
      estilo: datosValue.estilo,
      color: datosValue.color,
      talla: datosValue.talla,
      vend: (datosValue as any).vend // 0 para vendedor, 1 para catálogo (propiedad dinámica desde extras)
    };

    this.zlo0013pService.listApartado(payload).subscribe({
      next: (response) => {
        this.dataSourceApartado.set(response.data);
      }
    });
  }

  protected getFechaActual(): string {
    const hoy = new Date();
    const year = hoy.getFullYear();
    const month = String(hoy.getMonth() + 1).padStart(2, "0");
    const day = String(hoy.getDate()).padStart(2, "0");
    return `${year}${month}${day}`;
  }

  protected diasTranscurridos(fecha1: string, fecha2: string): number {
    const year1 = parseInt(fecha1.substring(0, 4));
    const month1 = parseInt(fecha1.substring(4, 6)) - 1;
    const day1 = parseInt(fecha1.substring(6, 8));
    const date1 = new Date(year1, month1, day1);

    let date2: Date;
    if (fecha2 === "0") {
      date2 = new Date();
    } else {
      const year2 = parseInt(fecha2.substring(0, 4));
      const month2 = parseInt(fecha2.substring(4, 6)) - 1;
      const day2 = parseInt(fecha2.substring(6, 8));
      date2 = new Date(year2, month2, day2);
    }

    const diferenciaMilisegundos = date2.getTime() - date1.getTime();
    const diferenciaDias = Math.floor(diferenciaMilisegundos / (1000 * 60 * 60 * 24));

    return diferenciaDias;
  }

  protected calcularDiasTranscurridos(fechaPreventa: string): number {
    const fec = this.getFechaActual();
    return this.diasTranscurridos(fechaPreventa, fec);
  }
}
