import { createHash } from "node:crypto";
import { nombresEsquemasSalida, versionEsquemaSalida } from "@rige/contratos/salidas";
import { errorRutaInexistente, errorSolicitudInvalida, type ErrorUso } from "../aplicacion/errores";
import { versionRige, type Resultado } from "../aplicacion/respuestas";
import { respuestaErrorApi, respuestaServicioNoDisponible } from "./intermedios/errores";
import { construirOpenApi } from "./openapi";
import { responderJson, responderSinContenido } from "./respuesta";
import type { CasosWeb, PresentacionWeb } from "./servidor";

export const maxBytesCuerpo = 64 * 1024;
/** Respuestas que llevan valores declarados (pueden contener credenciales literales): nunca en la caché. */
const cacheValores = "no-store";
/** Resto de las respuestas de Resoluciones: el navegador revalida siempre con ETag (`sobre` cambia al guardar). */
const cacheRevalidable = "no-cache";

function calcularEtag(cuerpo: unknown): string {
  const hash = createHash("sha256").update(JSON.stringify(cuerpo)).digest("hex").slice(0, 24);
  return `"${hash}"`;
}

function coincideEtag(solicitud: Request, etag: string): boolean {
  const cabecera = solicitud.headers.get("If-None-Match");
  if (!cabecera) return false;
  if (cabecera.trim() === "*") return true;
  return cabecera
    .split(",")
    .map((item) => item.trim().replace(/^W\//, ""))
    .includes(etag);
}

function responderConEtag(solicitud: Request, cuerpo: unknown, cache: string): Response {
  const etag = calcularEtag(cuerpo);
  if (coincideEtag(solicitud, etag)) {
    return responderSinContenido(304, { ETag: etag }, cache);
  }
  return responderJson(200, cuerpo, { ETag: etag }, cache);
}

function decodificarSegmento(segmento: string): Resultado<string, ErrorUso> {
  if (/%(?![0-9a-f]{2})/i.test(segmento)) {
    return { exito: false, error: errorSolicitudInvalida("codificación de agente inválida") };
  }
  try {
    const valor = decodeURIComponent(segmento);
    if (!valor.trim()) {
      return { exito: false, error: errorSolicitudInvalida("el agente está vacío") };
    }
    return { exito: true, valor };
  } catch (error) {
    if (!(error instanceof URIError)) throw error;
    return { exito: false, error: errorSolicitudInvalida("codificación de agente inválida") };
  }
}

/** Lee el cuerpo hasta el límite y corta el flujo al superarlo, también con Transfer-Encoding: chunked (X-05). */
async function leerCuerpoAcotado(solicitud: Request): Promise<string | undefined> {
  if (!solicitud.body) return "";
  const lector = solicitud.body.getReader();
  const partes: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await lector.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytesCuerpo) {
      await lector.cancel();
      return undefined;
    }
    partes.push(value);
  }
  return new TextDecoder().decode(Buffer.concat(partes));
}

async function leerCuerpoJson(solicitud: Request): Promise<Resultado<{ readonly proyecto: string; readonly agente?: string }, ErrorUso>> {
  const largo = solicitud.headers.get("Content-Length");
  if (largo !== null && Number(largo) > maxBytesCuerpo) {
    return { exito: false, error: errorSolicitudInvalida("el cuerpo JSON supera el límite permitido") };
  }
  const texto = await leerCuerpoAcotado(solicitud);
  if (texto === undefined) {
    return { exito: false, error: errorSolicitudInvalida("el cuerpo JSON supera el límite permitido") };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(texto);
  } catch {
    return { exito: false, error: errorSolicitudInvalida("el cuerpo JSON no es válido") };
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return { exito: false, error: errorSolicitudInvalida("se esperaba un objeto JSON") };
  }
  const datos = parsed as Record<string, unknown>;
  if (typeof datos.proyecto !== "string" || !datos.proyecto.trim()) {
    return { exito: false, error: errorSolicitudInvalida("indique un proyecto no vacío") };
  }
  if (datos.agente !== undefined && (typeof datos.agente !== "string" || !datos.agente.trim())) {
    return { exito: false, error: errorSolicitudInvalida("el agente debe ser un texto no vacío") };
  }
  return {
    exito: true,
    valor: {
      proyecto: datos.proyecto,
      ...(datos.agente === undefined ? {} : { agente: datos.agente }),
    },
  };
}

function responderEstado(casos: CasosWeb, presentacion: PresentacionWeb): Response {
  const resultado = casos.consultarEstado();
  if (!resultado.exito) return respuestaErrorApi(resultado.error);
  return responderJson(200, {
    esquema: versionEsquemaSalida,
    versionRige,
    versionHerramienta: presentacion.versionHerramienta,
    almacen: {
      versionEsquema: resultado.valor.almacen.versionEsquema,
      disponible: true,
    },
  });
}

