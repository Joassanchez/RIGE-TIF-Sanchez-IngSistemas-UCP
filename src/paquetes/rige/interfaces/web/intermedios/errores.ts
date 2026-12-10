import { metadatosError, type ErrorUso } from "../../../aplicacion/errores";
import { versionEsquemaSalida } from "../../../aplicacion/respuestas/contrato-generado";
import { responderHtmlSpa, responderJson } from "../respuesta";

export type ManejadorHttp = (solicitud: Request) => Response | Promise<Response>;

function htmlMinimo(titulo: string, mensaje: string): string {
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${titulo} · RIGE</title><link rel="stylesheet" href="/activos/tokens.css"><link rel="stylesheet" href="/activos/estilos.css"></head><body><main class="entry-main"><section class="analyze-box"><h1>${titulo}</h1><p>${mensaje}</p><a class="btn btn--secondary" href="/">Volver a Inicio</a></section></main></body></html>`;
}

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

export function respuestaErrorApi(error: ErrorUso): Response {
  const { estado, cuerpo } = serializarErrorApi(error);
  return responderJson(estado, cuerpo);
}

function esRutaApi(solicitud: Request): boolean {
  try {
    return new URL(solicitud.url).pathname.startsWith("/api/");
  } catch {
    return false;
  }
}

export function conErrores(
  manejador: ManejadorHttp,
  registrarError?: (solicitud: Request, error: unknown) => void,
): ManejadorHttp {
  const responderFallaInterna = (solicitud: Request, falla: unknown): Response => {
    registrarError?.(solicitud, falla);
    if (esRutaApi(solicitud)) {
      return responderJson(500, {
        esquema: versionEsquemaSalida,
        error: { codigo: "interno", mensaje: "Falla interna de RIGE." },
      });
    }
    return responderHtmlSpa(500, htmlMinimo("Error 500", "Falla interna de RIGE."));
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
