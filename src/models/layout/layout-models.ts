export interface ApiOpcion {
  Codigo: string;
  Descripcion: string;
}

export interface ApiSubmodulo {
  Descripcion: string;
  Opciones: ApiOpcion[];
}

export interface ApiModulo {
  DESCRP: string;
  MODULO: string;
  ABRMOD: string;
  SUBMODULOS: ApiSubmodulo[];
}

