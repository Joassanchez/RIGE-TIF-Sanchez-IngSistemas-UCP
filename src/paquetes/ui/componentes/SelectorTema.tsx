import type { Tema } from "../tema/tema";

const opcionesTema: readonly (readonly [Tema, string])[] = [
  ["claro", "Claro"],
  ["oscuro", "Oscuro"],
];

export function SelectorTema({
  tema,
  alCambiar,
}: {
  readonly tema: Tema;
  readonly alCambiar: (nuevo: Tema) => void;
}) {
  return (
    <div className="theme-switch" role="group" aria-label="Tema visual">
      {opcionesTema.map(([id, etiqueta]) => (
        <button
          key={id}
          type="button"
          aria-pressed={tema === id}
          onClick={() => alCambiar(id)}
        >
          {etiqueta}
        </button>
      ))}
    </div>
  );
}
