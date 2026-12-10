import type {
  RespuestaAgentes,
  RespuestaComparacion,
  RespuestaEntradas,
  RespuestaHallazgos,
  RespuestaHistorialProyecto,
  RespuestaPermiso,
  RespuestaProyectosRecientes,
  RespuestaReglas,
  RespuestaValores,
} from "../../rige/aplicacion/respuestas/contrato-generado";
import type { CredencialDetectada, RespuestaCredenciales } from "../../rige/aplicacion/respuestas/credenciales";
import type { SobreAlmacen } from "../../rige/aplicacion/respuestas/sobre";

export type { CredencialDetectada, RespuestaCredenciales };

export interface ErrorApi {
  readonly codigo: string;
  readonly mensaje: string;
  readonly ubicacion?: {
    readonly archivo: string;
    readonly linea?: number;
    readonly columna?: number;
  };
  readonly pista?: string;
}

export type ResultadoApi<T> =
  | { readonly ok: true; readonly valor: T }
  | { readonly ok: false; readonly status: number; readonly error: ErrorApi };

export interface EstadoApi {
  readonly esquema: number;
  readonly versionRige: string;
  readonly versionHerramienta: string;
  readonly almacen: {
    readonly versionEsquema: number | null;
    readonly disponible: boolean;
  };
}

export interface ResumenResolucionApi {
  readonly esquema: number;
  readonly id: number;
  readonly versionHerramienta: string;
  readonly agentes: RespuestaAgentes;
  readonly sobre: SobreAlmacen | null;
}

export interface ValoresAgenteApi {
  readonly respuesta: RespuestaValores;
  readonly sobre: SobreAlmacen;
}

export interface AltaResolucionApi {
  readonly esquema: number;
  readonly id: number;
}

async function solicitar<T>(rutaRelativaApi: string, init?: RequestInit): Promise<ResultadoApi<T>> {
  try {
    const respuesta = await fetch(rutaRelativaApi, init);
    const cuerpo = (await respuesta.json()) as unknown;
    if (respuesta.ok) {
      return { ok: true, valor: cuerpo as T };
    }
    if (
      typeof cuerpo === "object"
      && cuerpo !== null
      && "error" in cuerpo
      && typeof (cuerpo as { error: unknown }).error === "object"
      && (cuerpo as { error: unknown }).error !== null
    ) {
      return {
        ok: false,
        status: respuesta.status,
        error: (cuerpo as { error: ErrorApi }).error,
      };
    }
    return {
      ok: false,
      status: respuesta.status,
      error: { codigo: "error-http", mensaje: `Error HTTP ${respuesta.status}.` },
    };
  } catch (falla) {
    if (falla instanceof DOMException && falla.name === "AbortError") {
      throw falla;
    }
    return {
      ok: false,
      status: 0,
      error: {
        codigo: "conexion-local-fallida",
        mensaje: falla instanceof Error ? falla.message : "No se pudo conectar con el servidor local de RIGE.",
      },
    };
  }
}

export function obtenerEstado(signal?: AbortSignal): Promise<ResultadoApi<EstadoApi>> {
  return solicitar<EstadoApi>("/api/v1/estado", signal ? { signal } : undefined);
}

export function obtenerRecientes(signal?: AbortSignal): Promise<ResultadoApi<RespuestaProyectosRecientes>> {
  return solicitar<RespuestaProyectosRecientes>("/api/v1/recientes", signal ? { signal } : undefined);
}

export function obtenerHistorialProyecto(
  proyecto: string,
  signal?: AbortSignal,
): Promise<ResultadoApi<RespuestaHistorialProyecto>> {
  const qs = new URLSearchParams({ proyecto });
  return solicitar<RespuestaHistorialProyecto>(`/api/v1/recientes?${qs}`, signal ? { signal } : undefined);
}

export function analizarProyecto(
  proyecto: string,
  agente?: string,
  signal?: AbortSignal,
): Promise<ResultadoApi<AltaResolucionApi>> {
  return solicitar<AltaResolucionApi>("/api/v1/resoluciones", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ proyecto, ...(agente ? { agente } : {}) }),
    ...(signal ? { signal } : {}),
  });
}

export function obtenerResumenResolucion(
  id: number,
  signal?: AbortSignal,
): Promise<ResultadoApi<ResumenResolucionApi>> {
  return solicitar<ResumenResolucionApi>(`/api/v1/resoluciones/${id}`, signal ? { signal } : undefined);
}

