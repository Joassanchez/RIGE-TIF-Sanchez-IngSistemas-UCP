import { errorMetodoNoPermitido, errorOrigenRechazado, errorSolicitudInvalida } from "../../aplicacion/errores";
import { esRutaApi, paginaError } from "../respuesta";
import { respuestaErrorApi, type ManejadorHttp } from "./errores";

const rutaAlta = "/api/v1/resoluciones";

function rechazar(solicitud: Request, estado: 403 | 405, permitidos = "GET"): Response {
  const cabeceras = estado === 405 ? { Allow: permitidos } : undefined;
  if (esRutaApi(solicitud)) {
    return respuestaErrorApi(estado === 403 ? errorOrigenRechazado : errorMetodoNoPermitido, cabeceras);
  }
  return paginaError(estado, "Solicitud rechazada", "Solicitud rechazada.", undefined, cabeceras);
}

export function conVerificacionDeOrigen(
  puerto: number,
  manejador: ManejadorHttp,
): ManejadorHttp {
  return (solicitud) => {
    const host = solicitud.headers.get("Host")?.toLowerCase();
    if (host !== `127.0.0.1:${puerto}` && host !== `localhost:${puerto}`) {
      return rechazar(solicitud, 403);
    }
    const sitio = solicitud.headers.get("Sec-Fetch-Site");
    if (sitio !== null && sitio !== "same-origin" && sitio !== "none") {
      return rechazar(solicitud, 403);
    }
    const pathname = new URL(solicitud.url).pathname;
    const esAlta = pathname === rutaAlta;
    // El método se evalúa antes que Origin (RNF-09 CA-2): fuera del alta, todo lo que no es GET es 405.
    if (esAlta && solicitud.method !== "POST") {
      return rechazar(solicitud, 405, "POST");
    }
    if (!esAlta && solicitud.method !== "GET") {
      return rechazar(solicitud, 405, "GET");
    }
    if (!esAlta) {
      return manejador(solicitud);
    }
    const origin = solicitud.headers.get("Origin")?.toLowerCase();
    if (origin !== undefined && origin !== `http://127.0.0.1:${puerto}` && origin !== `http://localhost:${puerto}`) {
      return rechazar(solicitud, 403);
    }
    const tipo = solicitud.headers.get("Content-Type")?.split(";")[0]?.trim().toLowerCase();
    if (tipo !== "application/json") {
      return respuestaErrorApi(errorSolicitudInvalida("Content-Type debe ser application/json"));
    }
    return manejador(solicitud);
  };
}
