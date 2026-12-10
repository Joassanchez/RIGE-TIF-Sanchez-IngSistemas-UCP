import type { RespuestaProyectosRecientes } from "../../rige/aplicacion/respuestas/contrato-generado";
import type { Tema } from "../tema/tema";
import { nombreCortoProyecto } from "../utilidades/formato";
import { SelectorTema } from "./SelectorTema";

export type VistaWorkspace = "resumen" | "agentes" | "permisos" | "reglas" | "historial" | "hallazgos" | "entradas";

const vistasGuardadas: readonly (readonly [VistaWorkspace, string])[] = [
  ["resumen", "Resumen"],
  ["agentes", "Agentes"],
  ["permisos", "Permisos"],
  ["reglas", "Reglas y Matriz"],
  ["historial", "Historial y Comparar"],
];

export function Sidebar({
  abierta,
  alCerrar,
  alAbrir,
  versionRige,
  vista,
  analisisId,
  proyectoActual,
  proyectosRecientes,
  cantidadHallazgos,
  tema,
  alCambiarTema,
  alIrInicio,
  alCambiarVista,
  alCambiarProyecto,
  alAbrirCmdK,
}: {
  readonly abierta: boolean;
  readonly alCerrar: () => void;
  readonly alAbrir: () => void;
  readonly versionRige: string;
  readonly vista: VistaWorkspace;
  readonly analisisId: number;
  readonly proyectoActual: string;
  readonly proyectosRecientes: RespuestaProyectosRecientes["proyectos"];
  readonly cantidadHallazgos: number | null;
  readonly tema: Tema;
  readonly alCambiarTema: (nuevo: Tema) => void;
  readonly alIrInicio: () => void;
  readonly alCambiarVista: (vista: VistaWorkspace) => void;
  readonly alCambiarProyecto: (idUltimo: number) => void;
  readonly alAbrirCmdK: () => void;
}) {
  const nombreProyecto = nombreCortoProyecto(proyectoActual);

  const opcionesProyectos = proyectosRecientes.some((p) => p.proyecto === proyectoActual)
    ? proyectosRecientes
    : [
        { proyecto: proyectoActual, id: analisisId, instante: "", cantidad: 1 },
        ...proyectosRecientes,
      ];

  return (
    <>
      <div className="mobile-bar">
        <button type="button" className="btn btn--secondary" onClick={alAbrir}>
          Menú
        </button>
        <strong>{nombreProyecto}</strong>
        <button type="button" className="btn btn--ghost" onClick={alAbrirCmdK}>
          Ctrl+K
        </button>
      </div>

      <div
        className={`sidebar-backdrop ${abierta ? "is-open" : ""}`}
        onClick={alCerrar}
        aria-hidden="true"
      />

      <aside className={`sidebar ${abierta ? "is-open" : ""}`} aria-label="Navegación del proyecto">
        <div className="sidebar__top">
          <div className="sidebar__brand-row">
            <a
              href="/"
              className="brand"
              onClick={(ev) => {
                ev.preventDefault();
                alIrInicio();
              }}
            >
              <span className="brand-mark">R</span>
              <span>
                RIGE <span className="cell-muted brand-version">{versionRige}</span>
              </span>
            </a>
            <button
              type="button"
              className="btn btn--ghost"
              title="Volver a Inicio y analizar otra carpeta"
              onClick={alIrInicio}
            >
              + Nuevo
            </button>
          </div>

          <div className="project-switcher">
            <label className="project-switcher__label" htmlFor="select-proyecto">
              Proyecto activo
            </label>
            <select
              className="select"
              id="select-proyecto"
              value={String(analisisId)}
              onChange={(ev) => alCambiarProyecto(Number(ev.target.value))}
            >
              {opcionesProyectos.map((p) => (
                <option key={`${p.id}-${p.proyecto}`} value={String(p.proyecto === proyectoActual ? analisisId : p.id)}>
                  {nombreCortoProyecto(p.proyecto)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <nav className="sidebar__nav">
          <div>
            <div className="nav-group__title">
              <span>Análisis guardado</span>
              <span className="mono">#{analisisId}</span>
            </div>
            <ul className="nav-list">
              {vistasGuardadas.map(([id, etiqueta]) => (
                <li key={id}>
                  <a
                    href={`/analisis/${analisisId}${id === "resumen" ? "" : `/${id}`}`}
                    className="nav-item"
                    aria-current={vista === id ? "page" : undefined}
                    onClick={(ev) => {
                      ev.preventDefault();
                      alCambiarVista(id);
                    }}
                  >
                    <span>{etiqueta}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="nav-group__title">
              <span>En vivo en disco</span>
            </div>
            <ul className="nav-list">
              <li>
                <a
                  href={`/analisis/${analisisId}/hallazgos`}
                  className="nav-item"
                  aria-current={vista === "hallazgos" ? "page" : undefined}
                  onClick={(ev) => {
                    ev.preventDefault();
                    alCambiarVista("hallazgos");
                  }}
                >
                  <span>Hallazgos</span>
                  {cantidadHallazgos !== null && cantidadHallazgos > 0 ? (
                    <span className="nav-count">{cantidadHallazgos}</span>
                  ) : null}
                </a>
              </li>
              <li>
                <a
                  href={`/analisis/${analisisId}/entradas`}
                  className="nav-item"
                  aria-current={vista === "entradas" ? "page" : undefined}
                  onClick={(ev) => {
                    ev.preventDefault();
                    alCambiarVista("entradas");
                  }}
                >
                  <span>Entradas</span>
                </a>
              </li>
            </ul>
          </div>
        </nav>

        <div className="sidebar__bottom">
          <button type="button" className="btn kbd-trigger" onClick={alAbrirCmdK}>
            <span>Ir rápido...</span>
            <span className="kbd">Ctrl+K</span>
          </button>
          <SelectorTema tema={tema} alCambiar={alCambiarTema} />
          <div className="sidebar__foot">
            <span>Local · solo lectura</span>
            <span>sin red</span>
          </div>
        </div>
      </aside>
    </>
  );
}
