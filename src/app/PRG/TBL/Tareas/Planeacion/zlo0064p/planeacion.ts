import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";

import { AgregarPlaneacion } from "../agregar-planeacion/agregar-planeacion";
import { AgregarTarea } from "../agregar-tarea/agregar-tarea";

import { OnInit } from "@angular/core";
import { Breadcrumbs } from "../../../../../../models/primeng.models/breadcrums-primeng-model";
import { ZLO0064pService } from "../zlo0064p.service";
import { ApiResponse } from "../../../../../../models/api-response-models";
import { Planeacion } from "../../../../../../models/zlo0064p.models/Planeacion.model";
import { Prioridad } from "../../../../../../models/prioridad.model";
import { TareaPlaneacion } from '../../../../../../models/zlo0064p.models/TareaPlaneacion.model';
import { Finalizar } from "../finalizar/finalizar";
import { MenuItem } from "primeng/api";
import { SharedImportsModule } from "../../../../../common/shared-imports.module";
import { MeterGroupModule } from "primeng/metergroup";
import { Toolbar } from "primeng/toolbar";
@Component({
    selector: 'app-planeacion',
    imports: [
        SharedImportsModule,
        AgregarPlaneacion,
        AgregarTarea,
        Finalizar,
        MeterGroupModule,
        Toolbar
    ],
    templateUrl: './planeacion.html',
    styleUrl: './planeacion.css',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ZLO0064P implements OnInit {

    private readonly zlo0064pService = inject(ZLO0064pService);

    protected readonly breadcrumbItems = signal<Breadcrumbs[]>([
        { label: 'TBL' },
        { label: 'Planeacion' }
    ]);
    protected readonly planeaciones = signal<Planeacion[]>([]);
    protected readonly visibleAgregarPlaneacion = signal<boolean>(false);
    protected readonly planeacionAEditar = signal<Planeacion | null>(null);
    protected readonly planeacionSeleccionada = signal<Planeacion | null>(null);
    protected readonly tareaSeleccionada = signal<TareaPlaneacion | null>(null);
    protected readonly tareas = signal<any[]>([]);
    protected readonly menuPlaneaciones = signal<MenuItem[]>([]);
    protected readonly visibleAgregarTarea = signal<boolean>(false);
    protected readonly tareaAEditar = signal<TareaPlaneacion | null>(null);

    readonly botonTareaLabel = signal<string>('Agregar Tarea');
    readonly botonTareaIcon = signal<string>('pi pi-plus');

    // Almacena las tareas originales antes de editar para poder restaurarlas

    protected readonly prioridades = [
        { label: Prioridad.Baja, value: Prioridad.Baja },
        { label: Prioridad.Media, value: Prioridad.Media },
        { label: Prioridad.Alta, value: Prioridad.Alta },
        { label: Prioridad.Critica, value: Prioridad.Critica }
    ];

    ngOnInit(): void {
        this.cargarDatosPlaneacion();
    }

    cargarDatosPlaneacion(): void {
        this.zlo0064pService.getPlaneacion().subscribe({
            next: (response: ApiResponse<Planeacion[]>) => {
                this.planeaciones.set(response.data);
                this.planeacionSeleccionada.set(this.planeaciones()[0]);
                const tareasPlaneacion = this.planeacionSeleccionada()?.tareas;
                this.tareas.set(tareasPlaneacion || []);
                this.menuPlaneaciones.set(this.planeaciones().map((planeacion: Planeacion) => ({
                    label: planeacion.nombre,
                    command: () => this.seleccionarPlaneacion(planeacion)
                })));
            },
            error: (error) => {
                console.error('Error al cargar datos de planeacion:', error);
            }
        });
    }

    seleccionarPlaneacion(planeacion: any): void {
        this.planeacionSeleccionada.set(planeacion);
        const tareasPlaneacion = planeacion.tareas;
        console.log(this.planeacionSeleccionada());
        this.tareas.set(tareasPlaneacion || []);
    }
    // Modal de planeacion
    modalAgregarPlaneacionShow(): void {
        this.planeacionAEditar.set(null);
        this.visibleAgregarPlaneacion.set(true);
    }
    modalEditarPlaneacionShow(planeacion: Planeacion): void {
        this.planeacionAEditar.set(planeacion);
        this.visibleAgregarPlaneacion.set(true);
    }
    modalAgregarPlaneacionHide(): void {
        this.visibleAgregarPlaneacion.set(false);
        this.planeacionAEditar.set(null);
    }

    // Modal de tarea
    modalAgregarTareaShow(): void {
        const tareaSeleccionada = this.tareaSeleccionada;
        if (tareaSeleccionada) {
            this.tareaAEditar.set(tareaSeleccionada());
            this.planeacionAEditar.set(this.planeacionSeleccionada());
            console.log(this.planeacionAEditar());
        } else {
            this.tareaAEditar.set(null);
        }
        this.visibleAgregarTarea.set(true);
    }
    modalAgregarTareaHide(): void {
        this.visibleAgregarTarea.set(false);
        this.tareaAEditar.set(null);
        this.planeacionAEditar.set(null);
        this.tareaSeleccionada.set(null);
        this.onRowSelect();
    }

    onTareaSave(): void {
        this.cargarDatosPlaneacion();
        this.tareaSeleccionada.set(null);
    }

    onRowSelect(): void {
        this.botonTareaLabel.set(this.tareaSeleccionada() ? 'Actualizar Tarea' : 'Agregar Tarea');
        this.botonTareaIcon.set(this.tareaSeleccionada() ? 'pi pi-pencil' : 'pi pi-plus');

    }

    terminarTarea(): void {
        console.log(this.tareaSeleccionada);
    }

}   
