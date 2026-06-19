import { Component, signal, effect, ChangeDetectionStrategy, input, output, inject, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Planeacion } from '../../../../../../models/zlo0064p.models/Planeacion.model';
import { Prioridad } from '../../../../../../models/prioridad.model';
import { Estado } from '../../../../../../models/estado.model';
import { Select } from '../../../../../../models/primeng.models/select-primeng-model';
import { ZLO0064pService } from "../zlo0064p.service";
import { ApiResponse } from '../../../../../../models/api-response-models';
import { dateToNumber, numberToDate } from '../../../../../../core/utils/date-utils';
import { SharedImportsModule } from '../../../../../common/shared-imports.module';

@Component({
  selector: 'app-agregar-planeacion',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedImportsModule
  ],
  templateUrl: './agregar-planeacion.html',
  styleUrl: './agregar-planeacion.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AgregarPlaneacion implements OnInit {
  protected readonly formBuilder = new FormBuilder();
  protected readonly formPlaneacion = this.formBuilder.group({
    nombre: ['', Validators.required],
    descripcion: ['', Validators.required],
    prioridad: ['', Validators.required],
    fechaInicio: [null, Validators.required],
    fechaFinEstimada: [null, Validators.required],
    usuarioAsignado: ['', Validators.required],
    estado: ['', Validators.required]
  });
  protected readonly isVisible = signal(false);
  protected readonly firstTime = signal<boolean>(true);
  protected readonly usuarios = signal<Select[]>([]);
  protected readonly prioridades = signal<Select[]>([
    { label: Prioridad.Baja, value: Prioridad.Baja.toUpperCase() },
    { label: Prioridad.Media, value: Prioridad.Media.toUpperCase() },
    { label: Prioridad.Alta, value: Prioridad.Alta.toUpperCase() },
    { label: Prioridad.Critica, value: Prioridad.Critica.toUpperCase() }
  ]);
  protected readonly estados = signal<Select[]>([
    { label: Estado.Pendiente, value: Estado.Pendiente.toUpperCase() },
    { label: Estado.EnProceso, value: Estado.EnProceso.toUpperCase() },
    { label: Estado.Bloqueada, value: Estado.Bloqueada.toUpperCase() },
    { label: Estado.Terminada, value: Estado.Terminada.toUpperCase() }
  ]);
  // Inputs
  visible = input<boolean>(false);
  planeacion = input<Planeacion | null>(null);

  // Outputs
  onSave = output<Planeacion>();
  onCancel = output<void>();
  onHide = output<void>();
  private readonly zlo0064pService = inject(ZLO0064pService);

  // Computed para determinar si está en modo edición
  readonly isEditMode = computed(() => !!this.planeacion());
  readonly modalTitle = computed(() => this.isEditMode() ? 'Editar Planeación' : 'Agregar Nueva Planeación');

  ngOnInit(): void {
    this.zlo0064pService.getUsuarios().subscribe((response: ApiResponse<any[]>) => {
      this.usuarios.set(response.data.map((usuario: any) => ({ label: usuario.usuario, value: usuario.usuario })));
    });
  }
  constructor() {
    // Sincroniza el input visible() con la señal local
    effect(() => {
      this.firstTime.set(true);
      this.isVisible.set(this.visible());
    });

    // Carga los datos cuando se recibe una planeación para editar
    effect((event: any) => {
      if (this.firstTime() && this.planeacion()) {
        const planeacionData = this.planeacion();
        if (planeacionData && this.isVisible()) {
          this.loadPlaneacionData(planeacionData);
        } else if (!planeacionData && this.isVisible()) {
          // Si no hay planeación, resetea el formulario para modo creación
          this.formPlaneacion.reset();
        }
      }
    });
  }

  /**
   * Carga los datos de una planeación en el formulario
   */
  private loadPlaneacionData(planeacion: Planeacion): void {
    this.formPlaneacion.patchValue({
      nombre: planeacion.nombre,
      descripcion: planeacion.descripcion,
      prioridad: planeacion.prioridad?.toUpperCase() || '',
      fechaInicio: numberToDate(planeacion.fechaInicio) as Date,
      fechaFinEstimada: numberToDate(planeacion.fechaFinEstimada) as Date,
      usuarioAsignado: planeacion.usuarioAsignado,
      estado: planeacion.estado?.toString().toUpperCase() || ''
    } as any);
    console.log(this.formPlaneacion.value);
    this.firstTime.set(false);
  }


  protected handleHide(): void {
    this.isVisible.set(false);
    this.onHide.emit();
  }

  protected updateVisible(value: boolean): void {
    this.isVisible.set(value);
    if (!value) this.handleHide();
  }
  crearPlaneacion() {
    if (this.formPlaneacion.valid) {
      const formValue = this.formPlaneacion.value;
      const planeacionData = this.planeacion();

      const fechaGrabacion = new Date();

      const planeacion: Planeacion = {
        proyectoId: planeacionData?.proyectoId || '',
        nombre: formValue.nombre ?? '',
        descripcion: formValue.descripcion ?? '',
        prioridad: formValue.prioridad?.toUpperCase() as Prioridad ?? '',
        fechaInicio: formValue.fechaInicio ? dateToNumber(formValue.fechaInicio as Date).toString() : '',
        fechaFinEstimada: formValue.fechaFinEstimada ? dateToNumber(formValue.fechaFinEstimada as Date).toString() : '',
        fechaFin: planeacionData?.fechaFin || '',
        usuarioAsignado: formValue.usuarioAsignado ?? '',
        usuarioGrabacion: planeacionData?.usuarioGrabacion ?? formValue.usuarioAsignado ?? '',
        fechaGrabacion: planeacionData?.fechaGrabacion || dateToNumber(fechaGrabacion as Date).toString(),
        horaGrabacion: planeacionData?.horaGrabacion || '0',
        estado: (formValue.estado ?? null) as unknown as Estado
      };
      console.log(planeacion);

      const operation = this.isEditMode()
        ? this.zlo0064pService.updatePlaneacion(planeacion)
        : this.zlo0064pService.addPlaneacion(planeacion);

      operation.subscribe({
        next: (response: ApiResponse<Planeacion>) => {
          this.handleHide();
          this.onSave.emit(planeacion);
          this.formPlaneacion.reset();
        },
        error: (error: any) => {
          console.error(`Error al ${this.isEditMode() ? 'actualizar' : 'agregar'} planeacion:`, error);
        }
      });
    } else {
      this.formPlaneacion.markAllAsTouched();
    }
  }
}