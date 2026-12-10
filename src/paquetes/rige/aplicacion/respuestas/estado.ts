import type { EstadoAlmacen } from "../puertos/almacen";
import { versionEsquemaSalida, type RespuestaEstado as RespuestaEstadoCli } from "./contrato-generado";

export const versionRige = "1.0.0" as const;

export type { RespuestaEstadoCli };

export interface RespuestaEstado {
  readonly esquema: typeof versionEsquemaSalida;
  readonly versionRige: typeof versionRige;
  readonly almacen: EstadoAlmacen;
}

export type RespuestaPreparacion = RespuestaEstado;

export function respuestaEstado(almacen: EstadoAlmacen): RespuestaEstado {
  return { esquema: versionEsquemaSalida, versionRige, almacen };
}
