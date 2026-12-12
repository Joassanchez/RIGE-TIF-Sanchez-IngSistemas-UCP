import { useEffect, useRef, useState } from "react";
import { obtenerValoresAgente, type ErrorApi, type ValoresAgenteApi } from "../api/cliente";
import { Badge } from "../componentes/Badge";
import { DrawerProcedencia } from "../componentes/DrawerProcedencia";
import { ErrorBanner } from "../componentes/ErrorBanner";
import { ValorConAviso } from "../componentes/AvisoCredencial";
import type { RespuestaAgentes, RespuestaValores } from "@rige/contratos/salidas";
import { usarFocoSlash } from "../utilidades/atajoBusqueda";
import {
  descargarJson,
  etiquetaModo,
  etiquetaVia,
  formatearValor,
  textoUbicacion,
  vscodeHref,
} from "../utilidades/formato";

type FiltroGrupo = "declaradas" | "todas" | "fabrica";
type ItemValor = RespuestaValores["valores"][number];

/** Advertencias declaradas por la respuesta de valores (paridad con la CLI, RF-10). */
export function AvisosValores({ respuesta }: { readonly respuesta: RespuestaValores }) {
  if (respuesta.declaraciones.length === 0) return null;
  return (
    <div className="alert alert--warn" role="note">
      <div>
        <strong>Advertencias del análisis:</strong>
        <ul className="lista-avisos">
          {respuesta.declaraciones.map((codigo) => (
            <li key={codigo}>{respuesta.reglas[codigo] ?? codigo}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Fila de la tabla de valores efectivos: valor completo con aviso (U-1) y ubicaciones (U-4). */
export function FilaValor({
  item,
  proyecto,
  rutaCompleta,
  alAbrir,
}: {
  readonly item: ItemValor;
  readonly proyecto: string;
  readonly rutaCompleta: boolean;
  readonly alAbrir: (clave: string) => void;
}) {
  const det = item.rastro.determinante;
  const esDeclarado = det.origen.tipo === "declarado";
  const viaEtiqueta = etiquetaVia(det.via, det.origen.tipo);
  const href = vscodeHref(det.referencia, det.localizacion);
  const ubiTexto = textoUbicacion(det.referencia, proyecto, det.localizacion, rutaCompleta);
  const claveFinal = item.rastro.ruta.at(-1);
  return (
    <tr
      className="row-clickable"
      tabIndex={0}
      onClick={() => alAbrir(item.clave)}
      onKeyDown={(ev) => {
        if (ev.target === ev.currentTarget && (ev.key === "Enter" || ev.key === " ")) {
          ev.preventDefault();
          alAbrir(item.clave);
        }
      }}
    >
      <td className="cell-key">{item.clave}</td>
      <td className="cell-mono">
        <ValorConAviso valor={item.rastro.valor} clave={claveFinal} />
      </td>
      <td>
        <div className="cell-badges">
          <Badge variante={esDeclarado ? "accent" : "neutral"}>{viaEtiqueta}</Badge>
          {href ? (
            <a
              href={href}
              className="cell-mono"
              onClick={(ev) => ev.stopPropagation()}
              title={det.localizacion ?? det.referencia ?? undefined}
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
        {item.rastro.desplazadas.length > 0 ? (
          <ul className="lista-desplazadas">
            {item.rastro.desplazadas.map((d, idx) => (
              <li key={`${idx}-${d.localizacion ?? d.regla}`}>
                <ValorConAviso valor={d.valor} clave={claveFinal} />
                <span className="cell-muted">
                  {" · "}
                  {d.origen.tipo === "declarado"
                    ? textoUbicacion(d.referencia, proyecto, d.localizacion, rutaCompleta)
                    : etiquetaVia(d.via, d.origen.tipo)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <span className="cell-muted">—</span>
        )}
      </td>
    </tr>
  );
}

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
  const [rutaCompleta, setRutaCompleta] = useState(false);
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
  }, [agenteSeleccionado, analisisId]);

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
      const textoVisible = formatearValor(item.rastro.valor);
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
        <button
          type="button"
          className="btn btn--secondary"
          aria-pressed={rutaCompleta}
          onClick={() => setRutaCompleta((prev) => !prev)}
        >
          Ruta completa
        </button>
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
          <AvisosValores respuesta={respuesta} />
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
                    filtrados.map((item) => (
                      <FilaValor
                        key={item.clave}
                        item={item}
                        proyecto={respuesta.proyecto}
                        rutaCompleta={rutaCompleta}
                        alAbrir={setClaveDrawer}
                      />
                    ))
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
