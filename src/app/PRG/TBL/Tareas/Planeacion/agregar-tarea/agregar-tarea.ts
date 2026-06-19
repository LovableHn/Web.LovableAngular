import { Component, signal, effect, ChangeDetectionStrategy, input, output, inject, computed } from '@angular/core';
import { TareaPlaneacion } from '../../../../../../models/zlo0064p.models/TareaPlaneacion.model';
import { ZLO0064pService } from '../zlo0064p.service';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { dateToNumber, numberToDate } from '../../../../../../core/utils/date-utils';

import { Prioridad } from '../../../../../../models/prioridad.model';
import { Select } from '../../../../../../models/primeng.models/select-primeng-model';
import { ApiResponse } from '../../../../../../models/api-response-models';
import { Planeacion } from '../../../../../../models/zlo0064p.models/Planeacion.model';
import { SharedImportsModule } from '../../../../../common/shared-imports.module';

@Component({
  selector: 'app-agregar-tarea',
  imports: [
    ReactiveFormsModule,
    SharedImportsModule
  ],
  templateUrl: './agregar-tarea.html',
  styleUrl: './agregar-tarea.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AgregarTarea {
  protected readonly isVisible = signal<boolean>(false);
  protected readonly firstTime = signal<boolean>(true);

  readonly planeacion = input<Planeacion | null>(null);
  readonly visible = input<boolean>(false);
  readonly onSave = output<TareaPlaneacion>();
  readonly onCancel = output<void>();
  readonly onHide = output<void>();

  readonly tarea = input<TareaPlaneacion | null>(null);
  private readonly zlo0064pService = inject(ZLO0064pService);


  protected readonly prioridades = signal<Select[]>([
    { label: Prioridad.Baja, value: Prioridad.Baja.toUpperCase() },
    { label: Prioridad.Media, value: Prioridad.Media.toUpperCase() },
    { label: Prioridad.Alta, value: Prioridad.Alta.toUpperCase() },
    { label: Prioridad.Critica, value: Prioridad.Critica.toUpperCase() }
  ]);

  protected readonly formBuilder = new FormBuilder();
  protected readonly formTarea = this.formBuilder.group({
    nombreTarea: ['', Validators.required],
    descripcion: ['', Validators.required],
    prioridad: ['', Validators.required],
    fechaInicio: [new Date(), Validators.required],
    fechaFinEstimada: [new Date(), Validators.required],
    porcentajeCompletado: [0, Validators.required],
  });


  readonly isEditMode = computed(() => !!this.tarea());
  readonly modalTitle = computed(() => this.isEditMode() ? 'Editar Tarea' : 'Agregar Nueva Tarea');

  constructor() {
    // Sincroniza el input visible() con la señal local
    effect(() => {
      console.log(this.planeacion());
      this.firstTime.set(true);
      this.isVisible.set(this.visible());
    });

    // Carga los datos cuando se recibe una planeación para editardssadsa
    effect(() => {
      if (this.firstTime() && this.tarea()) {
        const tareaData = this.tarea();
        if (tareaData && this.isVisible()) {
          this.loadTareaData(tareaData);
        } else if (!tareaData && this.isVisible()) {
          this.formTarea.reset();
        }
      }
    });
  }

  loadTareaData(tarea: TareaPlaneacion): void {
    this.formTarea.patchValue({
      nombreTarea: tarea.nombreTarea,
      descripcion: tarea.descripcion,
      prioridad: tarea.prioridad?.toUpperCase() || '',
      fechaInicio: numberToDate(tarea.fechaInicio) as Date,
      fechaFinEstimada: numberToDate(tarea.fechaFinEstimada) as Date,
      porcentajeCompletado: tarea.porcentajeCompletado || 0,
    });
    this.firstTime.set(false);
  }

  protected onPorcentajeChange(event: any): void {
    this.formTarea.patchValue({ porcentajeCompletado: event.value }, { emitEvent: false });
  }

  protected handleHide(): void {
    this.isVisible.set(false);
    this.onHide.emit();
  }

  protected updateVisible(value: boolean): void {
    this.isVisible.set(value);
    if (!value) this.handleHide();
  }

  crearTarea() {
    if (this.formTarea.valid) {
      const formValue = this.formTarea.value;
      const tareaData = this.tarea();
      console.log(this.planeacion());
      const fechaActual = new Date();

      const tarea: TareaPlaneacion = {
        tareaId: tareaData?.tareaId || '',
        proyectoId: this.planeacion()?.proyectoId || '',
        nombreTarea: formValue.nombreTarea || '',
        descripcion: formValue.descripcion || '',
        prioridad: formValue.prioridad?.toUpperCase() as Prioridad || '',
        fechaInicio: formValue.fechaInicio ? dateToNumber(formValue.fechaInicio as Date).toString() : '',
        fechaFinEstimada: formValue.fechaFinEstimada ? dateToNumber(formValue.fechaFinEstimada as Date).toString() : '',
        fechaFin: 0,
        porcentajeCompletado: formValue.porcentajeCompletado || 0,
        usuarioGrabacion: this.planeacion()?.usuarioGrabacion || '',
        fechaGrabacion: dateToNumber(fechaActual as Date).toString(),
        horaGrabacion: fechaActual.getHours().toString(),
        estado: true,
      };
      console.log(tarea);
      const operation = this.isEditMode()
        ? this.zlo0064pService.updateTarea(tarea)
        : this.zlo0064pService.addTarea(tarea);
      operation.subscribe({
        next: (response: ApiResponse<any>) => {
          this.handleHide();
          this.onSave.emit(tarea);
          this.formTarea.reset();
        },
        error: (error: any) => {
          console.error(`Error al ${this.isEditMode() ? 'actualizar' : 'agregar'} tarea:`, error);
        }
      });
    }
  }
}
