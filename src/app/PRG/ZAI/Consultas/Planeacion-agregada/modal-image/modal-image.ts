import { Component, ChangeDetectionStrategy, inject, signal, input, output, effect } from '@angular/core';
import { Estilo } from '../../../../../../models/DB/estilo-model';
import { ZLO0013pService } from '../zlo0013p.service';
import { SharedImportsModule } from '../../../../../common/shared-imports.module';
import { CarouselModule } from 'primeng/carousel';

@Component({
  selector: 'app-modal-image',
  imports: [SharedImportsModule, CarouselModule],
  templateUrl: './modal-image.html',
  styleUrl: './modal-image.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ModalImage {
  protected service = inject(ZLO0013pService);

  // Inputs/outputs
  visible = input<boolean>(false);
  datos = input<Estilo>();
  onHide = output<void>();

  // Signals internas
  protected readonly images = signal<string[]>([]);
  protected readonly loading = signal<boolean>(false);
  protected readonly error = signal<string>('');
  protected readonly isVisible = signal(false);

  protected readonly responsiveOptions = [
    { breakpoint: '1024px', numVisible: 3, numScroll: 3 },
    { breakpoint: '768px', numVisible: 2, numScroll: 2 },
    { breakpoint: '560px', numVisible: 1, numScroll: 1 }
  ];

  constructor() {
    // Sincroniza el input visible() con la señal local
    effect(() => {
      this.isVisible.set(this.visible());
      const estiloValue = this.datos();

      if (this.visible() && estiloValue) {
        this.loadImages(estiloValue);
      } else if (!this.visible()) {
        this.images.set([]);
        this.error.set('');
      }
    });
  }

  protected loadImages(estilo: Estilo): void {
    this.loading.set(true);
    this.error.set('');
    this.images.set([]);

    const response = this.service.findImagesByStyle(estilo)
    response.subscribe({
      next: (response) => {
        this.loading.set(false);
        if (response.status == 200 && response.data?.length > 0) {
          this.images.set(response.data);
        } else {
          this.error.set(response.message || 'No se encontraron imágenes');
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set('El endpoint de imágenes aún no está disponible.');
        console.error('Error al cargar imágenes:', err);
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
}
