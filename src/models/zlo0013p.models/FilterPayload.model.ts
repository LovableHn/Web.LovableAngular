import { RadioButton } from "../primeng.models/radio-button-primeng-model";
import { Select } from "../primeng.models/select-primeng-model";
import { SelectButton } from "../primeng.models/select-button-primeng-model";

export interface FilterPayload{
    formatoReporte: Select;
    planificacionAgregada: Select;
    analisisEstadistico: Select;
    tipoInventario: RadioButton;
    clasificacion: RadioButton;
    ordenarPor: RadioButton;
    filtrarPor: RadioButton;
    noReprogramable: RadioButton;
    marca: SelectButton;
    direccion: SelectButton;
}