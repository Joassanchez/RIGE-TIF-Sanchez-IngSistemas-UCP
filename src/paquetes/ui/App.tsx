import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  analizarProyecto,
  obtenerCredenciales,
  obtenerEntradas,
  obtenerHallazgos,
  obtenerRecientes,
  obtenerResumenResolucion,
  suscribirCambiosDisco,
  type ErrorApi,
  type EventoCambioDisco,
  type RespuestaCredenciales,
  type ResumenResolucionApi,
} from "./api/cliente";
import { ErrorBanner } from "./componentes/ErrorBanner";
import { PaletaComandos, type ElementoComando } from "./componentes/PaletaComandos";
import { Sidebar, type VistaWorkspace } from "./componentes/Sidebar";
import { Toast } from "./componentes/Toast";
import type {
  RespuestaEntradas,
  RespuestaHallazgos,
  RespuestaProyectosRecientes,
} from "../rige/aplicacion/respuestas/contrato-generado";
import { usarTema } from "./tema/tema";
import { fechaLocal, nombreCortoProyecto } from "./utilidades/formato";
import { VistaAgentes } from "./vistas/Agentes";
import { VistaEntradas } from "./vistas/Entradas";
import { VistaHallazgos } from "./vistas/Hallazgos";
import { VistaHistorial } from "./vistas/Historial";
import { VistaInicio } from "./vistas/Inicio";
import { VistaPermisos, type ConsultaPermisoEstado } from "./vistas/Permisos";
import { VistaReglas } from "./vistas/Reglas";
import { VistaResumen } from "./vistas/Resumen";

interface RutaApp {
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

const vistasValidas = new Set<VistaWorkspace>([
  "resumen",
  "agentes",
  "permisos",
  "reglas",
  "historial",
  "hallazgos",
  "entradas",
]);

function analizarUrl(loc: Location): RutaApp {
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

function construirUrl(ruta: RutaApp): string {
  if (ruta.modo === "inicio") return "/";
  const base =
    ruta.vista === "resumen"
      ? `/analisis/${ruta.analisisId}`
      : ruta.vista === "agentes" && ruta.agente
        ? `/analisis/${ruta.analisisId}/agentes/${encodeURIComponent(ruta.agente)}`
        : `/analisis/${ruta.analisisId}/${ruta.vista}`;

  const params = new URLSearchParams();
  if (ruta.agente && !(ruta.vista === "agentes")) params.set("agente", ruta.agente);
  if (ruta.q && ruta.vista === "agentes") params.set("q", ruta.q);
  if (ruta.vista === "permisos") {
    params.set(ruta.forma, ruta.sujeto);
    if (ruta.objetivo) params.set("objetivo", ruta.objetivo);
    if (ruta.lanzadoPor) params.set("lanzadoPor", ruta.lanzadoPor);
  }
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

export function App({
  versionRige,
  versionHerramienta,
}: {
  readonly versionRige: string;
  readonly versionHerramienta: string;
}) {
  const [tema, cambiarTema] = usarTema();
  const [ruta, setRuta] = useState<RutaApp>(() => analizarUrl(window.location));

  const [recientes, setRecientes] = useState<RespuestaProyectosRecientes["proyectos"]>([]);
  const [resumen, setResumen] = useState<ResumenResolucionApi | null>(null);
  const [errorResumen, setErrorResumen] = useState<ErrorApi | null>(null);
  const [cargandoResumen, setCargandoResumen] = useState(false);

  const [entradas, setEntradas] = useState<RespuestaEntradas | null>(null);
  const [errorEntradas, setErrorEntradas] = useState<ErrorApi | null>(null);
  const [cargandoEntradas, setCargandoEntradas] = useState(false);

  const [hallazgos, setHallazgos] = useState<RespuestaHallazgos | null>(null);
  const [errorHallazgos, setErrorHallazgos] = useState<ErrorApi | null>(null);
  const [cargandoHallazgos, setCargandoHallazgos] = useState(false);

  const [credenciales, setCredenciales] = useState<RespuestaCredenciales | null>(null);
  const [errorCredenciales, setErrorCredenciales] = useState<ErrorApi | null>(null);
  const [cambioDisco, setCambioDisco] = useState<EventoCambioDisco | null>(null);
  const [reanalizandoWatch, setReanalizandoWatch] = useState(false);
  const [revisionDisco, setRevisionDisco] = useState(0);

  const [sidebarAbierta, setSidebarAbierta] = useState(false);
  const [cmdkAbierto, setCmdkAbierto] = useState(false);
  const [toastTexto, setToastTexto] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notificar = useCallback((texto: string) => {
    setToastTexto(texto);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastTexto(""), 2400);
  }, []);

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
    setSidebarAbierta(false);
  }, []);

