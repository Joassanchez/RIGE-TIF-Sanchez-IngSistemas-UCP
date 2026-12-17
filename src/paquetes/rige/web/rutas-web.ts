import { manejarApi } from "./api";
import type { ManejadorHttp } from "./intermedios/errores";
import { activosEmbebidos, esRutaApi, responderHtmlSpa, responderRecurso } from "./respuesta";
import type { CasosWeb, PresentacionWeb } from "./servidor";
import { documentoSpa, esRutaSpa, responderPaginaNoEncontrada } from "./spa";

export function crearEnrutador(casos: CasosWeb, presentacion: PresentacionWeb): ManejadorHttp {
  const activos = activosEmbebidos();
  const htmlSpa = documentoSpa(presentacion.versionHerramienta);

  return (solicitud: Request): Response | Promise<Response> => {
    const url = new URL(solicitud.url);
    const { pathname } = url;

    if (esRutaApi(pathname)) {
      return manejarApi(solicitud, url, casos, presentacion);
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
