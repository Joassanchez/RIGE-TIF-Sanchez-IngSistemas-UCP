import type { ErrorApi, RespuestaCredenciales } from "../api/cliente";
import { AvisoCredencial } from "../componentes/AvisoCredencial";
import { AvisoLecturaEnVivo } from "../componentes/AvisoLecturaEnVivo";
import { Badge } from "../componentes/Badge";
import { ErrorBanner } from "../componentes/ErrorBanner";
import type { RespuestaHallazgos } from "@rige/contratos/salidas";
import {
  copiarAlPortapapeles,
  descargarJson,
  etiquetaHallazgo,
  etiquetaVia,
  generarMarkdownHallazgo,
  textoCortoUbicacion,
  vscodeHref,
} from "../utilidades/formato";

export function VistaHallazgos({
  analisisId,
  proyecto,
  hallazgos,
  credenciales,
  error,
  errorCredenciales,
  cargando,
  alNotificar,
}: {
  readonly analisisId: number;
  readonly proyecto: string;
  readonly hallazgos: RespuestaHallazgos | null;
  readonly credenciales: RespuestaCredenciales | null;
  readonly error: ErrorApi | null;
  readonly errorCredenciales: ErrorApi | null;
  readonly cargando: boolean;
  readonly alNotificar: (texto: string) => void;
}) {
  const listaCredenciales = credenciales?.credenciales ?? [];

  return (
    <>
      <header className="page-header">
        <div>
          <h1>Hallazgos en disco</h1>
          <div className="page-header__meta">
            <span>Lectura en vivo sobre los archivos actuales del proyecto</span>
          </div>
        </div>
        {hallazgos ? (
          <div className="page-header__actions">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => {
                descargarJson("rige-hallazgos.json", hallazgos);
                alNotificar("Hallazgos descargados");
              }}
            >
              Descargar JSON
            </button>
          </div>
        ) : null}
      </header>

      <AvisoLecturaEnVivo analisisId={analisisId} />

      {hallazgos && (hallazgos.incompleta || hallazgos.motivos.length > 0) ? (
        <div className="alert alert--warn" role="note">
          <div>
            <strong>Análisis parcial:</strong> al menos una entrada impidió evaluar los hallazgos dependientes de la resolución completa.
            {hallazgos.motivos.length > 0 ? (
              <ul className="lista-avisos">
                {hallazgos.motivos.map((m) => (
                  <li key={m}>{hallazgos.reglas[m] ?? m}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      ) : null}

      {cargando ? (
        <div className="loading-box">Inspeccionando hallazgos actuales en disco...</div>
      ) : error ? (
        <ErrorBanner error={error} />
      ) : hallazgos ? (
        hallazgos.hallazgos.length === 0 && listaCredenciales.length === 0 ? (
          <div className="alert alert--ok">
            <span>
              <strong>0 hallazgos detectados.</strong> No se encontraron reglas tapadas, referencias rotas ni posibles credenciales literales.
            </span>
          </div>
        ) : (
          <>
            {hallazgos.hallazgos.length > 0 ? (
              <section className="section">
                {hallazgos.hallazgos.map((h, i) => {
                  const esErrorCritico = h.tipo === "entrada-ilegible" || h.tipo === "entrada-descartada";
                  const href = vscodeHref(h.entrada.referencia, h.localizacion);
                  const ubicacion = textoCortoUbicacion(h.entrada.referencia, proyecto, h.localizacion);
                  const sugerencia = h.parametros.referencia || h.parametros.origen || "";
                  const md = generarMarkdownHallazgo(h);

                  return (
                    <article key={`${i}-${h.tipo}-${h.localizacion}`} className="finding-card">
                      <div className="finding-card__top">
                        <div className="finding-card__tags">
                          <Badge variante={esErrorCritico ? "danger" : "warn"} conPunto>
                            {etiquetaHallazgo(h.tipo)}
                          </Badge>
                          <span className="cell-mono cell-muted">
                            {h.clave?.length ? h.clave.join(".") : h.entrada.via}
                          </span>
                        </div>
                        {href ? (
                          <a href={href} className="cell-mono" title={h.entrada.referencia}>
                            {ubicacion}
                          </a>
                        ) : (
                          <span className="cell-mono cell-muted">{ubicacion}</span>
                        )}
                      </div>

                      <p className="finding-card__cause">{h.explicacion ?? h.causa}</p>

                      <div className="finding-card__foot">
                        <div className="finding-card__suggestion">
                          {sugerencia ? (
                            <>
                              <span className="cell-muted">Detalle: </span>
                              <code className="mono">{sugerencia}</code>
                            </>
                          ) : (
                            <span className="cell-muted">Regla: {h.causa}</span>
                          )}
                        </div>
                        <button
                          type="button"
                          className="btn btn--ghost"
                          onClick={() => {
                            copiarAlPortapapeles(md);
                            alNotificar("Diagnóstico Markdown copiado");
                          }}
                        >
                          Copiar diagnóstico
                        </button>
                      </div>
                    </article>
                  );
                })}
              </section>
            ) : (
              <div className="alert alert--ok">
                <span>
                  <strong>0 hallazgos estructurales.</strong> Revisá abajo las posibles credenciales literales detectadas en disco.
                </span>
              </div>
            )}
          </>
        )
      ) : null}

      {errorCredenciales ? <ErrorBanner error={errorCredenciales} /> : null}

      {listaCredenciales.length > 0 ? (
        <section className="section">
          <div className="section__head">
            <h2 className="section__title">Posibles credenciales literales ({listaCredenciales.length})</h2>
            <span className="section__sub">
              Detección heurística local en claro; las referencias con <code className="mono">{"{env:...}"}</code> no se marcan
            </span>
          </div>
          {listaCredenciales.map((c, i) => {
            const href = vscodeHref(c.referencia, c.localizacion);
            const ubicacion = textoCortoUbicacion(c.referencia, proyecto, c.localizacion);
            const md = [
              `### Posible credencial literal · ${c.clave}`,
              `- **Patrón:** ${c.etiqueta} (\`${c.patron}\`)`,
              `- **Ubicación:** \`${c.localizacion}\``,
              `- **Aviso:** Posible credencial escrita en forma literal`,
              `- **Vista previa (API):** \`${c.vistaPrevia}\``,
              `- **Recomendación:** Reemplazá el valor literal por \`{env:NOMBRE_VARIABLE}\`.`,
            ].join("\n");
            return (
              <article key={`${i}-${c.patron}-${c.localizacion}-${c.clave}`} className="finding-card">
                <div className="finding-card__top">
                  <div className="finding-card__tags">
                    <AvisoCredencial />
                    <Badge variante="neutral">{c.etiqueta}</Badge>
                    <span className="cell-mono cell-muted">{c.clave}</span>
                  </div>
                  {href ? (
                    <a href={href} className="cell-mono" title={c.referencia}>
                      {ubicacion}
                    </a>
                  ) : (
                    <span className="cell-mono cell-muted">{etiquetaVia(c.via, "declarado")}</span>
                  )}
                </div>

                <p className="finding-card__cause">
                  Vista previa que entrega la API: <code className="mono">{c.vistaPrevia}</code>
                </p>

                <div className="finding-card__foot">
                  <div className="finding-card__suggestion cell-muted">
                    Reemplazá el literal por <code className="mono">{"{env:NOMBRE_VARIABLE}"}</code> para no guardar secretos en texto plano.
                  </div>
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={() => {
                      copiarAlPortapapeles(md);
                      alNotificar("Diagnóstico copiado");
                    }}
                  >
                    Copiar diagnóstico
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      ) : null}
    </>
  );
}
