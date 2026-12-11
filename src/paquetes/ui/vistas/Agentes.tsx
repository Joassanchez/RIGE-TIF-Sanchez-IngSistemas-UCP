import { useEffect, useRef, useState } from "react";
import { obtenerValoresAgente, type ErrorApi, type ValoresAgenteApi } from "../api/cliente";
import { Badge } from "../componentes/Badge";
import { DrawerProcedencia } from "../componentes/DrawerProcedencia";
import { ErrorBanner } from "../componentes/ErrorBanner";
import type { RespuestaAgentes } from "@rige/contratos/salidas";
import { usarFocoSlash } from "../utilidades/atajoBusqueda";
import { contieneCredencialValor, enmascararValorCredencial } from "../utilidades/credenciales";
import {
  descargarJson,
  etiquetaModo,
  etiquetaVia,
  formatearValor,
  textoCortoUbicacion,
  vscodeHref,
} from "../utilidades/formato";

type FiltroGrupo = "declaradas" | "todas" | "fabrica";

export function VistaAgentes({
  analisisId,
  agentes,
  agenteSeleccionado,
  alCambiarAgente,
  busquedaInicial,
  alCambiarBusqueda,
  alIrPermisos,
  alNotificar,
}: {
  readonly analisisId: number;
  readonly agentes: RespuestaAgentes;
  readonly agenteSeleccionado: string;
  readonly alCambiarAgente: (agente: string) => void;
  readonly busquedaInicial: string;
  readonly alCambiarBusqueda: (q: string) => void;
  readonly alIrPermisos: (agente: string) => void;
  readonly alNotificar: (texto: string) => void;
}) {
  const [datos, setDatos] = useState<ValoresAgenteApi | null>(null);
  const [error, setError] = useState<ErrorApi | null>(null);
  const [cargando, setCargando] = useState(true);
  const [filtroGrupo, setFiltroGrupo] = useState<FiltroGrupo>("todas");
  const [busqueda, setBusqueda] = useState(busquedaInicial);
  const [claveDrawer, setClaveDrawer] = useState<string | null>(null);
  const [reveladas, setReveladas] = useState<ReadonlySet<string>>(() => new Set());
  const busquedaRef = useRef(busqueda);
  const { inputRef, manejarCambio } = usarFocoSlash((valor) => {
    setBusqueda(valor);
    alCambiarBusqueda(valor);
  });

  useEffect(() => {
    busquedaRef.current = busqueda;
  }, [busqueda]);

  useEffect(() => {
    setBusqueda(busquedaInicial);
    busquedaRef.current = busquedaInicial;
  }, [busquedaInicial]);

  useEffect(() => {
    setClaveDrawer(null);
    setReveladas(new Set());
  }, [agenteSeleccionado, analisisId]);

  const alternarRevelado = (clave: string) => {
    setReveladas((prev) => {
      const next = new Set(prev);
      if (next.has(clave)) next.delete(clave);
      else next.add(clave);
      return next;
    });
  };

  useEffect(() => {
    if (!agenteSeleccionado) return undefined;
    const controller = new AbortController();
    setCargando(true);
    setError(null);
    obtenerValoresAgente(analisisId, agenteSeleccionado, undefined, controller.signal)
      .then((res) => {
        if (controller.signal.aborted) return;
        if (!res.ok) {
          setError(res.error);
          setDatos(null);
        } else {
          setDatos(res.valor);
          const tieneDeclaradas = res.valor.respuesta.valores.some(
            (item) => item.rastro.determinante.origen.tipo === "declarado",
          );
          if (busquedaRef.current.trim() === "" && tieneDeclaradas) {
            setFiltroGrupo("declaradas");
          } else {
            setFiltroGrupo("todas");
          }
        }
        setCargando(false);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setCargando(false);
      });
    return () => controller.abort();
  }, [analisisId, agenteSeleccionado]);

  useEffect(() => {
    const manejarEscape = (ev: KeyboardEvent) => {
      if (!ev.defaultPrevented && ev.key === "Escape" && claveDrawer !== null) {
        setClaveDrawer(null);
      }
    };
    window.addEventListener("keydown", manejarEscape);
    return () => window.removeEventListener("keydown", manejarEscape);
  }, [claveDrawer]);

  const agMeta = agentes.agentes.find((a) => a.nombre === agenteSeleccionado) ?? agentes.agentes[0];
  const respuesta = datos?.respuesta;
  const q = busqueda.trim().toLowerCase();

  const totalValores = respuesta?.valores.length ?? 0;
  const totalDeclaradas = (respuesta?.valores ?? []).filter(
    (item) => item.rastro.determinante.origen.tipo === "declarado",
  ).length;
  const totalFabrica = totalValores - totalDeclaradas;

  const filtrados = (respuesta?.valores ?? []).filter((item) => {
    if (filtroGrupo === "declaradas" && item.rastro.determinante.origen.tipo !== "declarado") return false;
    if (filtroGrupo === "fabrica" && item.rastro.determinante.origen.tipo === "declarado") return false;
    if (q) {
      const estaRevelada = reveladas.has(item.clave);
      const textoVisible = !estaRevelada && contieneCredencialValor(item.rastro.valor)
        ? enmascararValorCredencial(item.rastro.valor)
        : formatearValor(item.rastro.valor);
      if (!item.clave.toLowerCase().includes(q) && !textoVisible.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const itemDrawer = claveDrawer && respuesta ? respuesta.valores.find((v) => v.clave === claveDrawer) ?? null : null;

  return (
    <>
      <header className="page-header">
        <div>
          <h1>
            Agente · <span className="mono">{agMeta?.nombre ?? agenteSeleccionado}</span>
          </h1>
          <div className="page-header__meta">
            {agMeta ? (
              <>
                <span>{etiquetaModo(agMeta.modo)}</span>
                <span>·</span>
                <span>{agMeta.origen === "declarado" ? "Declarado en proyecto" : "Nativo OpenCode"}</span>
                <span>·</span>
              </>
            ) : null}
            <span>Análisis #{analisisId}</span>
          </div>
        </div>
        <div className="page-header__actions">
          <div className="header-select-wrap">
            <select
              className="select"
              id="select-agente-vista"
              aria-label="Seleccionar agente"
              value={agenteSeleccionado}
              onChange={(ev) => alCambiarAgente(ev.target.value)}
            >
              {agentes.agentes.map((a) => (
                <option key={a.nombre} value={a.nombre}>
                  {a.nombre} ({a.origen === "declarado" ? "declarado" : "nativo"})
                </option>
              ))}
            </select>
          </div>
          {respuesta ? (
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => {
                descargarJson(`rige-valores-${analisisId}-${agenteSeleccionado}.json`, respuesta);
                alNotificar("JSON descargado");
              }}
            >
              Descargar JSON
            </button>
          ) : null}
        </div>
      </header>

      <div className="toolbar">
        <div className="search-input-wrap">
          <input
            ref={inputRef}
            className="input"
            id="input-buscar-clave"
            type="search"
            placeholder="Filtrar por clave o valor..."
            value={busqueda}
            onChange={manejarCambio}
            aria-label="Filtrar claves"
          />
          <span className="kbd">/</span>
        </div>
        <div className="segmented" role="group" aria-label="Filtrar grupo de claves">
          {(
            [
              ["declaradas", `Declaradas (${totalDeclaradas})`],
              ["todas", `Todas (${totalValores})`],
              ["fabrica", `De fábrica (${totalFabrica})`],
            ] as const
          ).map(([id, etiqueta]) => (
            <button
              key={id}
              type="button"
              aria-pressed={filtroGrupo === id}
              onClick={() => setFiltroGrupo(id)}
            >
              {etiqueta}
            </button>
          ))}
        </div>
      </div>

      {cargando ? (
        <div className="loading-box">Cargando valores efectivos de {agenteSeleccionado}...</div>
      ) : error ? (
        <ErrorBanner error={error} />
      ) : respuesta ? (
        <>
          <section className="section">
            <div className="section__head">
              <h2 className="section__title">Valores efectivos ({filtrados.length})</h2>
              <span className="section__sub">Hacé clic en una fila para ver la cadena completa de precedencia</span>
            </div>
            <div className="table-box">
              <table>
                <thead>
                  <tr>
                    <th>Clave</th>
                    <th>Valor vigente</th>
                    <th>Lo determina</th>
                    <th>Desplazadas</th>
                  </tr>
                </thead>
                <tbody>
                  {filtrados.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="cell-center">
                        No hay claves que coincidan con los filtros actuales.
                      </td>
                    </tr>
                  ) : (
                    filtrados.map((item) => {
                      const det = item.rastro.determinante;
                      const esDeclarado = det.origen.tipo === "declarado";
                      const viaEtiqueta = etiquetaVia(det.via, det.origen.tipo);
                      const href = vscodeHref(det.referencia, det.localizacion);
                      const ubiTexto = textoCortoUbicacion(det.referencia, respuesta.proyecto, det.localizacion);
                      const esCredencial = contieneCredencialValor(item.rastro.valor);
                      const estaRevelada = reveladas.has(item.clave);
                      const anterior = item.rastro.desplazadas.at(-1);
                      const anteriorTexto = anterior
                        ? !estaRevelada && contieneCredencialValor(anterior.valor)
                          ? enmascararValorCredencial(anterior.valor)
                          : formatearValor(anterior.valor)
                        : null;
                      return (
                        <tr
                          key={item.clave}
                          className="row-clickable"
                          tabIndex={0}
                          onClick={() => setClaveDrawer(item.clave)}
                          onKeyDown={(ev) => {
                            if (ev.target === ev.currentTarget && (ev.key === "Enter" || ev.key === " ")) {
                              ev.preventDefault();
                              setClaveDrawer(item.clave);
                            }
                          }}
                        >
                          <td className="cell-key">{item.clave}</td>
                          <td className="cell-mono">
                            {esCredencial ? (
                              <div className="secret-value">
                                <span>
                                  {estaRevelada
                                    ? formatearValor(item.rastro.valor)
                                    : enmascararValorCredencial(item.rastro.valor)}
                                </span>
                                <Badge variante="warn">Posible credencial</Badge>
                                <button
                                  type="button"
                                  className="btn btn--secondary btn--xs"
                                  onClick={(ev) => {
                                    ev.stopPropagation();
                                    alternarRevelado(item.clave);
                                  }}
                                >
                                  {estaRevelada ? "Ocultar" : "Revelar"}
                                </button>
                              </div>
                            ) : (
                              formatearValor(item.rastro.valor)
                            )}
                          </td>
                          <td>
                            <div className="cell-badges">
                              <Badge variante={esDeclarado ? "accent" : "neutral"}>{viaEtiqueta}</Badge>
                              {href ? (
                                <a
                                  href={href}
                                  className="cell-mono"
                                  onClick={(ev) => ev.stopPropagation()}
                                  title={det.referencia ?? undefined}
                                >
                                  {ubiTexto}
                                </a>
                              ) : (
                                <span className="cell-muted cell-mono">
                                  {det.origen.tipo === "implicito" ? "Valor de fábrica" : ubiTexto}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="cell-mono">
                            {anteriorTexto !== null ? (
                              <>
                                <span>{anteriorTexto}</span>
                                {item.rastro.desplazadas.length > 1 ? (
                                  <span className="cell-muted"> (+{item.rastro.desplazadas.length - 1})</span>
                                ) : null}
                              </>
                            ) : (
                              <span className="cell-muted">—</span>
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

          {respuesta.noResueltas.length > 0 ? (
            <section className="section">
              <div className="section__head">
                <h2 className="section__title">Claves no resueltas ({respuesta.noResueltas.length})</h2>
                {respuesta.noResueltas.some((nr) => nr.ruta[0] === "permission") ? (
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => alIrPermisos(agenteSeleccionado)}
                  >
                    Inspeccionar permisos de este agente →
                  </button>
                ) : null}
              </div>
              <div className="table-box">
                <table>
                  <thead>
                    <tr>
                      <th>Ruta</th>
                      <th>Motivo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {respuesta.noResueltas.map((nr, i) => (
                      <tr key={`${i}-${nr.ruta.join(".")}`}>
                        <td className="cell-mono">{nr.ruta.join(".")}</td>
                        <td className="cell-muted">{respuesta.reglas[nr.regla] ?? nr.regla}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}
        </>
      ) : null}

      <DrawerProcedencia
        item={itemDrawer}
        proyecto={respuesta?.proyecto ?? agentes.proyecto}
        agente={agenteSeleccionado}
        motivoReglas={respuesta?.reglas ?? {}}
        alCerrar={() => setClaveDrawer(null)}
      />
    </>
  );
}
