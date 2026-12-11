import { useEffect, useRef, useState } from "react";
import { analizarProyecto, type ErrorApi, type RespuestaCredenciales, type ResumenResolucionApi } from "../api/cliente";
import { Badge } from "../componentes/Badge";
import { ErrorBanner } from "../componentes/ErrorBanner";
import type { VistaWorkspace } from "../componentes/Sidebar";
import type { RespuestaEntradas, RespuestaHallazgos } from "@rige/contratos/salidas";
import { descargarJson, etiquetaEstadoVia, etiquetaModo, etiquetaVia, fechaLocal, nombreCortoProyecto } from "../utilidades/formato";

export function VistaResumen({
  resumen,
  entradas,
  hallazgos,
  credenciales,
  errorEntradas,
  errorHallazgos,
  alAbrirAgente,
  alIrVista,
  alAbrirAnalisis,
  alNotificar,
}: {
  readonly resumen: ResumenResolucionApi;
  readonly entradas: RespuestaEntradas | null;
  readonly hallazgos: RespuestaHallazgos | null;
  readonly credenciales: RespuestaCredenciales | null;
  readonly errorEntradas: ErrorApi | null;
  readonly errorHallazgos: ErrorApi | null;
  readonly alAbrirAgente: (agente: string) => void;
  readonly alIrVista: (vista: VistaWorkspace) => void;
  readonly alAbrirAnalisis: (id: number, mensaje?: string) => void;
  readonly alNotificar: (texto: string) => void;
}) {
  const [reanalizando, setReanalizando] = useState(false);
  const [errorReanalisis, setErrorReanalisis] = useState<ErrorApi | null>(null);
  const reanalisisAbortRef = useRef<AbortController | null>(null);

  const { agentes, sobre, id, versionHerramienta } = resumen;

  useEffect(() => {
    return () => {
      reanalisisAbortRef.current?.abort();
      reanalisisAbortRef.current = null;
    };
  }, [id, agentes.proyecto]);
  const nombreProyecto = nombreCortoProyecto(agentes.proyecto);
  const declarados = agentes.agentes.filter((a) => a.origen === "declarado").length;
  const totalHallazgos = hallazgos ? hallazgos.hallazgos.length : null;
  const totalCredenciales = credenciales ? credenciales.credenciales.length : 0;
  const entradasVisibles = entradas?.entradas ?? agentes.entradas;
  const entradasObservadas = entradasVisibles.filter((e) => e.condicion === "observada");
  const ilegibles = entradasObservadas.filter((e) => e.legibilidad === "ilegible").length;
  const capasPresentes = (entradas?.vias ?? [])
    .map((via, idx) => ({ via, orden: idx + 1 }))
    .filter(({ via }) => via.estado === "presente");
  const viasNoObservadas = (entradas?.vias ?? []).filter((v) => v.estado === "no_observada").length;
  const analisisGuardados = sobre?.anteriores.length ?? null;
  const activosOrdenados = [...agentes.agentes.filter((a) => !a.oculto), ...agentes.agentes.filter((a) => a.oculto)];

  const manejarReanalizar = async () => {
    reanalisisAbortRef.current?.abort();
    const controller = new AbortController();
    reanalisisAbortRef.current = controller;
    setReanalizando(true);
    setErrorReanalisis(null);
    try {
      const res = await analizarProyecto(agentes.proyecto, undefined, controller.signal);
      if (controller.signal.aborted) return;
      setReanalizando(false);
      if (!res.ok) {
        setErrorReanalisis(res.error);
        return;
      }
      alAbrirAnalisis(res.valor.id, res.valor.id === id ? "Sin cambios en disco (foto vigente reutilizada)" : `Nuevo análisis #${res.valor.id}`);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      if (!controller.signal.aborted) setReanalizando(false);
    }
  };

  return (
    <>
      <header className="page-header">
        <div>
          <h1>{nombreProyecto}</h1>
          <div className="page-header__meta">
            <span className="mono" title={agentes.proyecto}>
              {agentes.proyecto}
            </span>
            <span>·</span>
            <span>
              Análisis #{id} {sobre ? `(${fechaLocal(sobre.instante)})` : ""}
            </span>
            <span>·</span>
            <span>OpenCode {versionHerramienta}</span>
          </div>
        </div>
        <div className="page-header__actions">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => {
              descargarJson(`rige-resumen-${id}.json`, resumen);
              alNotificar("JSON descargado");
            }}
          >
            Descargar JSON
          </button>
          <button type="button" className="btn btn--secondary" onClick={() => void manejarReanalizar()} disabled={reanalizando}>
            {reanalizando ? "Analizando..." : "Analizar de nuevo"}
          </button>
        </div>
      </header>

      {errorReanalisis ? <ErrorBanner error={errorReanalisis} /> : null}

      {errorHallazgos ? (
        <ErrorBanner error={errorHallazgos} />
      ) : totalHallazgos !== null && totalHallazgos > 0 ? (
        <div className="alert alert--warn">
          <span>
            <strong>
              {totalHallazgos} {totalHallazgos === 1 ? "hallazgo detectado" : "hallazgos detectados"}
            </strong>{" "}
            en disco que conviene revisar antes de ejecutar cambios.
          </span>
          <button type="button" className="btn btn--secondary" onClick={() => alIrVista("hallazgos")}>
            Revisar hallazgos
          </button>
        </div>
      ) : totalHallazgos === 0 && totalCredenciales === 0 ? (
        <div className="alert alert--ok">
          <span>
            <strong>Sin hallazgos activos en disco.</strong> Las reglas y referencias evaluadas son consistentes.
          </span>
        </div>
      ) : null}

      {totalCredenciales > 0 ? (
        <div className="alert alert--warn">
          <span>
            <strong>
              {totalCredenciales}{" "}
              {totalCredenciales === 1 ? "posible credencial literal detectada" : "posibles credenciales literales detectadas"}
            </strong>{" "}
            en archivos de configuración locales (detección heurística).
          </span>
          <button type="button" className="btn btn--secondary" onClick={() => alIrVista("hallazgos")}>
            Revisar en Hallazgos →
          </button>
        </div>
      ) : null}

      {agentes.incompleta ? (
        <div className="alert alert--warn">
          <span>
            <strong>Foto parcial:</strong> algunas entradas no pudieron resolverse por completo en este análisis.
          </span>
        </div>
      ) : null}

      <section className="section">
        <dl className="metrics">
          <div className="metric">
            <dt className="metric__label">Agentes activos</dt>
            <dd className="metric__value">{agentes.agentes.length}</dd>
            <dd className="metric__hint">{declarados} declarado(s)</dd>
          </div>
          <div className="metric">
            <dt className="metric__label">Análisis guardados</dt>
            <dd className="metric__value">{analisisGuardados ?? "—"}</dd>
            <dd className="metric__hint">retención máxima 20</dd>
          </div>
          <div className="metric">
            <dt className="metric__label">Entradas leídas</dt>
            <dd className="metric__value">{entradasObservadas.length}</dd>
            <dd className="metric__hint">{ilegibles} ilegibles</dd>
          </div>
          <div className="metric">
            <dt className="metric__label">Hallazgos en vivo</dt>
            <dd className="metric__value">{totalHallazgos ?? "—"}</dd>
            <dd className="metric__hint">
              {totalHallazgos === null ? "sin dato" : totalHallazgos > 0 ? "requieren atención" : "estado limpio"}
            </dd>
          </div>
        </dl>
      </section>

      <section className="section">
        <div className="section__head">
          <h2 className="section__title">Agentes de esta foto</h2>
          <span className="section__sub">Hacé clic en un agente para inspeccionar valores y procedencia</span>
        </div>
        <div className="table-box">
          <table>
            <thead>
              <tr>
                <th>Agente</th>
                <th>Modo</th>
                <th>Origen</th>
                <th>Visibilidad</th>
              </tr>
            </thead>
            <tbody>
              {activosOrdenados.length === 0 ? (
                <tr>
                  <td colSpan={4} className="cell-center">
                    Sin agentes activos en esta foto.
                  </td>
                </tr>
              ) : (
                activosOrdenados.map((a) => (
                  <tr
                    key={a.nombre}
                    className="row-clickable"
                    tabIndex={0}
                    onClick={() => alAbrirAgente(a.nombre)}
                    onKeyDown={(ev) => {
                      if (ev.key === "Enter" || ev.key === " ") {
                        ev.preventDefault();
                        alAbrirAgente(a.nombre);
                      }
                    }}
                  >
                    <td>
                      <div className="cell-badges">
                        <strong>{a.nombre}</strong>
                        {a.oculto ? <Badge variante="partial">oculto</Badge> : null}
                      </div>
                    </td>
                    <td className="cell-muted">{etiquetaModo(a.modo)}</td>
                    <td>
                      <Badge variante={a.origen === "declarado" ? "accent" : "neutral"}>
                        {a.origen === "declarado" ? "Declarado" : "Nativo"}
                      </Badge>
                    </td>
                    <td className="cell-muted">{a.oculto ? "Solo subagente" : "Visible"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {agentes.eliminados.length > 0 ? (
          <div className="alert">
            <span>
              <strong>Agentes deshabilitados:</strong>{" "}
              {agentes.eliminados.map((e) => e.nombre).join(", ")}
            </span>
          </div>
        ) : null}
      </section>

      <section className="section">
        <div className="section__head">
          <h2 className="section__title">Capas observadas por precedencia</h2>
          <span className="section__sub">Las capas inferiores prevalecen cuando declaran la misma clave</span>
        </div>
        {errorEntradas ? (
          <ErrorBanner error={errorEntradas} />
        ) : entradas?.vias ? (
          <>
            <div className="layers-list">
              {capasPresentes.length === 0 ? (
                <div className="layer-row">
                  <span className="cell-muted">Sin capas declaradas presentes en disco (rigen solo valores nativos).</span>
                </div>
              ) : (
                capasPresentes.map(({ via, orden }) => (
                  <div key={via.via} className="layer-row">
                    <div className="layer-row__left">
                      <span className="layer-num">{orden}</span>
                      <div>
                        <div className="layer-row__title">
                          {etiquetaVia(via.via, "declarado")}{" "}
                          <span className="cell-mono cell-muted">· {via.via}</span>
                        </div>
                        <div className="layer-row__detail">
                          {via.cantidad} {via.cantidad === 1 ? "entrada" : "entradas"} · {via.revisados.length} rutas revisadas
                        </div>
                      </div>
                    </div>
                    <Badge variante="accent">{etiquetaEstadoVia(via.estado)}</Badge>
                  </div>
                ))
              )}
            </div>
            <div className="section__head">
              <span className="section__sub">
                {viasNoObservadas > 0
                  ? `${viasNoObservadas} ${viasNoObservadas === 1 ? "vía no observada" : "vías no observadas"} por alcance local (sin red ni preferencias macOS).`
                  : "Todas las vías declaradas fueron revisadas."}
              </span>
              <button type="button" className="btn btn--ghost" onClick={() => alIrVista("entradas")}>
                Ver mapa completo ({entradas.vias.length} vías) →
              </button>
            </div>
          </>
        ) : (
          <div className="layers-list">
            {entradasObservadas.length === 0 ? (
              <div className="layer-row">
                <span className="cell-muted">Sin entradas declaradas en esta foto (solo valores nativos).</span>
              </div>
            ) : (
              entradasObservadas.map((e) => (
                <div key={`${e.orden}-${e.referencia}`} className="layer-row">
                  <div className="layer-row__left">
                    <span className="layer-num">{e.orden + 1}</span>
                    <div>
                      <div className="layer-row__title">
                        {etiquetaVia(e.via, "declarado")} <span className="cell-mono cell-muted">· {e.via}</span>
                      </div>
                      <div className="layer-row__detail mono">{e.referencia}</div>
                    </div>
                  </div>
                  <Badge variante="accent">{e.condicion}</Badge>
                </div>
              ))
            )}
          </div>
        )}
      </section>
    </>
  );
}
