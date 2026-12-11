import type {
  AltaResolucionApi,
  CredencialDetectada,
  ErrorApi,
  EstadoApi,
  EventoCambioDisco,
  RespuestaCredenciales,
  ResumenResolucionApi,
  ValoresAgenteApi,
} from "@rige/contratos/http";
import type {
  RespuestaComparacion,
  RespuestaEntradas,
  RespuestaHallazgos,
  RespuestaHistorialProyecto,
  RespuestaPermiso,
  RespuestaProyectosRecientes,
  RespuestaReglas,
} from "@rige/contratos/salidas";

export type {
  AltaResolucionApi,
  CredencialDetectada,
  ErrorApi,
  EstadoApi,
  EventoCambioDisco,
  RespuestaCredenciales,
  ResumenResolucionApi,
  ValoresAgenteApi,
};

export type ResultadoApi<T> =
  | { readonly ok: true; readonly valor: T }
  | { readonly ok: false; readonly status: number; readonly error: ErrorApi };

function esErrorApi(valor: unknown): valor is ErrorApi {
  return (
    typeof valor === "object"
    && valor !== null
    && "codigo" in valor
    && typeof (valor as { codigo: unknown }).codigo === "string"
    && "mensaje" in valor
    && typeof (valor as { mensaje: unknown }).mensaje === "string"
  );
}

async function solicitar<T>(rutaRelativaApi: string, init?: RequestInit): Promise<ResultadoApi<T>> {
  let respuesta: Response;
  try {
    respuesta = await fetch(rutaRelativaApi, init);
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

  let cuerpo: unknown;
  let jsonValido = true;
  try {
    cuerpo = (await respuesta.json()) as unknown;
  } catch (falla) {
    if (falla instanceof DOMException && falla.name === "AbortError") {
      throw falla;
    }
    jsonValido = false;
  }

  if (respuesta.ok) {
    if (!jsonValido) {
      return {
        ok: false,
        status: respuesta.status,
        error: { codigo: "respuesta-invalida", mensaje: "El servidor local devolvió una respuesta no válida." },
      };
    }
    return { ok: true, valor: cuerpo as T };
  }

  if (
    jsonValido
    && typeof cuerpo === "object"
    && cuerpo !== null
    && "error" in cuerpo
    && esErrorApi((cuerpo as { error: unknown }).error)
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