function responderRecientes(url: URL, casos: CasosWeb): Response {
  const tieneProyecto = url.searchParams.has("proyecto");
  const proyecto = url.searchParams.get("proyecto") ?? undefined;
  if (tieneProyecto && !proyecto?.trim()) {
    return respuestaErrorApi(errorSolicitudInvalida("el proyecto está vacío"));
  }
  const resultado = casos.consultarProyectosRecientes(proyecto);
  return resultado.exito ? responderJson(200, resultado.valor) : respuestaErrorApi(resultado.error);
}

async function responderAltaResolucion(solicitud: Request, casos: CasosWeb): Promise<Response> {
  const cuerpo = await leerCuerpoJson(solicitud);
  if (!cuerpo.exito) return respuestaErrorApi(cuerpo.error);
  const { proyecto, agente } = cuerpo.valor;
  const resultado = agente === undefined ? casos.resolverProyecto(proyecto) : casos.resolverProyecto(proyecto, agente);
  if (!resultado.exito) return respuestaErrorApi(resultado.error);
  return responderJson(
    201,
    { esquema: versionEsquemaSalida, id: resultado.valor.id },
    { Location: `/api/v1/resoluciones/${resultado.valor.id}` },
  );
}

function responderResumenResolucion(solicitud: Request, id: string, casos: CasosWeb): Response {
  const resumen = casos.consultarResumenResolucion(id);
  if (!resumen.exito) return respuestaErrorApi(resumen.error);
  const { versionHerramienta, agentes, sobre } = resumen.valor;
  return responderConEtag(
    solicitud,
    { esquema: versionEsquemaSalida, id: resumen.valor.id, versionHerramienta, agentes, sobre },
    cacheRevalidable,
  );
}

function responderAgentesResolucion(solicitud: Request, id: string, casos: CasosWeb): Response {
  const agentes = casos.consultarAgentes(id);
  if (!agentes.exito) return respuestaErrorApi(agentes.error);
  return responderConEtag(solicitud, agentes.valor, cacheRevalidable);
}

function responderAgenteValores(solicitud: Request, id: string, nombreCodificado: string, url: URL, casos: CasosWeb): Response {
  const nombre = decodificarSegmento(nombreCodificado);
  if (!nombre.exito) return respuestaErrorApi(nombre.error);
  const clave = url.searchParams.get("clave") ?? "";
  const resultado = casos.consultarResolucion(id, nombre.valor, clave);
  if (!resultado.exito) return respuestaErrorApi(resultado.error);
  return responderConEtag(solicitud, resultado.valor, cacheValores);
}

function responderPermiso(solicitud: Request, id: string, url: URL, casos: CasosWeb): Response {
  const parametros = url.searchParams;
  if (parametros.has("sujeto") === parametros.has("herramienta")) {
    return respuestaErrorApi(errorSolicitudInvalida("indique sujeto o herramienta, en forma excluyente"));
  }
  const agente = parametros.get("agente") ?? "";
  if (!agente.trim()) {
    return respuestaErrorApi(errorSolicitudInvalida("el agente está vacío"));
  }
  const accion = parametros.has("herramienta")
    ? { herramienta: parametros.get("herramienta")! }
    : { sujeto: parametros.get("sujeto")! };
  const resultado = casos.consultarPermiso(id, {
    agente,
    objetivo: parametros.get("objetivo") ?? "",
    ...accion,
    ...(parametros.has("lanzadoPor") ? { lanzadoPor: parametros.get("lanzadoPor")! } : {}),
  });
  if (!resultado.exito) return respuestaErrorApi(resultado.error);
  return responderConEtag(solicitud, resultado.valor, cacheValores);
}

function responderReglas(solicitud: Request, id: string, url: URL, casos: CasosWeb): Response {
  const agente = url.searchParams.get("agente") ?? "";
  if (!agente.trim()) {
    return respuestaErrorApi(errorSolicitudInvalida("el agente está vacío"));
  }
  const resultado = casos.consultarReglas(id, {
    agente,
    ...(url.searchParams.has("lanzadoPor") ? { lanzadoPor: url.searchParams.get("lanzadoPor")! } : {}),
  });
  if (!resultado.exito) return respuestaErrorApi(resultado.error);
  return responderConEtag(solicitud, resultado.valor, cacheValores);
}

function responderEntradas(url: URL, casos: CasosWeb): Response {
  const proyecto = url.searchParams.get("proyecto") ?? "";
  const resultado = casos.consultarEntradas(proyecto);
  return resultado.exito ? responderJson(200, resultado.valor) : respuestaErrorApi(resultado.error);
}

function responderHallazgos(url: URL, casos: CasosWeb): Response {
  const proyecto = url.searchParams.get("proyecto") ?? "";
  const resultado = casos.consultarHallazgos(proyecto, { explicar: true });
  return resultado.exito ? responderJson(200, resultado.valor) : respuestaErrorApi(resultado.error);
}

function responderCredenciales(url: URL, casos: CasosWeb): Response {
  if (!casos.consultarCredenciales) {
    return respuestaServicioNoDisponible("La inspección de credenciales no está habilitada.");
  }
  const proyecto = url.searchParams.get("proyecto") ?? "";
  const resultado = casos.consultarCredenciales(proyecto);
  return resultado.exito ? responderJson(200, resultado.valor) : respuestaErrorApi(resultado.error);
}

