import { createHash } from "node:crypto";
import { errorSolicitudInvalida, type ErrorUso } from "../../aplicacion/errores";
import { versionEsquemaSalida } from "../../aplicacion/respuestas/contrato-generado";
import { versionRige } from "../../aplicacion/respuestas/estado";
import type { Resultado } from "../../aplicacion/respuestas/resultado";
import type { SobreAlmacen } from "../../aplicacion/respuestas/sobre";
import { respuestaErrorApi } from "./intermedios/errores";
import { construirOpenApi } from "./openapi";
import { responderJson, responderSinContenido } from "./respuesta";
import type { CasosWeb, PresentacionWeb } from "./servidor";

const maxBytesCuerpo = 64 * 1024;
const cacheInmutable = "private, max-age=3600";
const erroresSinSobre = ["clave-no-resuelta", "agente-sin-declaraciones"];

const nombresEsquemas = [
  "estado",
  "agentes",
  "valores",
  "permiso",
  "reglas",
  "entradas",
  "hallazgos",
  "proyectos-recientes",
  "historial-proyecto",
  "comparacion",
  "error",
  "advertencia",
  "tiempos",
] as const;

function calcularEtag(cuerpo: unknown, semilla?: string): string {
  if (semilla && /^[a-f0-9]{16,128}$/i.test(semilla)) {
    return `"${semilla}"`;
  }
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

function responderConEtag(solicitud: Request, cuerpo: unknown, semilla?: string): Response {
  const etag = calcularEtag(cuerpo, semilla);
  if (coincideEtag(solicitud, etag)) {
    return responderSinContenido(304, { ETag: etag }, cacheInmutable);
  }
  return responderJson(200, cuerpo, { ETag: etag }, cacheInmutable);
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

async function leerCuerpoJson(solicitud: Request): Promise<Resultado<{ readonly proyecto: string; readonly agente?: string }, ErrorUso>> {
  const largo = solicitud.headers.get("Content-Length");
  if (largo !== null && Number(largo) > maxBytesCuerpo) {
    return { exito: false, error: errorSolicitudInvalida("el cuerpo JSON supera el límite permitido") };
  }
  const texto = await solicitud.text();
  if (Buffer.byteLength(texto, "utf8") > maxBytesCuerpo) {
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

function responderResumenResolucion(solicitud: Request, id: string, casos: CasosWeb, presentacion: PresentacionWeb): Response {
  const agentes = casos.consultarAgentes(id);
  if (!agentes.exito) return respuestaErrorApi(agentes.error);
  let sobre: SobreAlmacen | null = null;
  for (const agente of agentes.valor.agentes) {
    const foto = casos.consultarResolucion(id, agente.nombre, "");
    if (foto.exito) {
      sobre = foto.valor.sobre;
      break;
    }
    if (!erroresSinSobre.includes(foto.error.codigo)) return respuestaErrorApi(foto.error);
  }
  const versionHerramienta =
    "versionHerramienta" in agentes.valor && typeof agentes.valor.versionHerramienta === "string"
      ? agentes.valor.versionHerramienta
      : presentacion.versionHerramienta;
  const payload = {
    esquema: versionEsquemaSalida,
    id: Number(id),
    versionHerramienta,
    agentes: agentes.valor,
    sobre,
  };
  return responderConEtag(solicitud, payload, agentes.valor.resumenEntradas || undefined);
}

function responderAgentesResolucion(solicitud: Request, id: string, casos: CasosWeb): Response {
  const agentes = casos.consultarAgentes(id);
  if (!agentes.exito) return respuestaErrorApi(agentes.error);
  return responderConEtag(solicitud, agentes.valor);
}

function responderAgenteValores(solicitud: Request, id: string, nombreCodificado: string, url: URL, casos: CasosWeb): Response {
  const nombre = decodificarSegmento(nombreCodificado);
  if (!nombre.exito) return respuestaErrorApi(nombre.error);
  const clave = url.searchParams.get("clave") ?? "";
  const resultado = casos.consultarResolucion(id, nombre.valor, clave);
  if (!resultado.exito) return respuestaErrorApi(resultado.error);
  return responderConEtag(solicitud, resultado.valor);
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
  return responderConEtag(solicitud, resultado.valor);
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
  return responderConEtag(solicitud, resultado.valor);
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
    return responderJson(503, {
      esquema: versionEsquemaSalida,
      error: { codigo: "servicio-no-disponible", mensaje: "La inspección de credenciales no está habilitada." },
    });
  }
  const proyecto = url.searchParams.get("proyecto") ?? "";
  const resultado = casos.consultarCredenciales(proyecto);
  return resultado.exito ? responderJson(200, resultado.valor) : respuestaErrorApi(resultado.error);
}

function responderEventos(solicitud: Request, url: URL, casos: CasosWeb, presentacion: PresentacionWeb): Response {
  if (!casos.observarProyecto || !presentacion.gestorEventos) {
    return responderJson(503, {
      esquema: versionEsquemaSalida,
      error: { codigo: "servicio-no-disponible", mensaje: "La observación de cambios en disco no está habilitada." },
    });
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
  return responderConEtag(solicitud, resultado.valor);
}

const patronResolucionResumen = /^\/api\/v1\/resoluciones\/([^/]+)$/;
const patronResolucionAgentes = /^\/api\/v1\/resoluciones\/([^/]+)\/agentes$/;
const patronResolucionAgente = /^\/api\/v1\/resoluciones\/([^/]+)\/agentes\/([^/]+)$/;
const patronResolucionPermiso = /^\/api\/v1\/resoluciones\/([^/]+)\/permiso$/;
const patronResolucionReglas = /^\/api\/v1\/resoluciones\/([^/]+)\/reglas$/;

export function manejarApi(
  solicitud: Request,
  url: URL,
  casos: CasosWeb,
  presentacion: PresentacionWeb,
): Response | Promise<Response> {
  const ruta = url.pathname;
  if (ruta === "/api/v1/estado") return responderEstado(casos, presentacion);
  if (ruta === "/api/v1/esquemas") return responderJson(200, { esquema: versionEsquemaSalida, esquemas: nombresEsquemas }, undefined, "public, max-age=300");
  if (ruta === "/api/v1/openapi.json") return responderJson(200, construirOpenApi(presentacion.versionHerramienta), undefined, "public, max-age=300");
  if (ruta === "/api/v1/recientes") return responderRecientes(url, casos);
  if (ruta === "/api/v1/resoluciones" && solicitud.method === "POST") return responderAltaResolucion(solicitud, casos);
  if (ruta === "/api/v1/entradas") return responderEntradas(url, casos);
  if (ruta === "/api/v1/hallazgos") return responderHallazgos(url, casos);
  if (ruta === "/api/v1/credenciales") return responderCredenciales(url, casos);
  if (ruta === "/api/v1/eventos") return responderEventos(solicitud, url, casos, presentacion);
  if (ruta === "/api/v1/comparar") return responderComparar(solicitud, url, casos);

  const resumen = patronResolucionResumen.exec(ruta);
  if (resumen?.[1] !== undefined) return responderResumenResolucion(solicitud, resumen[1], casos, presentacion);

  const listaAgentes = patronResolucionAgentes.exec(ruta);
  if (listaAgentes?.[1] !== undefined) return responderAgentesResolucion(solicitud, listaAgentes[1], casos);

  const agente = patronResolucionAgente.exec(ruta);
  if (agente?.[1] !== undefined && agente[2] !== undefined) {
    return responderAgenteValores(solicitud, agente[1], agente[2], url, casos);
  }

  const permiso = patronResolucionPermiso.exec(ruta);
  if (permiso?.[1] !== undefined) return responderPermiso(solicitud, permiso[1], url, casos);

  const reglas = patronResolucionReglas.exec(ruta);
  if (reglas?.[1] !== undefined) return responderReglas(solicitud, reglas[1], url, casos);

  return responderJson(404, {
    esquema: versionEsquemaSalida,
    error: { codigo: "ruta-inexistente", mensaje: `Ruta de API no encontrada: ${ruta}` },
  });
}
