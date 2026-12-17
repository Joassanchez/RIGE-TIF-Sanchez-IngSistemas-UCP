import { errorInterno, errorServicioNoDisponible, metadatosError, type ErrorUso } from "../../aplicacion/errores";
import { versionEsquemaSalida } from "@rige/contratos/salidas";
import { esRutaApi, paginaError, responderJson } from "../respuesta";

export type ManejadorHttp = (solicitud: Request) => Response | Promise<Response>;

export function serializarErrorApi(error: ErrorUso): {
  readonly estado: number;
  readonly cuerpo: {
    readonly esquema: typeof versionEsquemaSalida;
    readonly error: {
      readonly codigo: string;
      readonly mensaje: string;
      readonly ubicacion?: ErrorUso["ubicacion"];
      readonly parametros?: ErrorUso["parametros"];
      readonly pista?: string;
    };
  };
} {
  const meta = metadatosError(error.codigo);
  const oculto = meta.httpStatus === 500;
  return {
    estado: meta.httpStatus,
    cuerpo: {
      esquema: versionEsquemaSalida,
      error: {
        codigo: oculto ? "interno" : error.codigo,
        mensaje: oculto ? "Falla interna de RIGE." : error.mensaje,
        ...(oculto || error.ubicacion === undefined ? {} : { ubicacion: error.ubicacion }),
        ...(oculto || error.parametros === undefined ? {} : { parametros: error.parametros }),
        ...(oculto || meta.pista === undefined ? {} : { pista: meta.pista }),
      },
    },
  };
}

/** 503 controlado cuando una capacidad opcional del servicio no está disponible. */
export function respuestaServicioNoDisponible(mensaje: string): Response {
  return respuestaErrorApi(errorServicioNoDisponible(mensaje));
}

export function respuestaErrorApi(error: ErrorUso, cabeceras?: Record<string, string>): Response {
  const { estado, cuerpo } = serializarErrorApi(error);
  return responderJson(estado, cuerpo, cabeceras);
}

export function conErrores(
  manejador: ManejadorHttp,
  registrarError?: (solicitud: Request, error: unknown) => void,
): ManejadorHttp {
  const responderFallaInterna = (solicitud: Request, falla: unknown): Response => {
    registrarError?.(solicitud, falla);
    if (esRutaApi(solicitud)) {
      return respuestaErrorApi(errorInterno);
    }
    return paginaError(500, "Error 500", "Falla interna de RIGE.");
  };

  return (solicitud) => {
    try {
      const resultado = manejador(solicitud);
      if (resultado instanceof Promise) {
        return resultado.catch((falla) => responderFallaInterna(solicitud, falla));
      }
      return resultado;
    } catch (falla) {
      return responderFallaInterna(solicitud, falla);
    }
  };
}
