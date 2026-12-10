export interface CredencialDetectada {
  readonly patron: string;
  readonly etiqueta: string;
  readonly clave: string;
  readonly via: string;
  readonly referencia: string;
  readonly localizacion: string;
  readonly vistaPrevia: string;
}

export interface RespuestaCredenciales {
  readonly esquema: number;
  readonly proyecto: string;
  readonly advertencia: string;
  readonly credenciales: readonly CredencialDetectada[];
}
