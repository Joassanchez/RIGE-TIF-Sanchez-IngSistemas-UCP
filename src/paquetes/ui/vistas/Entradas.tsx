import { useState } from "react";
import type { ErrorApi } from "../api/cliente";
import { AvisoLecturaEnVivo } from "../componentes/AvisoLecturaEnVivo";
import { Badge } from "../componentes/Badge";
import { ErrorBanner } from "../componentes/ErrorBanner";
import type { RespuestaEntradas } from "@rige/contratos/salidas";
import {
  descargarJson,
  etiquetaEstadoVia,
  etiquetaVia,
  textoCortoUbicacion,
  vscodeHref,
} from "../utilidades/formato";

type FiltroVias = "presentes" | "todas" | "no_observadas";

function motivoNoObservada(via: string): string {
  if (via === "remota-wellknown") {
    return "Configuración remota .well-known fuera del análisis local sin red (RNF-05).";
  }
  if (via === "remota-organizacion") {
    return "Política remota de organización fuera del análisis local sin red (RNF-05).";
  }
  if (via === "preferencias-macos") {
    return "Preferencias administradas de macOS; no se observan fuera de macOS ni sin herramientas nativas.";
  }
  return "Vía no observada en el análisis local sin red.";
}

export function VistaEntradas({
  analisisId,
  proyecto,
  entradas,
  error,
  cargando,
  alNotificar,
}: {
  readonly analisisId: number;
  readonly proyecto: string;
  readonly entradas: RespuestaEntradas | null;
  readonly error: ErrorApi | null;
  readonly cargando: boolean;
  readonly alNotificar: (texto: string) => void;
}) {
  const [filtroVias, setFiltroVias] = useState<FiltroVias>("presentes");

  const observadas = entradas ? entradas.entradas.filter((e) => e.condicion === "observada") : [];
  const noObservadas = entradas ? entradas.entradas.filter((e) => e.condicion === "no_observada") : [];
  const todasLasVias = (entradas?.vias ?? []).map((v, idx) => ({ ...v, ordenPrecedencia: idx + 1 }));
  const viasPresentes = todasLasVias.filter((v) => v.estado === "presente");
  const viasNoObservadas = todasLasVias.filter((v) => v.estado === "no_observada");

  const viasVisibles =
    filtroVias === "presentes"
      ? viasPresentes
      : filtroVias === "no_observadas"
        ? viasNoObservadas
        : todasLasVias;

  return (
    <>
      <header className="page-header">
        <div>
          <h1>Entradas y vías en disco</h1>
          <div className="page-header__meta">
            <span>
              {observadas.length} {observadas.length === 1 ? "entrada leída" : "entradas leídas"}
              {noObservadas.length > 0
                ? ` · ${noObservadas.length} ${noObservadas.length === 1 ? "vía no observada" : "vías no observadas"} por alcance local`
                : ""}
            </span>
          </div>
        </div>
        {entradas ? (
          <div className="page-header__actions">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => {
                descargarJson("rige-entradas.json", entradas);
                alNotificar("Entradas descargadas");
              }}
            >
              Descargar JSON
            </button>
          </div>
        ) : null}
      </header>

      <AvisoLecturaEnVivo analisisId={analisisId} />

      {cargando ? (
        <div className="loading-box">Inspeccionando archivos y vías del proyecto...</div>
      ) : error ? (
        <ErrorBanner error={error} />
      ) : entradas ? (
        <>
          <section className="section">
            <div className="section__head">
              <h2 className="section__title">Archivos y variables leídos ({observadas.length})</h2>
              <span className="section__sub">
                En orden de descubrimiento y precedencia real (las inferiores prevalecen)
              </span>
            </div>
            <div className="table-box">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Vía</th>
                    <th>Referencia</th>
                    <th>Legibilidad</th>
                    <th>Huella</th>
                  </tr>
                </thead>
                <tbody>
                  {observadas.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="cell-center">
                        No se leyeron archivos ni variables declaradas para este proyecto (rigen solo valores nativos).
                      </td>
                    </tr>
                  ) : (
                    observadas.map((e) => {
                      const href = vscodeHref(e.referencia, ":1:1");
                      const corta = textoCortoUbicacion(e.referencia, proyecto);
                      return (
                        <tr key={`${e.orden}-${e.referencia}`}>
                          <td className="cell-mono">{e.orden + 1}</td>
                          <td>
                            <Badge>{etiquetaVia(e.via, "declarado")}</Badge>
                          </td>
                          <td className="cell-mono">
                            {href ? (
                              <a href={href} title={e.referencia}>
                                {corta}
                              </a>
                            ) : (
                              corta
                            )}
                          </td>
                          <td>
                            <Badge
                              variante={
                                e.legibilidad === "legible"
                                  ? "ok"
                                  : e.legibilidad === "ilegible"
                                    ? "danger"
                                    : "partial"
                              }
                            >
                              {e.legibilidad ?? "sin dato"}
                            </Badge>
                          </td>
                          <td className="cell-mono cell-muted">{e.resumen ? e.resumen.slice(0, 12) : "—"}</td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {todasLasVias.length > 0 ? (
            <section className="section">
              <div className="section__head">
                <h2 className="section__title">Mapa de vías por precedencia</h2>
                <div className="segmented" role="group" aria-label="Filtrar vías por estado">
                  {(
                    [
                      ["presentes", `Presentes (${viasPresentes.length})`],
                      ["todas", `Todas (${todasLasVias.length})`],
                      ["no_observadas", `No observadas (${viasNoObservadas.length})`],
                    ] as const
                  ).map(([id, etiqueta]) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={filtroVias === id}
                      onClick={() => setFiltroVias(id)}
                    >
                      {etiqueta}
                    </button>
                  ))}
                </div>
              </div>
              <div className="layers-list">
                {viasVisibles.length === 0 ? (
                  <div className="via-group">
                    <span className="cell-muted">Ninguna vía coincide con este filtro.</span>
                  </div>
                ) : (
                  viasVisibles.map((v) => (
                    <div key={v.via} className="via-group">
                      <div className="via-group__head">
                        <div className="layer-row__left">
                          <span className="layer-num">{v.ordenPrecedencia}</span>
                          <div>
                            <strong className="mono">{etiquetaVia(v.via, "declarado")}</strong>
                            <span className="via-group__count">
                              {v.via} · {v.cantidad} {v.cantidad === 1 ? "entrada" : "entradas"}
                            </span>
                          </div>
                        </div>
                        <Badge
                          variante={
                            v.estado === "presente"
                              ? "accent"
                              : v.estado === "no_observada"
                                ? "partial"
                                : "neutral"
                          }
                        >
                          {etiquetaEstadoVia(v.estado)}
                        </Badge>
                      </div>
                      {v.revisados.length > 0 ? (
                        <details className="clean-details via-group__details">
                          <summary>Lugares revisados ({v.revisados.length})</summary>
                          <ul className="via-group__list">
                            {v.revisados.map((lugar) => (
                              <li key={lugar}>{lugar}</li>
                            ))}
                          </ul>
                        </details>
                      ) : null}
                    </div>
                  ))
                )}
              </div>
            </section>
          ) : null}

          {noObservadas.length > 0 ? (
            <section className="section">
              <div className="section__head">
                <h2 className="section__title">Fuera del alcance local ({noObservadas.length})</h2>
                <span className="section__sub">
                  Vías incluidas en el modelo de OpenCode que RIGE no lee por política sin red ni plataforma
                </span>
              </div>
              <div className="layers-list">
                {noObservadas.map((e) => {
                  const ordenVia =
                    todasLasVias.find((v) => v.via === e.via)?.ordenPrecedencia ?? e.orden + 1;
                  return (
                    <div key={`${e.orden}-${e.referencia}`} className="layer-row">
                      <div className="layer-row__left">
                        <span className="layer-num">{ordenVia}</span>
                        <div>
                          <div className="layer-row__title">
                            {etiquetaVia(e.via, "declarado")}{" "}
                            <span className="cell-mono cell-muted">· {e.via}</span>
                          </div>
                          <div className="layer-row__detail">{motivoNoObservada(e.via)}</div>
                        </div>
                      </div>
                      <Badge variante="partial">no observada</Badge>
                    </div>
                  );
                })}
              </div>
            </section>
          ) : null}
        </>
      ) : null}
    </>
  );
}
