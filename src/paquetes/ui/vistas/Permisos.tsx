import { useEffect, useState } from "react";
import { consultarPermisoApi, type ErrorApi } from "../api/cliente";
import { BadgeEfecto } from "../componentes/Badge";
import { ErrorBanner } from "../componentes/ErrorBanner";
import type { RespuestaAgentes, RespuestaPermiso } from "@rige/contratos/salidas";
import {
  comandoCliPermiso,
  copiarAlPortapapeles,
  descargarJson,
  etiquetaVia,
  generarMarkdownPermiso,
  textoCortoUbicacion,
  vscodeHref,
} from "../utilidades/formato";

export interface ConsultaPermisoEstado {
  readonly agente: string;
  readonly forma: "sujeto" | "herramienta";
  readonly nombre: string;
  readonly objetivo: string;
  readonly lanzadoPor: string;
}

const sujetosEstandar: readonly string[] = [
  "*",
  "read",
  "edit",
  "bash",
  "glob",
  "grep",
  "list",
  "task",
  "webfetch",
  "websearch",
  "todowrite",
  "todoread",
  "external_directory",
  "doom_loop",
  "lsp",
  "skill",
];

const presets: readonly { readonly etiqueta: string; readonly datos: Omit<ConsultaPermisoEstado, "lanzadoPor"> }[] = [
  { etiqueta: "read .env", datos: { agente: "build", forma: "sujeto", nombre: "read", objetivo: ".env" } },
  { etiqueta: "bash git status", datos: { agente: "build", forma: "sujeto", nombre: "bash", objetivo: "git status" } },
  { etiqueta: "plan · edit", datos: { agente: "plan", forma: "sujeto", nombre: "edit", objetivo: "src/app.ts" } },
  { etiqueta: "bash ls | cat", datos: { agente: "build", forma: "herramienta", nombre: "bash", objetivo: "ls | cat" } },
];

/**
 * Contenido del veredicto que la CLI también entrega (RF-02 CA-3, CA-5, CA-7; RF-07; RF-10):
 * explicación completa, herramienta ofrecida, declaraciones y advertencias.
 */
