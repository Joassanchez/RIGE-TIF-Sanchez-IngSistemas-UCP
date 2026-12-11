import { useEffect, useState } from "react";
import { obtenerReglas, type ErrorApi } from "../api/cliente";
import { Badge, BadgeEfecto } from "../componentes/Badge";
import { ErrorBanner } from "../componentes/ErrorBanner";
import type { RespuestaAgentes, RespuestaReglas } from "@rige/contratos/salidas";
import { usarFocoSlash } from "../utilidades/atajoBusqueda";
import {
  descargarJson,
  etiquetaVia,
  textoCortoUbicacion,
  vscodeHref,
} from "../utilidades/formato";

type FiltroReglas = "todas" | "declaradas";

export function VistaReglas({
  analisisId,
  agentes,
  agenteSeleccionado,
  alCambiarAgente,
  alSimularCelda,
  alNotificar,
}: {
  readonly analisisId: number;
  readonly agentes: RespuestaAgentes;
  readonly agenteSeleccionado: string;
  readonly alCambiarAgente: (agente: string) => void;
  readonly alSimularCelda: (agente: string, sujeto: string) => void;
  readonly alNotificar: (texto: string) => void;
}) {
  const [datos, setDatos] = useState<RespuestaReglas | null>(null);
  const [error, setError] = useState<ErrorApi | null>(null);
  const [cargando, setCargando] = useState(true);
  const [filtro, setFiltro] = useState<FiltroReglas>("todas");
  const [busqueda, setBusqueda] = useState("");
  const { inputRef, manejarCambio } = usarFocoSlash(setBusqueda);

  useEffect(() => {
    if (!agenteSeleccionado) return undefined;
    const controller = new AbortController();
    setCargando(true);
    setError(null);
    obtenerReglas(analisisId, agenteSeleccionado, undefined, controller.signal)
      .then((res) => {
        if (controller.signal.aborted) return;
        if (!res.ok) {
          setError(res.error);
          setDatos(null);
        } else {
          setDatos(res.valor);
        }
        setCargando(false);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setCargando(false);
      });
    return () => controller.abort();
  }, [analisisId, agenteSeleccionado]);

  const q = busqueda.trim().toLowerCase();
  const cadenaFiltrada = (datos?.cadena ?? []).filter((r) => {
    if (filtro === "declaradas" && r.origen.tipo !== "declarado") return false;
    if (q) {
      const origenTexto = r.declaracion?.localizacion ?? (r.origen.tipo === "nativo" ? r.origen.regla : "");
      if (!`${r.sujeto} ${r.patron} ${origenTexto}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  return (
    <>
      <header className="page-header">
        <div>
          <h1>Reglas y matriz de permisos</h1>
          <div className="page-header__meta">
            <span>
              Prevalencia general por agente y cadena ordenada completa (#{analisisId} · {agenteSeleccionado})
            </span>
          </div>
        </div>
        <div className="page-header__actions">
          <div className="header-select-wrap">
            <select
              className="select"
              id="select-agente-reglas"
              aria-label="Agente de la cadena"
              value={agenteSeleccionado}
              onChange={(ev) => alCambiarAgente(ev.target.value)}
            >
              {agentes.agentes.map((a) => (
                <option key={a.nombre} value={a.nombre}>
                  {a.nombre}
                </option>
              ))}
            </select>
          </div>
          {datos ? (
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => {
                descargarJson(`rige-reglas-${analisisId}-${agenteSeleccionado}.json`, datos);
                alNotificar("JSON descargado");
              }}
            >
              Descargar JSON
            </button>
          ) : null}
        </div>
      </header>

      {cargando ? (
        <div className="loading-box">Cargando reglas y matriz de permisos...</div>
      ) : error ? (
        <ErrorBanner error={error} />
      ) : datos ? (
        <>
          <section className="section">
            <div className="section__head">
              <h2 className="section__title">Matriz general por sujeto</h2>
              <span className="section__sub">Hacé clic en cualquier celda para abrir el Simulador precargado</span>
            </div>
            <p className="section__hint">
              Parcial indica que el efecto depende del objetivo concreto; hacé clic en cualquier celda para simularlo.
            </p>
            <div className="table-box">
              <table>
                <thead>
                  <tr>
                    <th>Agente</th>
                    {datos.matriz.sujetos.map((s) => (
                      <th key={s} className="mono">
                        {s}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {datos.matriz.filas.map((fila) => (
                    <tr key={fila.agente}>
                      <td>
                        <div className="cell-badges">
                          <strong>{fila.agente}</strong>
                          {fila.oculto ? <Badge variante="partial">oculto</Badge> : null}
                        </div>
                      </td>
                      {fila.error ? (
                        <td colSpan={datos.matriz.sujetos.length} className="cell-muted">
                          <Badge variante="danger">{fila.error.codigo}</Badge> {fila.error.mensaje}
                        </td>
                      ) : (
                        datos.matriz.sujetos.map((sujeto) => {
                          const celda = fila.celdas.find((c) => c.sujeto === sujeto);
                          const estado = celda ? (celda.efecto ?? "parcial") : "parcial";
                          return (
                            <td
                              key={sujeto}
                              className="row-clickable"
                              role="button"
                              tabIndex={0}
                              aria-label={`Simular ${fila.agente} ${sujeto}`}
                              onClick={() => alSimularCelda(fila.agente, sujeto)}
                              onKeyDown={(ev) => {
                                if (ev.key === "Enter" || ev.key === " ") {
                                  ev.preventDefault();
                                  alSimularCelda(fila.agente, sujeto);
                                }
                              }}
                            >
                              <BadgeEfecto efecto={estado} />
                            </td>
                          );
                        })
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="section">
            <div className="section__head">
              <h2 className="section__title">Cadena completa de {datos.agente} ({cadenaFiltrada.length})</h2>
            </div>
            <div className="toolbar">
              <div className="search-input-wrap">
                <input
                  ref={inputRef}
                  className="input"
                  id="input-buscar-reglas"
                  type="search"
                  placeholder="Filtrar por sujeto, patrón u origen..."
                  value={busqueda}
                  onChange={manejarCambio}
                  aria-label="Filtrar reglas"
                />
                <span className="kbd">/</span>
              </div>
              <div className="segmented" role="group" aria-label="Filtrar origen de reglas">
                {(
                  [
                    ["todas", "Todas"],
                    ["declaradas", "Solo declaradas"],
                  ] as const
                ).map(([id, etiqueta]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={filtro === id}
                    onClick={() => setFiltro(id)}
                  >
                    {etiqueta}
                  </button>
                ))}
              </div>
            </div>

            <div className="table-box">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Sujeto</th>
                    <th>Patrón</th>
                    <th>Efecto</th>
                    <th>Procedencia</th>
                  </tr>
                </thead>
                <tbody>
                  {cadenaFiltrada.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="cell-center">
                        No hay reglas que coincidan con el filtro.
                      </td>
                    </tr>
                  ) : (
                    cadenaFiltrada.map((r) => {
                      const esDeclarado = r.origen.tipo === "declarado";
                      const ref = r.declaracion?.referencia ?? null;
                      const loc = r.declaracion?.localizacion;
                      const href = vscodeHref(ref, loc);
                      const viaEtiqueta = etiquetaVia(r.declaracion?.via ?? null, r.origen.tipo);
                      const etiquetaOrigen = loc
                        ? textoCortoUbicacion(ref, datos.proyecto, loc)
                        : r.origen.tipo === "nativo"
                          ? `OpenCode · ${r.origen.regla}`
                          : viaEtiqueta;
                      return (
                        <tr key={r.indice} className={esDeclarado ? "row-declared" : undefined}>
                          <td className="cell-mono">#{r.indice + 1}</td>
                          <td className="cell-mono">{r.sujeto}</td>
                          <td className="cell-mono">{r.patron}</td>
                          <td>
                            <BadgeEfecto efecto={r.efecto} />
                          </td>
                          <td>
                            {esDeclarado ? (
                              <div className="cell-badges">
                                <Badge variante="accent">{viaEtiqueta}</Badge>
                                {href ? (
                                  <a href={href} className="cell-mono" title={ref ?? undefined}>
                                    {etiquetaOrigen}
                                  </a>
                                ) : (
                                  <span className="cell-mono">{etiquetaOrigen}</span>
                                )}
                              </div>
                            ) : href ? (
                              <a href={href} className="cell-mono" title={ref ?? undefined}>
                                {etiquetaOrigen}
                              </a>
                            ) : (
                              <span className="cell-muted">{etiquetaOrigen}</span>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {datos.declaraciones.length > 0 ? (
            <details className="clean-details">
              <summary>Límites y alcance de este análisis ({datos.declaraciones.length})</summary>
              <ul className="list-plain">
                {datos.declaraciones.map((cod) => (
                  <li key={cod}>{datos.reglas[cod] ?? cod}</li>
                ))}
              </ul>
            </details>
          ) : null}
        </>
      ) : null}
    </>
  );
}
