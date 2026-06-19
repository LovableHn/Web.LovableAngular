export interface LoginResponse {
  code: number;
  data: UserData[];
}

export interface UserData {
  CODUSU: string;
  NOMUSU: string;
  NIVEL: number;
  ANOING: number;
  NUMEMP: number;
  PERESP: number;
  PERCAS: number;
  PERCIN: number;
  PROVE1: number;
  PROVE2: number;
  PERCXP: number;
  PERFAC: number;
  PERREQ: number;
}
