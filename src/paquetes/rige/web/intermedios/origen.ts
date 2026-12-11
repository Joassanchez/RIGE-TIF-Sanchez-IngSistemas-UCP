import { versionEsquemaSalida } from "@rige/contratos/salidas";
import { errorSolicitudInvalida } from "../../aplicacion/errores";
import { responderHtmlSpa, responderJson } from "../respuesta";
import { respuestaErrorApi, type ManejadorHttp } from "./errores";

const rutaAlta = "/api/v1/resoluciones";

function rechazar(solicitud: Request, estado: 403 | 405, permitidos = "GET"): Response {
  const cabeceras = estado === 405 ? { Allow: permitidos } : undefined;
  let api = false;
  try {
    api = new URL(solicitud.url).pathname.startsWith("/api/");
  } catch {
    api = false;
  }
  if (api) {
    return responderJson(
      estado,
      { esquema: versionEsquemaSalida, error: { codigo: estado === 403 ? "origen-rechazado" : "metodo-no-permitido", mensaje: "Solicitud rechazada." } },
      cabeceras,
    );
  }
  const html =
    '<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Solicitud rechazada · RIGE</title></head><body><section><h1>Solicitud rechazada</h1><p>Solicitud rechazada.</p><a href="/">Volver a Inicio</a></section></body></html>';
  return responderHtmlSpa(estado, html, cabeceras);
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
    if (solicitud.method === "POST") {
      const origin = solicitud.headers.get("Origin")?.toLowerCase();
      if (origin !== undefined && origin !== `http://127.0.0.1:${puerto}` && origin !== `http://localhost:${puerto}`) {
        return rechazar(solicitud, 403);
      }
      if (!esAlta) {
        return rechazar(solicitud, 405, "GET");
      }
      const tipo = solicitud.headers.get("Content-Type")?.split(";")[0]?.trim().toLowerCase();
      if (tipo !== "application/json") {
        return respuestaErrorApi(errorSolicitudInvalida("Content-Type debe ser application/json"));
      }
      return manejador(solicitud);
    }
    if (esAlta) {
      return rechazar(solicitud, 405, "POST");
    }
    if (solicitud.method !== "GET") {
      return rechazar(solicitud, 405, "GET");
    }
    return manejador(solicitud);
  };
}
