import { useEffect, useState } from "react";
import type { RespuestaValores } from "../../rige/aplicacion/respuestas/contrato-generado";
import { contieneCredencialValor, enmascararValorCredencial } from "../utilidades/credenciales";
import { etiquetaVia, formatearValor, nombreCortoProyecto, textoCortoUbicacion, vscodeHref } from "../utilidades/formato";
import { Badge } from "./Badge";

type ItemValor = RespuestaValores["valores"][number];

export function DrawerProcedencia({
  item,
  proyecto,
  agente,
  motivoReglas,
  alCerrar,
}: {
  readonly item: ItemValor | null;
  readonly proyecto: string;
  readonly agente: string;
  readonly motivoReglas: Readonly<Record<string, string>>;
  readonly alCerrar: () => void;
}) {
  const [revelado, setRevelado] = useState(false);

  useEffect(() => {
    setRevelado(false);
  }, [item?.clave]);

  if (!item) return null;

  const { rastro } = item;
  const det = rastro.determinante;
  const nodos = [
    ...rastro.desplazadas.map((d) => ({
      ganador: false,
      declaracion: d,
    })),
    {
      ganador: true,
      declaracion: det,
    },
  ];
  const tieneCredencial =
    contieneCredencialValor(rastro.valor) ||
    nodos.some((n) => contieneCredencialValor(n.declaracion.valor));
  const mostrarValor = (valor: unknown) =>
    !revelado && contieneCredencialValor(valor)
      ? enmascararValorCredencial(valor)
      : formatearValor(valor);

  const explicarRegla = (regla: string) => motivoReglas[regla] ?? regla.replaceAll("-", " ");

  return (
    <div
      className="drawer-backdrop"
      id="drawer-backdrop"
      onClick={(ev) => {
        if (ev.target === ev.currentTarget) alCerrar();
      }}
    >
      <aside className="drawer" role="dialog" aria-label={`Procedencia de ${item.clave}`}>
        <div className="drawer__head">
          <div>
            <div className="drawer__meta">
              {nombreCortoProyecto(proyecto)} · agente {agente}
            </div>
            <h2 className="mono drawer__title">{item.clave}</h2>
          </div>
          <button type="button" className="btn btn--ghost" onClick={alCerrar} aria-label="Cerrar panel">
            Esc · Cerrar
          </button>
        </div>

        <div className="drawer__body">
          <div>
            <div className="section-label">Valor vigente</div>
            <div className="secret-value">
              <span className="drawer__value">{mostrarValor(rastro.valor)}</span>
              {tieneCredencial ? (
                <>
                  <Badge variante="warn">Posible credencial</Badge>
                  <button
                    type="button"
                    className="btn btn--secondary btn--xs"
                    onClick={() => setRevelado((prev) => !prev)}
                  >
                    {revelado ? "Ocultar" : "Revelar"}
                  </button>
                </>
              ) : null}
            </div>
            <p className="drawer__note">{explicarRegla(rastro.motivo)}</p>
          </div>

          <div>
            <div className="section-label">Cadena de precedencia (de base a determinante)</div>
            <div className="stack-chain">
              {nodos.map((nodo, idx) => {
                const { declaracion } = nodo;
                const viaLabel = etiquetaVia(declaracion.via, declaracion.origen.tipo);
                const href = vscodeHref(declaracion.referencia, declaracion.localizacion);
                const ubicacion = textoCortoUbicacion(declaracion.referencia, proyecto, declaracion.localizacion);
                return (
                  <div key={`${idx}-${declaracion.regla}-${viaLabel}`} className={`stack-node ${nodo.ganador ? "stack-node--winner" : ""}`}>
                    <span className="stack-node__dot" />
                    <div className="stack-card">
                      <div className="stack-card__head">
                        <strong className="mono">{mostrarValor(declaracion.valor)}</strong>
                        <Badge variante={nodo.ganador ? "accent" : "neutral"}>
                          {nodo.ganador ? "Prevalece" : "Anulada"} · {viaLabel}
                        </Badge>
                      </div>
                      <div className="stack-card__loc">
                        {href ? (
                          <a href={href} className="mono" title={declaracion.referencia ?? undefined}>
                            {ubicacion}
                          </a>
                        ) : (
                          <span className="cell-muted mono">{declaracion.origen.tipo === "implicito" ? "Valor de fábrica" : ubicacion}</span>
                        )}
                      </div>
                      <div className="stack-card__note">{explicarRegla(declaracion.regla)}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
