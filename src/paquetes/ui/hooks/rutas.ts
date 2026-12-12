import { useCallback, useEffect, useState } from "react";

export type VistaWorkspace = "resumen" | "agentes" | "permisos" | "reglas" | "historial" | "hallazgos" | "entradas";

export interface RutaApp {
  readonly modo: "inicio" | "workspace";
  readonly analisisId: number;
  readonly vista: VistaWorkspace;
  readonly agente?: string;
  readonly q: string;
  readonly sujeto: string;
  readonly forma: "sujeto" | "herramienta";
  readonly objetivo: string;
  readonly lanzadoPor: string;
}

export const vistasValidas = new Set<VistaWorkspace>([
  "resumen",
  "agentes",
  "permisos",
  "reglas",
  "historial",
  "hallazgos",
  "entradas",
]);

export function analizarUrl(loc: Pick<Location, "pathname" | "search">): RutaApp {
  const params = new URLSearchParams(loc.search);
  const q = params.get("q") ?? "";
  const herramienta = params.get("herramienta");
  const sujeto = herramienta ?? params.get("sujeto") ?? "read";
  const forma: "sujeto" | "herramienta" = herramienta !== null ? "herramienta" : "sujeto";
  const objetivo = params.get("objetivo") ?? ".env";
  const lanzadoPor = params.get("lanzadoPor") ?? "";
  const agenteParam = params.get("agente") ?? undefined;

  const match = /^\/analisis\/([0-9]+)(?:\/([^/]+)(?:\/([^/]+))?)?$/.exec(loc.pathname);
  if (!match?.[1]) {
    return {
      modo: "inicio",
      analisisId: 0,
      vista: "resumen",
      q,
      sujeto,
      forma,
      objetivo,
      lanzadoPor,
    };
  }
  const analisisId = Number(match[1]);
  const segVista = (match[2] ?? "resumen") as VistaWorkspace;
  const vista: VistaWorkspace = vistasValidas.has(segVista) ? segVista : "resumen";
  let agenteRuta: string | undefined;
  if (match[3] !== undefined) {
    try {
      agenteRuta = decodeURIComponent(match[3]);
    } catch {
      agenteRuta = undefined;
    }
  }
  const agente = agenteRuta ?? agenteParam;
  return {
    modo: "workspace",
    analisisId,
    vista,
    ...(agente === undefined ? {} : { agente }),
    q,
    sujeto,
    forma,
    objetivo,
    lanzadoPor,
  };
}

/**
 * `.` y `..` (también `%2E` y `%2E%2E`) son segmentos de punto: el analizador de URL
 * del navegador los elimina antes de pedir la ruta. Un agente con ese nombre viaja
 * en `?agente=`, que `analizarUrl` decodifica igual que el segmento.
 */
function esSegmentoPunto(agente: string): boolean {
  return agente === "." || agente === "..";
}

export function construirUrl(ruta: RutaApp): string {
  if (ruta.modo === "inicio") return "/";
  const agenteEnRuta = ruta.vista === "agentes" && ruta.agente !== undefined && ruta.agente !== "" && !esSegmentoPunto(ruta.agente);
  const base =
    ruta.vista === "resumen"
      ? `/analisis/${ruta.analisisId}`
      : agenteEnRuta
        ? `/analisis/${ruta.analisisId}/agentes/${encodeURIComponent(ruta.agente!)}`
        : `/analisis/${ruta.analisisId}/${ruta.vista}`;

  const params = new URLSearchParams();
  if (ruta.agente && !agenteEnRuta) params.set("agente", ruta.agente);
  if (ruta.q && ruta.vista === "agentes") params.set("q", ruta.q);
  if (ruta.vista === "permisos") {
    params.set(ruta.forma, ruta.sujeto);
    params.set("objetivo", ruta.objetivo);
    if (ruta.lanzadoPor) params.set("lanzadoPor", ruta.lanzadoPor);
  }
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

export function useRutaApp(alCambiarUbicacion?: () => void) {
  const [ruta, setRuta] = useState<RutaApp>(() => analizarUrl(window.location));

  const navegar = useCallback((nueva: RutaApp, reemplazar = false) => {
    setRuta(nueva);
    const destino = construirUrl(nueva);
    const actual = `${window.location.pathname}${window.location.search}`;
    if (destino !== actual) {
      if (reemplazar) {
        window.history.replaceState(null, "", destino);
      } else {
        window.history.pushState(null, "", destino);
      }
    }
    alCambiarUbicacion?.();
  }, [alCambiarUbicacion]);

  useEffect(() => {
    const manejarPop = () => {
      setRuta(analizarUrl(window.location));
      alCambiarUbicacion?.();
    };
    window.addEventListener("popstate", manejarPop);
    return () => window.removeEventListener("popstate", manejarPop);
  }, [alCambiarUbicacion]);

  return { ruta, navegar };
}
