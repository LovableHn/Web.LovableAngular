export interface Zlo0001pValores1 {
  CODSEC: string;
  ID: string;
  COMDES: string;
  MON: string;
  SUBDIA: number;
  SUBMES: number;
  SUBMES2: number;
  SUBMES2VARIA: number;
  SUBMES3: number;
  SUBMES3VARIA: number;
  VENDEDOR: string;
  TOTALROWS: string;
}

export interface Zlo0001pValores2 {
  CODSEC: string;
  ID: string;
  CODCIA: string;
  COMDES: string;
  MON: string;
  ANO1: number;
  ANO2: number;
  VARIA: number;
  VENDEDOR: string;
  TOTALROWS: string;
}

export interface Zlo0001pValores3 {
  CODSEC: string;
  ID: string;
  COMDES: string;
  MON: string;
  PRODIA: number;
  PROMES: number;
  PROANO: number;
  PROANO2: number;
  VENDEDOR: string;
  TOTALROWS: string;
}

export interface Zlo0001pMerged {
  CODSEC: string;
  ID: string;
  COMDES: string;
  MON?: string;
  VENDEDOR: string;

  // Tabla 1: Día y Mes
  SUBDIA?: number;
  SUBMES?: number;
  SUBMES2?: number;
  SUBMES2VARIA?: number;
  SUBMES2CRECI?: number;
  SUBMES3?: number;
  SUBMES3VARIA?: number;
  SUBMES3CRECI?: number;

  // Tabla 2: Anual
  ANO1?: number;
  ANO2?: number;
  VARIA?: number;
  ANOCRECI?: number;

  // Tabla 3: Promedios
  PRODIA?: number;
  PROMES?: number;
  PROANO?: number;
  PROANO2?: number;
  PROVARIA?: number;
  PROCRECI?: number;
}

export interface Zlo0001pArea {
  ARECOD: string;
  AREDES: string;
}

export interface Zlo0001pCia {
  COMCOD: string;
  COMDES: string;
}
