import { manejarApi } from "./api";
import { crearGestorEventos } from "./eventos";
import type { ManejadorHttp } from "./intermedios/errores";
import { activosEmbebidos, responderHtmlSpa, responderRecurso } from "./respuesta";
import type { CasosWeb, PresentacionWeb } from "./servidor";
import { documentoSpa, esRutaSpa, responderPaginaNoEncontrada } from "./spa";

export function crearEnrutador(casos: CasosWeb, presentacion: PresentacionWeb): ManejadorHttp {
  const activos = activosEmbebidos();
  const htmlSpa = documentoSpa(presentacion.versionHerramienta);
  const gestorEventos = presentacion.gestorEventos ?? crearGestorEventos();
  const presentacionConEventos: PresentacionWeb = { ...presentacion, gestorEventos };

  return (solicitud: Request): Response | Promise<Response> => {
    const url = new URL(solicitud.url);
    const { pathname } = url;

    if (pathname.startsWith("/api/")) {
      return manejarApi(solicitud, url, casos, presentacionConEventos);
    }

    const activo = Object.hasOwn(activos, pathname) ? activos[pathname] : undefined;
    if (activo !== undefined) {
      return responderRecurso(activo.tipo, activo.contenido);
    }

    if (esRutaSpa(pathname)) {
      return responderHtmlSpa(200, htmlSpa);
    }

    return responderPaginaNoEncontrada(pathname);
  };
}
