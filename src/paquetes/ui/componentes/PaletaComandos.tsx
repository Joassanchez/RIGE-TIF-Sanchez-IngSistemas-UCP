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
  const [indiceActivo, setIndiceActivo] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (abierta) {
      setBusqueda("");
      setIndiceActivo(0);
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
  const activoSeguro = filtrados.length === 0 ? 0 : Math.min(indiceActivo, filtrados.length - 1);

  return (
    <div
      className="modal-backdrop"
      id="cmdk-backdrop"
      onClick={(ev) => {
        if (ev.target === ev.currentTarget) alCerrar();
      }}
    >
      <div className="cmdk" role="dialog" aria-modal="true" aria-label="Paleta rápida">
        <input
          ref={inputRef}
          className="cmdk__input"
          id="cmdk-input"
          type="text"
          placeholder="Saltar a vista, agente, clave o proyecto..."
          value={busqueda}
          onChange={(ev) => {
            setBusqueda(ev.target.value);
            setIndiceActivo(0);
          }}
          onKeyDown={(ev) => {
            if (filtrados.length === 0) return;
            if (ev.key === "ArrowDown") {
              ev.preventDefault();
              setIndiceActivo((prev) => (prev + 1) % filtrados.length);
            } else if (ev.key === "ArrowUp") {
              ev.preventDefault();
              setIndiceActivo((prev) => (prev - 1 + filtrados.length) % filtrados.length);
            } else if (ev.key === "Enter") {
              const elegido = filtrados[activoSeguro];
              if (elegido) {
                ev.preventDefault();
                elegido.ejecutar();
                alCerrar();
              }
            }
          }}
        />
        <div className="cmdk__list" role="listbox" aria-label="Resultados rápidos">
          {filtrados.length === 0 ? (
            <div className="cell-center">Sin coincidencias para "{busqueda}".</div>
          ) : (
            filtrados.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activoSeguro}
                className="cmdk__item"
                onMouseEnter={() => setIndiceActivo(idx)}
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