  useEffect(() => {
    const manejarPop = () => {
      setRuta(analizarUrl(window.location));
      setSidebarAbierta(false);
    };
    window.addEventListener("popstate", manejarPop);
    return () => window.removeEventListener("popstate", manejarPop);
  }, []);

  useEffect(() => {
    const manejarTecla = (ev: KeyboardEvent) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
        ev.preventDefault();
        setCmdkAbierto((ab) => !ab);
      } else if (ev.key === "Escape") {
        if (cmdkAbierto) setCmdkAbierto(false);
        else if (sidebarAbierta) setSidebarAbierta(false);
      }
    };
    window.addEventListener("keydown", manejarTecla);
    return () => window.removeEventListener("keydown", manejarTecla);
  }, [cmdkAbierto, sidebarAbierta]);

  useEffect(() => {
    if (ruta.modo !== "workspace" || !ruta.analisisId) {
      setResumen(null);
      setEntradas(null);
      setHallazgos(null);
      setCredenciales(null);
      setCambioDisco(null);
      return undefined;
    }
    const controller = new AbortController();
    setCargandoResumen(true);
    setErrorResumen(null);

    Promise.all([
      obtenerResumenResolucion(ruta.analisisId, controller.signal),
      obtenerRecientes(controller.signal),
    ])
      .then(([resRes, resRec]) => {
        if (controller.signal.aborted) return;
        if (resRec.ok) setRecientes(resRec.valor.proyectos);
        if (!resRes.ok) {
          setErrorResumen(resRes.error);
          setResumen(null);
        } else {
          setResumen(resRes.valor);
        }
        setCargandoResumen(false);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setCargandoResumen(false);
      });

    return () => controller.abort();
  }, [ruta.modo, ruta.analisisId]);

  const proyectoUrl = resumen?.agentes.proyecto;
  useEffect(() => {
    if (!proyectoUrl) return undefined;
    const controller = new AbortController();
    setCargandoEntradas(true);
    setCargandoHallazgos(true);
    setErrorEntradas(null);
    setErrorHallazgos(null);
    setErrorCredenciales(null);

    Promise.all([
      obtenerEntradas(proyectoUrl, controller.signal),
      obtenerHallazgos(proyectoUrl, controller.signal),
      obtenerCredenciales(proyectoUrl, controller.signal),
    ])
      .then(([resEnt, resHal, resCred]) => {
        if (controller.signal.aborted) return;
        if (resEnt.ok) setEntradas(resEnt.valor);
        else setErrorEntradas(resEnt.error);
        setCargandoEntradas(false);

        if (resHal.ok) setHallazgos(resHal.valor);
        else setErrorHallazgos(resHal.error);
        setCargandoHallazgos(false);

        if (resCred.ok) setCredenciales(resCred.valor);
        else setErrorCredenciales(resCred.error);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setCargandoEntradas(false);
        setCargandoHallazgos(false);
      });

    return () => controller.abort();
  }, [proyectoUrl, revisionDisco]);

  useEffect(() => {
    setCambioDisco(null);
    if (ruta.modo !== "workspace" || !proyectoUrl) return undefined;
    return suscribirCambiosDisco(proyectoUrl, (evento) => {
      setCambioDisco(evento);
    });
  }, [ruta.modo, proyectoUrl]);

  const abrirAnalisis = useCallback(
    (id: number, mensaje?: string) => {
      setCambioDisco(null);
      setRevisionDisco((n) => n + 1);
      navegar({
        ...ruta,
        modo: "workspace",
        analisisId: id,
        vista: "resumen",
        q: "",
      });
      if (mensaje) notificar(mensaje);
    },
    [navegar, notificar, ruta],
  );

  const reanalizarDesdeWatch = useCallback(async () => {
    if (!proyectoUrl || reanalizandoWatch) return;
    setReanalizandoWatch(true);
    const res = await analizarProyecto(proyectoUrl);
    setReanalizandoWatch(false);
    if (!res.ok) {
      notificar(res.error.mensaje);
      return;
    }
    setCambioDisco(null);
    abrirAnalisis(
      res.valor.id,
      res.valor.id === resumen?.id ? "Sin cambios efectivos en disco" : `Nuevo análisis #${res.valor.id}`,
    );
  }, [abrirAnalisis, notificar, proyectoUrl, reanalizandoWatch, resumen?.id]);

  const listaAgentes = resumen?.agentes.agentes ?? [];
  const agenteActivo =
    ruta.agente && listaAgentes.some((a) => a.nombre === ruta.agente)
      ? ruta.agente
      : listaAgentes[0]?.nombre ?? "build";

  const cmdkItems = useMemo<readonly ElementoComando[]>(() => {
    if (!resumen) return [];
    const proyNombre = nombreCortoProyecto(resumen.agentes.proyecto);
    return [
      ...(
        [
          ["resumen", "Resumen"],
          ["agentes", "Agentes"],
          ["permisos", "Permisos"],
          ["reglas", "Reglas y Matriz"],
          ["historial", "Historial y Comparar"],
          ["hallazgos", "Hallazgos"],
          ["entradas", "Entradas"],
        ] as const
      ).map(([v, label]) => ({
        id: `vista-${v}`,
        tipo: "Vista",
        titulo: `Ir a ${label}`,
        sub: proyNombre,
        ejecutar: () => navegar({ ...ruta, vista: v, q: "" }),
      })),
      ...resumen.agentes.agentes.map((a) => ({
        id: `ag-${a.nombre}`,
        tipo: "Agente",
        titulo: a.nombre,
        sub: `${a.modo} · ${a.origen}`,
        ejecutar: () => navegar({ ...ruta, vista: "agentes", agente: a.nombre, q: "" }),
      })),
      ...recientes
        .filter((p) => p.proyecto !== resumen.agentes.proyecto)
        .map((p) => ({
          id: `proy-${p.id}`,
          tipo: "Proyecto",
          titulo: nombreCortoProyecto(p.proyecto),
          sub: p.proyecto,
          ejecutar: () => abrirAnalisis(p.id),
        })),
    ];
  }, [abrirAnalisis, navegar, recientes, resumen, ruta]);

  if (ruta.modo === "inicio") {
    return (
      <>
        <VistaInicio
          versionRige={versionRige}
          versionHerramienta={versionHerramienta}
          tema={tema}
          alCambiarTema={cambiarTema}
          alAbrirAnalisis={abrirAnalisis}
          alNotificar={notificar}
        />
        <Toast texto={toastTexto} />
      </>
    );
  }

  const ultimoAnterior = resumen?.sobre?.anteriores[0];
  const esHistorico =
    resumen !== null && ultimoAnterior !== undefined && ultimoAnterior.id !== resumen.id;

  const consultaPermiso: ConsultaPermisoEstado = {
    agente: agenteActivo,
    forma: ruta.forma,
    nombre: ruta.sujeto,
    objetivo: ruta.objetivo,
    lanzadoPor: ruta.lanzadoPor,
  };

  return (
    <>
      <div className="workspace">
        <Sidebar
          abierta={sidebarAbierta}
          alCerrar={() => setSidebarAbierta(false)}
          alAbrir={() => setSidebarAbierta(true)}
          versionRige={versionRige}
          vista={ruta.vista}
          analisisId={ruta.analisisId}
          proyectoActual={resumen?.agentes.proyecto ?? `Análisis #${ruta.analisisId}`}
          proyectosRecientes={recientes}
          cantidadHallazgos={
            hallazgos !== null || credenciales !== null
              ? (hallazgos?.hallazgos.length ?? 0) + (credenciales?.credenciales.length ?? 0)
              : null
          }
          tema={tema}
          alCambiarTema={cambiarTema}
          alIrInicio={() => navegar({ ...ruta, modo: "inicio", q: "" })}
          alCambiarVista={(vista) => navegar({ ...ruta, vista, q: "" })}
          alCambiarProyecto={(idNuevo) => abrirAnalisis(idNuevo)}
          alAbrirCmdK={() => setCmdkAbierto(true)}
        />

        <div className="content-wrap">
          {esHistorico && ultimoAnterior ? (
            <div className="stale-banner">
              <span>
                Viendo análisis histórico <strong>#{resumen.id}</strong> (
                {resumen.sobre ? fechaLocal(resumen.sobre.instante) : ""}) · No es el más reciente.
              </span>
              <div className="stale-banner__actions">
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => abrirAnalisis(ultimoAnterior.id)}
                >
                  Ir al último (#{ultimoAnterior.id})
                </button>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => navegar({ ...ruta, vista: "historial" })}
                >
                  Comparar
                </button>
              </div>
            </div>
          ) : null}

          {cambioDisco ? (
            <div className="watch-banner" role="status">
              <span>
                <strong className="mono">{cambioDisco.archivo}</strong> cambió en disco desde la apertura de esta vista.
              </span>
              <div className="watch-banner__actions">
                <button
                  type="button"
                  className="btn btn--secondary btn--xs"
                  onClick={() => void reanalizarDesdeWatch()}
                  disabled={reanalizandoWatch}
                >
                  {reanalizandoWatch ? "Analizando..." : "Volver a analizar"}
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--xs"
                  onClick={() => setCambioDisco(null)}
                >
                  Ignorar
                </button>
              </div>
            </div>
          ) : null}

          <main className="page">
            {cargandoResumen ? (
              <div className="loading-box">Cargando análisis #{ruta.analisisId}...</div>
            ) : errorResumen ? (
              <section className="section">
                <ErrorBanner error={errorResumen} />
                <div>
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => navegar({ ...ruta, modo: "inicio" })}
                  >
                    Volver a Inicio
                  </button>
                </div>
              </section>
            ) : resumen ? (
              <>
                {ruta.vista === "resumen" ? (
                  <VistaResumen
                    resumen={resumen}
                    entradas={entradas}
                    hallazgos={hallazgos}
                    credenciales={credenciales}
                    errorEntradas={errorEntradas}
                    errorHallazgos={errorHallazgos}
                    alAbrirAgente={(ag) => navegar({ ...ruta, vista: "agentes", agente: ag, q: "" })}
                    alIrVista={(v) => navegar({ ...ruta, vista: v, q: "" })}
                    alAbrirAnalisis={abrirAnalisis}
                    alNotificar={notificar}
                  />
                ) : null}

                {ruta.vista === "agentes" ? (
                  <VistaAgentes
                    analisisId={resumen.id}
                    agentes={resumen.agentes}
                    agenteSeleccionado={agenteActivo}
                    alCambiarAgente={(ag) => navegar({ ...ruta, agente: ag })}
                    busquedaInicial={ruta.q}
                    alCambiarBusqueda={(q) => navegar({ ...ruta, q }, true)}
                    alIrPermisos={(ag) => navegar({ ...ruta, vista: "permisos", agente: ag, q: "" })}
                    alNotificar={notificar}
                  />
                ) : null}

                {ruta.vista === "permisos" ? (
                  <VistaPermisos
                    analisisId={resumen.id}
                    agentes={resumen.agentes}
                    consulta={consultaPermiso}
                    alCambiarConsulta={(c) =>
                      navegar(
                        {
                          ...ruta,
                          agente: c.agente,
                          forma: c.forma,
                          sujeto: c.nombre,
                          objetivo: c.objetivo,
                          lanzadoPor: c.lanzadoPor,
                        },
                        true,
                      )
                    }
                    alNotificar={notificar}
                  />
                ) : null}

                {ruta.vista === "reglas" ? (
                  <VistaReglas
                    analisisId={resumen.id}
                    agentes={resumen.agentes}
                    agenteSeleccionado={agenteActivo}
                    alCambiarAgente={(ag) => navegar({ ...ruta, agente: ag })}
                    alSimularCelda={(ag, suj) =>
                      navegar({
                        ...ruta,
                        vista: "permisos",
                        agente: ag,
                        forma: "sujeto",
                        sujeto: suj,
                        objetivo: "",
                        q: "",
                      })
                    }
                    alNotificar={notificar}
                  />
                ) : null}

                {ruta.vista === "historial" ? (
                  <VistaHistorial
                    analisisId={resumen.id}
                    proyecto={resumen.agentes.proyecto}
                    alAbrirAnalisis={abrirAnalisis}
                    alNotificar={notificar}
                  />
                ) : null}

                {ruta.vista === "hallazgos" ? (
                  <VistaHallazgos
                    proyecto={resumen.agentes.proyecto}
                    hallazgos={hallazgos}
                    credenciales={credenciales}
                    error={errorHallazgos}
                    errorCredenciales={errorCredenciales}
                    cargando={cargandoHallazgos}
                    alNotificar={notificar}
                  />
                ) : null}

                {ruta.vista === "entradas" ? (
                  <VistaEntradas
                    proyecto={resumen.agentes.proyecto}
                    entradas={entradas}
                    error={errorEntradas}
                    cargando={cargandoEntradas}
                    alNotificar={notificar}
                  />
                ) : null}
              </>
            ) : null}
          </main>
        </div>
      </div>

      <PaletaComandos
        abierta={cmdkAbierto}
        elementos={cmdkItems}
        alCerrar={() => setCmdkAbierto(false)}
      />
      <Toast texto={toastTexto} />
    </>
  );
}