export function DetalleVeredicto({ resultado }: { readonly resultado: RespuestaPermiso }) {
  const texto = (codigo: string) => resultado.reglas[codigo] ?? codigo;
  return (
    <>
      {resultado.explicacion?.length ? (
        <div className="verdict-motivo">
          {resultado.explicacion.map((linea, idx) => (
            <p key={idx}>{linea}</p>
          ))}
        </div>
      ) : (
        <p className="verdict-motivo">
          {resultado.motivoSinDecision ? texto(resultado.motivoSinDecision) : "Consulta evaluada."}
        </p>
      )}
      {resultado.herramienta ? (
        <p className="cell-muted">
          Herramienta <code className="mono">{resultado.herramienta.nombre}</code>:{" "}
          {resultado.herramienta.ofrecida ? "se ofrece al agente." : "no se ofrece al agente."}
        </p>
      ) : null}
      {resultado.declaraciones.length > 0 ? (
        <div className="alert" role="note">
          <div>
            <strong>Declaraciones:</strong>
            <ul className="lista-avisos">
              {resultado.declaraciones.map((codigo) => (
                <li key={codigo}>{texto(codigo)}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
      {resultado.advertencias.length > 0 ? (
        <div className="alert alert--warn" role="note">
          <div>
            <strong>Advertencias:</strong>
            <ul className="lista-avisos">
              {resultado.advertencias.map((codigo) => (
                <li key={codigo}>{texto(codigo)}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </>
  );
}

export function VistaPermisos({
  analisisId,
  agentes,
  consulta,
  alCambiarConsulta,
  alNotificar,
}: {
  readonly analisisId: number;
  readonly agentes: RespuestaAgentes;
  readonly consulta: ConsultaPermisoEstado;
  readonly alCambiarConsulta: (nueva: ConsultaPermisoEstado) => void;
  readonly alNotificar: (texto: string) => void;
}) {
  const [resultado, setResultado] = useState<RespuestaPermiso | null>(null);
  const [error, setError] = useState<ErrorApi | null>(null);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (!consulta.agente.trim() || !consulta.nombre.trim()) {
      setResultado(null);
      setError(null);
      return undefined;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => {
      setCargando(true);
      setError(null);
      consultarPermisoApi(
        analisisId,
        {
          agente: consulta.agente,
          forma: consulta.forma,
          nombre: consulta.nombre.trim(),
          objetivo: consulta.objetivo,
          ...(consulta.lanzadoPor ? { lanzadoPor: consulta.lanzadoPor } : {}),
        },
        controller.signal,
      )
        .then((res) => {
          if (controller.signal.aborted) return;
          if (!res.ok) {
            setError(res.error);
            setResultado(null);
          } else {
            setResultado(res.valor);
          }
          setCargando(false);
        })
        .catch((err) => {
          if (err instanceof DOMException && err.name === "AbortError") return;
          setCargando(false);
        });
    }, 80);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [analisisId, consulta.agente, consulta.forma, consulta.nombre, consulta.objetivo, consulta.lanzadoPor]);

  const reglaDet =
    resultado && resultado.determinante !== null
      ? resultado.cadena.find((r) => r.indice === resultado.determinante)
      : undefined;
  const nativaAnulada = resultado?.nativaAnulada
    ? {
        nativa: resultado.cadena.find((r) => r.indice === resultado.nativaAnulada!.regla),
        declarada: resultado.cadena.find((r) => r.indice === resultado.nativaAnulada!.por),
      }
    : null;

  const sujetosDisponibles = Array.from(
    new Set([
      ...sujetosEstandar,
      ...(resultado?.cadena.map((r) => r.sujeto).filter((s) => s !== "*") ?? []),
    ]),
  ).sort((a, b) => (a === "*" ? -1 : b === "*" ? 1 : a.localeCompare(b)));

  const comandoCli = comandoCliPermiso({
    proyecto: resultado?.proyecto ?? agentes.proyecto,
    agente: consulta.agente,
    forma: consulta.forma,
    nombre: consulta.nombre.trim() || "read",
    objetivo: consulta.objetivo,
    ...(consulta.lanzadoPor ? { lanzadoPor: consulta.lanzadoPor } : {}),
  });

  const describirOrigen = (fila: RespuestaPermiso["cadena"][number] | undefined): string => {
    if (!fila) return "—";
    if (fila.declaracion?.referencia || fila.declaracion?.localizacion) {
      return textoCortoUbicacion(
        fila.declaracion?.referencia ?? null,
        resultado?.proyecto ?? agentes.proyecto,
        fila.declaracion?.localizacion,
      );
    }
    return fila.origen.tipo === "nativo"
      ? `OpenCode · ${fila.origen.regla}`
      : etiquetaVia(fila.declaracion?.via ?? null, fila.origen.tipo);
  };

  return (
    <>
      <header className="page-header">
        <div>
          <h1>Simulador de permisos</h1>
          <div className="page-header__meta">
            <span>Evaluación en vivo sobre la foto del análisis #{analisisId}</span>
          </div>
        </div>
      </header>

      <div className="split-grid">
        <form
          className="panel"
          id="form-permiso"
          onSubmit={(ev) => {
            ev.preventDefault();
          }}
        >
          <div className="field">
            <label htmlFor="perm-agente">Agente</label>
            <select
              className="select"
              id="perm-agente"
              value={consulta.agente}
              onChange={(ev) => {
                const nuevoAgente = ev.target.value;
                alCambiarConsulta({
                  ...consulta,
                  agente: nuevoAgente,
                  lanzadoPor: consulta.lanzadoPor === nuevoAgente ? "" : consulta.lanzadoPor,
                });
              }}
            >
              {agentes.agentes.map((a) => (
                <option key={a.nombre} value={a.nombre}>
                  {a.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <span id="perm-forma-label" className="field-label">Forma de consulta</span>
            <div className="segmented" role="group" aria-labelledby="perm-forma-label">
              {(
                [
                  ["sujeto", "Sujeto"],
                  ["herramienta", "Herramienta"],
                ] as const
              ).map(([forma, etiqueta]) => (
                <button
                  key={forma}
                  type="button"
                  aria-pressed={consulta.forma === forma}
                  onClick={() => alCambiarConsulta({ ...consulta, forma })}
                >
                  {etiqueta}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="perm-sujeto">{consulta.forma === "herramienta" ? "Herramienta" : "Sujeto de permiso"}</label>
            <input
              className="input mono"
              id="perm-sujeto"
              type="text"
              list={consulta.forma === "sujeto" ? "lista-sujetos-permiso" : undefined}
              value={consulta.nombre}
              onChange={(ev) => alCambiarConsulta({ ...consulta, nombre: ev.target.value })}
              placeholder="read, edit, bash, webfetch..."
            />
            {consulta.forma === "sujeto" ? (
              <datalist id="lista-sujetos-permiso">
                {sujetosDisponibles.map((s) => (
                  <option key={s} value={s} />
                ))}
              </datalist>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="perm-objetivo">Acción u objetivo</label>
            <input
              className="input mono"
              id="perm-objetivo"
              type="text"
              value={consulta.objetivo}
              onChange={(ev) => alCambiarConsulta({ ...consulta, objetivo: ev.target.value })}
              placeholder=".env, git status, src/app.ts..."
            />
          </div>

          <div className="field">
            <label htmlFor="perm-lanzador">Como subagente de (opcional)</label>
            <select
              className="select"
              id="perm-lanzador"
              value={consulta.lanzadoPor}
              onChange={(ev) => alCambiarConsulta({ ...consulta, lanzadoPor: ev.target.value })}
            >
              <option value="">Ejecución directa (sin lanzador)</option>
              {agentes.agentes
                .filter((a) => a.nombre !== consulta.agente)
                .map((a) => (
                  <option key={a.nombre} value={a.nombre}>
                    {a.nombre}
                  </option>
                ))}
            </select>
          </div>

          <div>
            <div className="section__sub">Pruebas rápidas</div>
            <div className="chips-row">
              {presets.map((preset) => (
                <button
                  key={preset.etiqueta}
                  type="button"
                  className="chip-btn"
                  onClick={() => alCambiarConsulta({
                    ...preset.datos,
                    lanzadoPor: consulta.lanzadoPor === preset.datos.agente ? "" : consulta.lanzadoPor,
                  })}
                >
                  {preset.etiqueta}
                </button>
              ))}
            </div>
          </div>
        </form>

        <div className="panel">
          {cargando && !resultado ? (
            <div className="cell-muted">Evaluando permiso contra la foto #{analisisId}...</div>
          ) : error ? (
            <ErrorBanner error={error} />
          ) : resultado ? (
            <>
              <div className="verdict-top">
                <BadgeEfecto efecto={resultado.decision} />
                <span className="cell-mono cell-muted">
                  {resultado.agente} · {resultado.consulta.sujeto} · {resultado.consulta.objetivo || "*"}
                  {consulta.lanzadoPor ? ` · desde ${consulta.lanzadoPor}` : ""}
                </span>
              </div>

              <DetalleVeredicto resultado={resultado} />

              {nativaAnulada?.nativa && nativaAnulada.declarada ? (
                <div className="override-compare">
                  <div>
                    <div className="override-compare__label">Protección nativa OpenCode</div>
                    <div>
                      <strong>
                        <BadgeEfecto efecto={nativaAnulada.nativa.efecto} />
                      </strong>
                      <span className="override-compare__meta">({nativaAnulada.nativa.patron})</span>
                    </div>
                  </div>
                  <span className="override-compare__arrow">→</span>
                  <div>
                    <div className="override-compare__label">Anulada por proyecto</div>
                    <div>
                      <strong>
                        <BadgeEfecto efecto={nativaAnulada.declarada.efecto} />
                      </strong>
                      <span className="override-compare__meta">
                        ({textoCortoUbicacion(
                          nativaAnulada.declarada.declaracion?.referencia ?? null,
                          resultado.proyecto,
                          nativaAnulada.declarada.declaracion?.localizacion,
                        )})
                      </span>
                    </div>
                  </div>
                </div>
              ) : null}

              {reglaDet ? (
                <div className="verdict-rule">
                  <div className="verdict-rule__label">Regla determinante</div>
                  <div className="verdict-rule__expr">
                    <span className="mono">
                      #{reglaDet.indice + 1} · {reglaDet.sujeto} {reglaDet.patron}
                    </span>
                    <BadgeEfecto efecto={reglaDet.efecto} />
                  </div>
                  <div className="verdict-rule__origin">
                    {(() => {
                      const href = vscodeHref(reglaDet.declaracion?.referencia, reglaDet.declaracion?.localizacion);
                      const texto = describirOrigen(reglaDet);
                      return href ? <a href={href}>{texto}</a> : texto;
                    })()}
                  </div>
                </div>
              ) : null}

              {resultado.cadena.length > 0 ? (
                <details className="clean-details">
                  <summary>Ver reglas coincidentes ({resultado.cadena.length})</summary>
                  <div className="table-box">
                    <table>
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Patrón</th>
                          <th>Efecto</th>
                          <th>Origen</th>
                        </tr>
                      </thead>
                      <tbody>
                        {resultado.cadena.map((fila) => {
                          const href = vscodeHref(fila.declaracion?.referencia, fila.declaracion?.localizacion);
                          const origen = describirOrigen(fila);
                          return (
                            <tr key={fila.indice}>
                              <td className="cell-mono">#{fila.indice + 1}</td>
                              <td className="cell-mono">
                                {fila.sujeto} {fila.patron}
                              </td>
                              <td>
                                <BadgeEfecto efecto={fila.efecto} />
                              </td>
                              <td className="cell-muted">
                                {href ? (
                                  <a
                                    href={href}
                                    className="cell-mono"
                                    title={fila.declaracion?.localizacion ?? fila.declaracion?.referencia ?? origen}
                                  >
                                    {origen}
                                  </a>
                                ) : (
                                  origen
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </details>
              ) : null}

              <div className="btn-row">
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => {
                    copiarAlPortapapeles(generarMarkdownPermiso(resultado));
                    alNotificar("Diagnóstico Markdown copiado");
                  }}
                >
                  Copiar diagnóstico (Markdown)
                </button>
                <button
                  type="button"
                  className="btn btn--ghost mono"
                  onClick={() => {
                    copiarAlPortapapeles(comandoCli);
                    alNotificar("Comando CLI copiado");
                  }}
                >
                  Copiar comando CLI
                </button>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => {
                    descargarJson(`rige-permiso-${analisisId}-${resultado.agente}.json`, resultado);
                    alNotificar("JSON descargado");
                  }}
                >
                  Descargar JSON
                </button>
              </div>
            </>
          ) : (
            <div className="cell-muted">Completá agente y sujeto para evaluar el permiso.</div>
          )}
        </div>
      </div>
    </>
  );
}
