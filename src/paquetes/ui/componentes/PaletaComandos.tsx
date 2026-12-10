import { useEffect, useRef, useState } from "react";
import { Badge } from "./Badge";

export interface ElementoComando {
  readonly id: string;
  readonly tipo: string;
  readonly titulo: string;
  readonly sub: string;
  readonly ejecutar: () => void;
}

export function PaletaComandos({
  abierta,
  elementos,
  alCerrar,
}: {
  readonly abierta: boolean;
  readonly elementos: readonly ElementoComando[];
  readonly alCerrar: () => void;
}) {
  const [busqueda, setBusqueda] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (abierta) {
      setBusqueda("");
      const timer = setTimeout(() => inputRef.current?.focus(), 0);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [abierta]);

  if (!abierta) return null;

  const q = busqueda.trim().toLowerCase();
  const filtrados = elementos
    .filter((item) => !q || `${item.tipo} ${item.titulo} ${item.sub}`.toLowerCase().includes(q))
    .slice(0, 12);

  return (
    <div
      className="modal-backdrop"
      id="cmdk-backdrop"
      onClick={(ev) => {
        if (ev.target === ev.currentTarget) alCerrar();
      }}
    >
      <div className="cmdk" role="dialog" aria-label="Paleta rápida">
        <input
          ref={inputRef}
          className="cmdk__input"
          id="cmdk-input"
          type="text"
          placeholder="Saltar a vista, agente, clave o proyecto..."
          value={busqueda}
          onChange={(ev) => setBusqueda(ev.target.value)}
        />
        <div className="cmdk__list">
          {filtrados.length === 0 ? (
            <div className="cell-center">Sin coincidencias para "{busqueda}".</div>
          ) : (
            filtrados.map((item) => (
              <button
                key={item.id}
                type="button"
                className="cmdk__item"
                onClick={() => {
                  item.ejecutar();
                  alCerrar();
                }}
              >
                <span>
                  <strong>{item.titulo}</strong>
                  <span className="cmdk__sub">{item.sub}</span>
                </span>
                <Badge>{item.tipo}</Badge>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
