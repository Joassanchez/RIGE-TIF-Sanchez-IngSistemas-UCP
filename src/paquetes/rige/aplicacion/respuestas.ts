import { versionEsquemaSalida, type RespuestaEstado as RespuestaEstadoCli, type RespuestaValores } from "@rige/contratos/salidas";
import type { SobreAlmacen } from "@rige/contratos/http";
import { localizacion } from "../dominio/permisos/explicar";
import type { DeclaracionUbicada } from "../dominio/resolucion/tipos";
import type { EstadoAlmacen } from "./puertos";

export * from "@rige/contratos/salidas";
export type { CredencialDetectada, RespuestaCredenciales, SobreAlmacen } from "@rige/contratos/http";
export type { Resultado } from "../dominio/resultado";
export { localizacion };

export const versionRige = "2.0.0" as const;

export type { RespuestaEstadoCli };

export interface RespuestaEstadoEsquema {
  readonly esquema: typeof versionEsquemaSalida;
  readonly versionRige: typeof versionRige;
  readonly almacen: EstadoAlmacen;
}

export type RespuestaPreparacion = RespuestaEstadoEsquema;

export function respuestaEstado(almacen: EstadoAlmacen): RespuestaEstadoEsquema {
  return { esquema: versionEsquemaSalida, versionRige, almacen };
}

export interface RespuestaConsulta {
  readonly respuesta: RespuestaValores;
  readonly sobre: SobreAlmacen;
}

/** Proyeccion aditiva: no modifica la declaracion de la resolucion almacenada. */
export function localizarDeclaracion(declaracion: DeclaracionUbicada): DeclaracionUbicada {
  return declaracion.origen.tipo === "declarado" && declaracion.referencia !== null
    ? { ...declaracion, localizacion: localizacion(declaracion.referencia, declaracion.origen.posicion) }
    : declaracion;
}
