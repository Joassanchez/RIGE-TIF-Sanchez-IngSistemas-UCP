import { useEffect, useRef, useState, type FormEvent } from "react";
import { analizarProyecto, obtenerEstado, obtenerRecientes, type ErrorApi, type EstadoApi } from "../api/cliente";
import { Badge } from "../componentes/Badge";
import { ErrorBanner } from "../componentes/ErrorBanner";
import { SelectorTema } from "../componentes/SelectorTema";
import type { RespuestaProyectosRecientes } from "@rige/contratos/salidas";
import type { Tema } from "../tema/tema";
import { fechaLocal, nombreCortoProyecto } from "../utilidades/formato";

export function VistaInicio({
  versionRige,
  versionHerramienta,
  tema,
  alCambiarTema,
  alAbrirAnalisis,
  alNotificar,
}: {
  readonly versionRige: string;
  readonly versionHerramienta: string;
  readonly tema: Tema;
  readonly alCambiarTema: (nuevo: Tema) => void;
  readonly alAbrirAnalisis: (id: number, mensaje?: string) => void;
  readonly alNotificar: (texto: string) => void;
}) {
  const [carpeta, setCarpeta] = useState("");
  const [estado, setEstado] = useState<EstadoApi | null>(null);
  const [recientes, setRecientes] = useState<RespuestaProyectosRecientes["proyectos"]>([]);
  const [errorCarga, setErrorCarga] = useState<ErrorApi | null>(null);
  const [errorEnvio, setErrorEnvio] = useState<ErrorApi | null>(null);
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const cargaAbortRef = useRef<AbortController | null>(null);
  const analisisAbortRef = useRef<AbortController | null>(null);

  const cargar = (notificarExito = false) => {
    cargaAbortRef.current?.abort();
    const controller = new AbortController();
    cargaAbortRef.current = controller;
    setCargando(true);
    setErrorCarga(null);
    Promise.all([obtenerEstado(controller.signal), obtenerRecientes(controller.signal)])
      .then(([resEstado, resRecientes]) => {
        if (controller.signal.aborted) return;
        if (!resEstado.ok) {
          setErrorCarga(resEstado.error);
          setCargando(false);
          return;
        }
        setEstado(resEstado.valor);
        if (!resRecientes.ok) {
          setErrorCarga(resRecientes.error);
        } else {
          setRecientes(resRecientes.valor.proyectos);
          setCarpeta((prev) => prev || resRecientes.valor.proyectos[0]?.proyecto || "");
          if (notificarExito) alNotificar("Estado actualizado");
        }
        setCargando(false);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        if (!controller.signal.aborted) setCargando(false);
      });
  };

  useEffect(() => {
    cargar();
    return () => {
      cargaAbortRef.current?.abort();
      analisisAbortRef.current?.abort();
    };
  }, []);

  const ejecutarAnalisis = async (proyectoRuta: string) => {
    const limpia = proyectoRuta.trim();
    if (!limpia) {
      setErrorEnvio({ codigo: "solicitud-invalida", mensaje: "Ingresá la ruta de una carpeta de proyecto." });
      return;
    }
    analisisAbortRef.current?.abort();
    const controller = new AbortController();
    analisisAbortRef.current = controller;
    setEnviando(true);
    setErrorEnvio(null);
    try {
      const res = await analizarProyecto(limpia, undefined, controller.signal);
      if (controller.signal.aborted) return;
      setEnviando(false);
      if (!res.ok) {
        setErrorEnvio(res.error);
        return;
      }
      alAbrirAnalisis(res.valor.id, `Análisis #${res.valor.id} listo`);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      if (!controller.signal.aborted) setEnviando(false);
    }
  };

  const manejarSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    void ejecutarAnalisis(carpeta);
  };

  const versionVisible = estado?.versionHerramienta ?? versionHerramienta;

  return (
    <div className="entry-shell">
      <header className="entry-topbar">
        <a
          href="/"
          className="brand"
          onClick={(ev) => {
            ev.preventDefault();
            cargar(true);
          }}
        >
          <span className="brand-mark">R</span>
          <span>
            RIGE <Badge>v{estado?.versionRige ?? versionRige}</Badge>
          </span>
        </a>
        <div className="theme-switch-wrap">
          <SelectorTema tema={tema} alCambiar={alCambiarTema} />
        </div>
      </header>

      <main className="entry-main">
        <div className="entry-header">
          <h1>Inspeccioná qué configuración rige en tu proyecto</h1>
          <p>
            Plataforma local de solo lectura para resolver valores efectivos, permisos y hallazgos en OpenCode{" "}
            {versionVisible}.
          </p>
        </div>

        <section className="analyze-box" aria-label="Analizar proyecto">
          <form className="analyze-form" id="form-analizar-inicio" onSubmit={manejarSubmit}>
            <input
              className="input"
              id="input-carpeta"
              type="text"
              placeholder="C:\proyectos\mi-app o /ruta/al/proyecto"
              value={carpeta}
              onChange={(ev) => setCarpeta(ev.target.value)}
              aria-label="Carpeta del proyecto"
              disabled={enviando}
            />
            <button type="submit" className="btn btn--primary" disabled={enviando}>
              {enviando ? "Analizando..." : "Analizar proyecto"}
            </button>
          </form>
          <p className="analyze-hint">
            Solo lectura sobre archivos de configuración. No ejecuta Git ni OpenCode ni envía datos por red.
          </p>
        </section>

        {errorEnvio ? (
          <section className="section">
            <ErrorBanner error={errorEnvio} />
          </section>
        ) : null}

        {errorCarga ? (
          <section className="section">
            <ErrorBanner error={errorCarga} alReintentar={() => cargar()} />
          </section>
        ) : null}

        <section aria-label="Proyectos recientes">
          <h2 className="section-label">Proyectos recientes</h2>
          {cargando ? (
            <div className="loading-box">Cargando proyectos del almacén local...</div>
          ) : recientes.length === 0 ? (
            <div className="loading-box">
              Todavía no hay análisis guardados en el almacén. Ingresá la ruta de un proyecto arriba para crear el primero.
            </div>
          ) : (
            <div className="recent-list">
              {recientes.map((p) => (
                <div key={`${p.id}-${p.proyecto}`} className="recent-row">
                  <div className="recent-row__main" onClick={() => alAbrirAnalisis(p.id)}>
                    <div className="recent-row__top">
                      <span className="recent-row__name">{nombreCortoProyecto(p.proyecto)}</span>
                      <Badge variante="accent">#{p.id}</Badge>
                    </div>
                    <div className="recent-row__path" title={p.proyecto}>
                      {p.proyecto}
                    </div>
                  </div>
                  <div className="recent-row__actions">
                    <span className="recent-row__meta">
                      {fechaLocal(p.instante)} · {p.cantidad} análisis
                    </span>
                    <button
                      type="button"
                      className="btn btn--ghost"
                      disabled={enviando}
                      onClick={() => void ejecutarAnalisis(p.proyecto)}
                    >
                      Analizar de nuevo
                    </button>
                    <button
                      type="button"
                      className="btn btn--secondary"
                      onClick={() => alAbrirAnalisis(p.id)}
                    >
                      Abrir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