function responderEventos(solicitud: Request, url: URL, casos: CasosWeb, presentacion: PresentacionWeb): Response {
  if (!casos.observarProyecto) {
    return respuestaServicioNoDisponible("La observación de cambios en disco no está habilitada.");
  }
  const proyecto = url.searchParams.get("proyecto") ?? "";
  return presentacion.gestorEventos.responderEventosSse(solicitud, proyecto, casos.observarProyecto);
}

function responderComparar(solicitud: Request, url: URL, casos: CasosWeb): Response {
  const resultado = casos.compararResoluciones(
    url.searchParams.get("desde") ?? "",
    url.searchParams.get("hasta") ?? "",
  );
  if (!resultado.exito) return respuestaErrorApi(resultado.error);
  return responderConEtag(solicitud, resultado.valor, cacheValores);
}

interface ContextoApi {
  readonly solicitud: Request;
  readonly url: URL;
  readonly casos: CasosWeb;
  readonly presentacion: PresentacionWeb;
}

export interface RutaApi {
  readonly metodo: "GET" | "POST";
  /** Plantilla de la ruta en la notación de OpenAPI. */
  readonly plantilla: string;
  readonly responder: (parametros: readonly string[], ctx: ContextoApi) => Response | Promise<Response>;
}

/** Tabla única del enrutador de la API; OpenAPI y las pruebas se contrastan contra ella. */
export const rutasApi: readonly RutaApi[] = [
  { metodo: "GET", plantilla: "/api/v1/estado", responder: (_p, { casos, presentacion }) => responderEstado(casos, presentacion) },
  {
    metodo: "GET",
    plantilla: "/api/v1/esquemas",
    responder: () => responderJson(200, { esquema: versionEsquemaSalida, esquemas: nombresEsquemasSalida }, undefined, "public, max-age=300"),
  },
  {
    metodo: "GET",
    plantilla: "/api/v1/openapi.json",
    responder: (_p, { presentacion }) => responderJson(200, construirOpenApi(presentacion.versionHerramienta), undefined, "public, max-age=300"),
  },
  { metodo: "GET", plantilla: "/api/v1/recientes", responder: (_p, { url, casos }) => responderRecientes(url, casos) },
  { metodo: "POST", plantilla: "/api/v1/resoluciones", responder: (_p, { solicitud, casos }) => responderAltaResolucion(solicitud, casos) },
  { metodo: "GET", plantilla: "/api/v1/entradas", responder: (_p, { url, casos }) => responderEntradas(url, casos) },
  { metodo: "GET", plantilla: "/api/v1/hallazgos", responder: (_p, { url, casos }) => responderHallazgos(url, casos) },
  { metodo: "GET", plantilla: "/api/v1/credenciales", responder: (_p, { url, casos }) => responderCredenciales(url, casos) },
  {
    metodo: "GET",
    plantilla: "/api/v1/eventos",
    responder: (_p, { solicitud, url, casos, presentacion }) => responderEventos(solicitud, url, casos, presentacion),
  },
  { metodo: "GET", plantilla: "/api/v1/comparar", responder: (_p, { solicitud, url, casos }) => responderComparar(solicitud, url, casos) },
  {
    metodo: "GET",
    plantilla: "/api/v1/resoluciones/{id}",
    responder: ([id], { solicitud, casos }) => responderResumenResolucion(solicitud, id!, casos),
  },
  {
    metodo: "GET",
    plantilla: "/api/v1/resoluciones/{id}/agentes",
    responder: ([id], { solicitud, casos }) => responderAgentesResolucion(solicitud, id!, casos),
  },
  {
    metodo: "GET",
    plantilla: "/api/v1/resoluciones/{id}/agentes/{nombre}",
    responder: ([id, nombre], { solicitud, url, casos }) => responderAgenteValores(solicitud, id!, nombre!, url, casos),
  },
  {
    metodo: "GET",
    plantilla: "/api/v1/resoluciones/{id}/permiso",
    responder: ([id], { solicitud, url, casos }) => responderPermiso(solicitud, id!, url, casos),
  },
  {
    metodo: "GET",
    plantilla: "/api/v1/resoluciones/{id}/reglas",
    responder: ([id], { solicitud, url, casos }) => responderReglas(solicitud, id!, url, casos),
  },
];

const rutasCompiladas = rutasApi.map((ruta) => ({
  ruta,
  patron: new RegExp(`^${ruta.plantilla.replaceAll(".", "\\.").replace(/\{[^}]+\}/g, "([^/]+)")}$`),
}));

export function manejarApi(
  solicitud: Request,
  url: URL,
  casos: CasosWeb,
  presentacion: PresentacionWeb,
): Response | Promise<Response> {
  const ctx: ContextoApi = { solicitud, url, casos, presentacion };
  for (const { ruta, patron } of rutasCompiladas) {
    if (ruta.metodo !== solicitud.method) continue;
    const capturas = patron.exec(url.pathname);
    if (capturas) return ruta.responder(capturas.slice(1), ctx);
  }

  return respuestaErrorApi(errorRutaInexistente(url.pathname));
}
