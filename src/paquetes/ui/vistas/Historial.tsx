import { useEffect, useState } from "react";
import { compararAnalisis, obtenerHistorialProyecto, type ErrorApi } from "../api/cliente";
import { Badge } from "../componentes/Badge";
import { ErrorBanner } from "../componentes/ErrorBanner";
import type { RespuestaComparacion, RespuestaHistorialProyecto } from "@rige/contratos/salidas";
import { contieneCredencialValor, enmascararValorCredencial } from "../utilidades/credenciales";
import {
  descargarJson,
  etiquetaVia,
  fechaLocal,
  formatearValor,
  textoCortoUbicacion,
} from "../utilidades/formato";

export function VistaHistorial({
  analisisId,
  proyecto,
  alAbrirAnalisis,
  alNotificar,
}: {
  readonly analisisId: number;
  readonly proyecto: string;
  readonly alAbrirAnalisis: (id: number) => void;
  readonly alNotificar: (texto: string) => void;
}) {
  const [historial, setHistorial] = useState<RespuestaHistorialProyecto | null>(null);
  const [errorHist, setErrorHist] = useState<ErrorApi | null>(null);
  const [cargandoHist, setCargandoHist] = useState(true);

  const [desde, setDesde] = useState<number>(analisisId);
  const [hasta, setHasta] = useState<number>(analisisId);
  const [filtroAgente, setFiltroAgente] = useState<string>("");
  const [comparacion, setComparacion] = useState<RespuestaComparacion | null>(null);
  const [errorCmp, setErrorCmp] = useState<ErrorApi | null>(null);
  const [cargandoCmp, setCargandoCmp] = useState(false);
  const [reveladas, setReveladas] = useState<ReadonlySet<string>>(() => new Set());

  const alternarRevelado = (claveCelda: string) => {
    setReveladas((prev) => {
      const next = new Set(prev);
      if (next.has(claveCelda)) next.delete(claveCelda);
      else next.add(claveCelda);
      return next;
    });
  };

  useEffect(() => {
    const controller = new AbortController();
    setCargandoHist(true);
    setErrorHist(null);
    setFiltroAgente("");
    obtenerHistorialProyecto(proyecto, controller.signal)
      .then((res) => {
        if (controller.signal.aborted) return;
        if (!res.ok) {
          setErrorHist(res.error);
          setHistorial(null);
        } else {
          setHistorial(res.valor);
          const lista = res.valor.analisis;
          if (lista.length >= 2) {
            setHasta(lista[0]!.id);
            setDesde(lista[1]!.id);
          } else if (lista.length === 1) {
            setHasta(lista[0]!.id);
            setDesde(lista[0]!.id);
          }
        }
        setCargandoHist(false);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setCargandoHist(false);
      });
    return () => controller.abort();
  }, [proyecto]);

  useEffect(() => {
    setFiltroAgente("");
    setReveladas(new Set());
    if (!desde || !hasta || (historial?.analisis.length ?? 0) < 2) {
      setComparacion(null);
      setErrorCmp(null);
      setCargandoCmp(false);
      return undefined;
    }
    const controller = new AbortController();
    setCargandoCmp(true);
    setErrorCmp(null);
    compararAnalisis(desde, hasta, controller.signal)
      .then((res) => {
        if (controller.signal.aborted) return;
        if (!res.ok) {
          setErrorCmp(res.error);
          setComparacion(null);
        } else {
          setComparacion(res.valor);
        }
        setCargandoCmp(false);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setCargandoCmp(false);
      });
    return () => controller.abort();
  }, [desde, hasta, historial]);

  const lista = historial?.analisis ?? [];
  const agentesConCambios = (comparacion?.comparaciones ?? [])
    .filter((ag) => ag.cambios.length > 0)
    .map((ag) => ag.agente);
  const filasDiff = (comparacion?.comparaciones ?? [])
    .filter((ag) => !filtroAgente || ag.agente === filtroAgente)
    .flatMap((ag) => ag.cambios.map((c) => ({ agente: ag.agente, cambio: c })));

  type EstadoDiff = NonNullable<RespuestaComparacion["comparaciones"][number]["cambios"][number]["antes"]>;

  const renderCeldaDiff = (claveCelda: string, estado: EstadoDiff | null | undefined, claseValor: string) => {
    if (!estado) return <span className="cell-muted">—</span>;
    const via = etiquetaVia(estado.determinante.via, estado.determinante.origen.tipo);
    const ubicacion = estado.determinante.localizacion
      ? textoCortoUbicacion(
          estado.determinante.referencia,
          proyecto,
          estado.determinante.localizacion,
        )
      : "";
    const esCredencial = contieneCredencialValor(estado.valor);
    const estaRevelada = reveladas.has(claveCelda);
    const textoValor = !esCredencial || estaRevelada
      ? formatearValor(estado.valor)
      : enmascararValorCredencial(estado.valor);
    return (
      <div className="diff-cell">
        {esCredencial ? (
          <div className="secret-value">
            <span className={claseValor}>{textoValor}</span>
            <Badge variante="warn">Posible credencial</Badge>
            <button
              type="button"
              className="btn btn--secondary btn--xs"
              onClick={() => alternarRevelado(claveCelda)}
            >
              {estaRevelada ? "Ocultar" : "Revelar"}
            </button>
          </div>
        ) : (
          <span className={claseValor}>{textoValor}</span>
        )}
        <span className="diff-cell__origin">{ubicacion ? `${via} · ${ubicacion}` : via}</span>
      </div>
    );
  };

  const seccionGuardados = (
    <section className="section">
      <div className="section__head">
        <h2 className="section__title">Análisis guardados</h2>
      </div>
      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>Análisis</th>
              <th>Fecha</th>
              <th>Huella</th>
              <th className="cell-end">Acción</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((a, i) => (
              <tr key={a.id}>
                <td>
                  <div className="cell-badges">
                    <strong>#{a.id}</strong>
                    {i === 0 ? <Badge variante="accent">Más reciente</Badge> : null}
                    {a.id === analisisId ? <Badge variante="ok">En vista</Badge> : null}
                  </div>
                </td>
                <td className="cell-muted">{fechaLocal(a.instante)}</td>
                <td className="cell-mono cell-muted">{a.resumenEntradas.slice(0, 12)}</td>
                <td className="cell-end">
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => alAbrirAnalisis(a.id)}
                  >
                    Abrir foto
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );

  return (
    <>
      <header className="page-header">
        <div>
          <h1>Historial y comparación</h1>
          <div className="page-header__meta">
            <span>{lista.length} análisis guardados en el almacén local (máximo 20 por proyecto)</span>
          </div>
        </div>
        {lista.length >= 2 && comparacion ? (
          <div className="page-header__actions">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => {
                descargarJson(`rige-comparacion-${desde}-${hasta}.json`, comparacion);
                alNotificar("Comparación descargada");
              }}
            >
              Descargar JSON
            </button>
          </div>
        ) : null}
      </header>

      {cargandoHist ? (
        <div className="loading-box">Cargando historial de análisis...</div>
      ) : errorHist ? (
        <ErrorBanner error={errorHist} />
      ) : lista.length < 2 ? (
        <>
          {seccionGuardados}
          <section className="section">
            <div className="section__head">
              <h2 className="section__title">Comparar dos análisis</h2>
            </div>
            <div className="panel">
              <p className="cell-muted">
                Guardá un segundo análisis de este proyecto para comparar cambios entre fotos.
              </p>
            </div>
          </section>
        </>
      ) : (
        <>
          <section className="section">
            <div className="section__head">
              <h2 className="section__title">Comparar dos análisis</h2>
              {comparacion ? (
                <span className="section__sub">
                  {comparacion.resumen.cambiadas} cambiadas · {comparacion.resumen.agregadas} agregadas ·{" "}
                  {comparacion.resumen.quitadas} quitadas
                </span>
              ) : null}
            </div>

            <div className="panel">
              <div className="toolbar">
                <div className="field field-grow">
                  <label htmlFor="cmp-desde">Desde (antes)</label>
                  <select
                    className="select"
                    id="cmp-desde"
                    value={String(desde)}
                    onChange={(ev) => setDesde(Number(ev.target.value))}
                  >
                    {lista.map((a) => (
                      <option key={a.id} value={String(a.id)}>
                        #{a.id} · {fechaLocal(a.instante)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field field-grow">
                  <label htmlFor="cmp-hasta">Hasta (después)</label>
                  <select
                    className="select"
                    id="cmp-hasta"
                    value={String(hasta)}
                    onChange={(ev) => setHasta(Number(ev.target.value))}
                  >
                    {lista.map((a) => (
                      <option key={a.id} value={String(a.id)}>
                        #{a.id} · {fechaLocal(a.instante)}
                      </option>
                    ))}
                  </select>
                </div>
                {agentesConCambios.length > 1 ? (
                  <div className="field field-grow">
                    <label htmlFor="cmp-agente">Filtrar agente</label>
                    <select
                      className="select"
                      id="cmp-agente"
                      value={filtroAgente}
                      onChange={(ev) => setFiltroAgente(ev.target.value)}
                    >
                      <option value="">Todos los agentes ({agentesConCambios.length})</option>
                      {agentesConCambios.map((ag) => (
                        <option key={ag} value={ag}>
                          {ag}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : null}
              </div>

              {comparacion && (comparacion.agentes.agregados.length > 0 || comparacion.agentes.quitados.length > 0) ? (
                <div className="cell-badges">
                  {comparacion.agentes.agregados.map((ag) => (
                    <Badge key={`add-${ag}`} variante="ok">
                      + Agente {ag}
                    </Badge>
                  ))}
                  {comparacion.agentes.quitados.map((ag) => (
                    <Badge key={`del-${ag}`} variante="danger">
                      - Agente {ag}
                    </Badge>
                  ))}
                </div>
              ) : null}

              {cargandoCmp ? (
                <div className="cell-muted">Calculando diferencias entre #{desde} y #{hasta}...</div>
              ) : errorCmp ? (
                <ErrorBanner error={errorCmp} />
              ) : (
                <div className="table-box">
                  <table>
                    <thead>
                      <tr>
                        <th>Agente</th>
                        <th>Clave</th>
                        <th>Antes (#{desde})</th>
                        <th>Después (#{hasta})</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filasDiff.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="cell-center">
                            Sin diferencias de claves entre los análisis #{desde} y #{hasta}.
                          </td>
                        </tr>
                      ) : (
                        filasDiff.map(({ agente, cambio }, idx) => {
                          const claveBase = `${idx}-${agente}-${cambio.ruta.join(".")}`;
                          return (
                            <tr key={claveBase}>
                              <td>
                                <strong>{agente}</strong>
                              </td>
                              <td className="cell-mono">{cambio.ruta.join(".")}</td>
                              <td>{renderCeldaDiff(`${claveBase}-antes`, cambio.antes, "diff-cell__val cell-muted")}</td>
                              <td>{renderCeldaDiff(`${claveBase}-despues`, cambio.despues, "diff-cell__val diff-after")}</td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>

          {seccionGuardados}
        </>
      )}
    </>
  );
}
