import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ErrorBanner } from "./componentes/ErrorBanner";
import { PaletaComandos, type ElementoComando } from "./componentes/PaletaComandos";
import { Sidebar } from "./componentes/Sidebar";
import { Toast } from "./componentes/Toast";
import { useRutaApp } from "./hooks/rutas";
import { useObservadorDisco } from "./hooks/useObservadorDisco";
import { useWorkspace } from "./hooks/useWorkspace";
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

export function App({
  versionRige,
  versionHerramienta,
}: {
  readonly versionRige: string;
  readonly versionHerramienta: string;
}) {
  const [tema, cambiarTema] = usarTema();
  const [sidebarAbierta, setSidebarAbierta] = useState(false);
  const [cmdkAbierto, setCmdkAbierto] = useState(false);
  const [toastTexto, setToastTexto] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cerrarSidebar = useCallback(() => setSidebarAbierta(false), []);
  const { ruta, navegar } = useRutaApp(cerrarSidebar);

  const notificar = useCallback((texto: string) => {
    setToastTexto(texto);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastTexto(""), 2400);
  }, []);

  const {
    recientes,
    resumen,
    errorResumen,
    cargandoResumen,
    entradas,
    errorEntradas,
    cargandoEntradas,
    hallazgos,
    errorHallazgos,
    cargandoHallazgos,
    credenciales,
    errorCredenciales,
    proyectoUrl,
    recargarWorkspace,
  } = useWorkspace(ruta.modo, ruta.analisisId);

  const limpiarRef = useRef<() => void>(() => {});
  const abrirAnalisis = useCallback(
    (id: number, mensaje?: string) => {
      limpiarRef.current();
      if (ruta.modo === "workspace" && id === ruta.analisisId) {
        recargarWorkspace();
      }
      const { agente: _omitido, ...rutaSinAgente } = ruta;
      navegar({
        ...rutaSinAgente,
        modo: "workspace",
        analisisId: id,
        vista: "resumen",
        q: "",
        lanzadoPor: "",
      });
      if (mensaje) notificar(mensaje);
    },
    [navegar, notificar, recargarWorkspace, ruta],
  );

  const {
    cambioDisco,
    reanalizandoWatch,
    limpiarCambioDisco,
    reanalizarDesdeWatch,
  } = useObservadorDisco({
    modo: ruta.modo,
    proyectoUrl,
    resumenId: resumen?.id,
    onAbrirAnalisis: abrirAnalisis,
    onNotificar: notificar,
  });

  useEffect(() => {
    limpiarRef.current = limpiarCambioDisco;
  }, [limpiarCambioDisco]);

  useEffect(() => {
    const manejarTecla = (ev: KeyboardEvent) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
        ev.preventDefault();
        setCmdkAbierto((ab) => !ab);
      } else if (ev.key === "Escape") {
        if (cmdkAbierto) {
          ev.preventDefault();
          setCmdkAbierto(false);
        } else if (sidebarAbierta) {
          ev.preventDefault();
          setSidebarAbierta(false);
        }
      }
    };
    window.addEventListener("keydown", manejarTecla, { capture: true });
    return () => window.removeEventListener("keydown", manejarTecla, { capture: true });
  }, [cmdkAbierto, sidebarAbierta]);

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
          alCerrar={cerrarSidebar}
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
                  onClick={limpiarCambioDisco}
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
                    analisisId={resumen.id}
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
                    analisisId={resumen.id}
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