export function obtenerAgentes(id: number, signal?: AbortSignal): Promise<ResultadoApi<RespuestaAgentes>> {
  return solicitar<RespuestaAgentes>(`/api/v1/resoluciones/${id}/agentes`, signal ? { signal } : undefined);
}

export function obtenerValoresAgente(
  id: number,
  nombre: string,
  clave?: string,
  signal?: AbortSignal,
): Promise<ResultadoApi<ValoresAgenteApi>> {
  const qs = clave ? `?${new URLSearchParams({ clave })}` : "";
  return solicitar<ValoresAgenteApi>(
    `/api/v1/resoluciones/${id}/agentes/${encodeURIComponent(nombre)}${qs}`,
    signal ? { signal } : undefined,
  );
}

export function consultarPermisoApi(
  id: number,
  params: {
    readonly agente: string;
    readonly forma: "sujeto" | "herramienta";
    readonly nombre: string;
    readonly objetivo: string;
    readonly lanzadoPor?: string;
  },
  signal?: AbortSignal,
): Promise<ResultadoApi<RespuestaPermiso>> {
  const qs = new URLSearchParams({
    agente: params.agente,
    objetivo: params.objetivo,
    [params.forma]: params.nombre,
    ...(params.lanzadoPor ? { lanzadoPor: params.lanzadoPor } : {}),
  });
  return solicitar<RespuestaPermiso>(
    `/api/v1/resoluciones/${id}/permiso?${qs}`,
    signal ? { signal } : undefined,
  );
}

export function obtenerReglas(
  id: number,
  agente: string,
  lanzadoPor?: string,
  signal?: AbortSignal,
): Promise<ResultadoApi<RespuestaReglas>> {
  const qs = new URLSearchParams({
    agente,
    ...(lanzadoPor ? { lanzadoPor } : {}),
  });
  return solicitar<RespuestaReglas>(
    `/api/v1/resoluciones/${id}/reglas?${qs}`,
    signal ? { signal } : undefined,
  );
}

export function obtenerHallazgos(
  proyecto: string,
  signal?: AbortSignal,
): Promise<ResultadoApi<RespuestaHallazgos>> {
  const qs = new URLSearchParams({ proyecto });
  return solicitar<RespuestaHallazgos>(`/api/v1/hallazgos?${qs}`, signal ? { signal } : undefined);
}

export function obtenerEntradas(
  proyecto: string,
  signal?: AbortSignal,
): Promise<ResultadoApi<RespuestaEntradas>> {
  const qs = new URLSearchParams({ proyecto });
  return solicitar<RespuestaEntradas>(`/api/v1/entradas?${qs}`, signal ? { signal } : undefined);
}

export function compararAnalisis(
  desde: number,
  hasta: number,
  signal?: AbortSignal,
): Promise<ResultadoApi<RespuestaComparacion>> {
  const qs = new URLSearchParams({ desde: String(desde), hasta: String(hasta) });
  return solicitar<RespuestaComparacion>(`/api/v1/comparar?${qs}`, signal ? { signal } : undefined);
}

export function obtenerCredenciales(
  proyecto: string,
  signal?: AbortSignal,
): Promise<ResultadoApi<RespuestaCredenciales>> {
  const qs = new URLSearchParams({ proyecto });
  return solicitar<RespuestaCredenciales>(`/api/v1/credenciales?${qs}`, signal ? { signal } : undefined);
}

export interface EventoCambioDisco {
  readonly proyecto: string;
  readonly archivo: string;
  readonly instante: string;
}

export function suscribirCambiosDisco(
  proyecto: string,
  alCambiar: (evento: EventoCambioDisco) => void,
): () => void {
  if (typeof EventSource === "undefined" || !proyecto.trim()) {
    return () => {};
  }
  const qs = new URLSearchParams({ proyecto });
  const fuente = new EventSource(`/api/v1/eventos?${qs}`);
  const manejarCambio = (ev: MessageEvent) => {
    try {
      const parsed = JSON.parse(String(ev.data)) as Partial<EventoCambioDisco>;
      if (typeof parsed.archivo === "string" && typeof parsed.instante === "string") {
        alCambiar({
          proyecto: typeof parsed.proyecto === "string" ? parsed.proyecto : proyecto,
          archivo: parsed.archivo,
          instante: parsed.instante,
        });
      }
    } catch {
      // Ignora mensajes malformados sin interrumpir la suscripción.
    }
  };
  fuente.addEventListener("cambio", manejarCambio as EventListener);
  return () => {
    fuente.removeEventListener("cambio", manejarCambio as EventListener);
    fuente.close();
  };
}
