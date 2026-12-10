import { useEffect, useRef, type ChangeEvent } from "react";

/**
 * Enfoca el campo de búsqueda con `/` desde fuera de los controles de entrada
 * y absorbe el carácter `/` si el entorno de automatización lo inserta tras `keydown`.
 */
export function usarFocoSlash(alCambiar: (valor: string) => void) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const pendienteRef = useRef<{ readonly antes: string; readonly expira: number } | null>(null);

  useEffect(() => {
    const manejarKeyDown = (ev: KeyboardEvent) => {
      if (
        ev.key === "/" &&
        !ev.ctrlKey &&
        !ev.metaKey &&
        !ev.altKey &&
        !["INPUT", "TEXTAREA", "SELECT"].includes((document.activeElement as HTMLElement | null)?.tagName ?? "")
      ) {
        ev.preventDefault();
        ev.stopPropagation();
        pendienteRef.current = {
          antes: inputRef.current?.value ?? "",
          expira: performance.now() + 120,
        };
        inputRef.current?.focus();
      }
    };
    const manejarKeyUp = (ev: KeyboardEvent) => {
      if (ev.key === "/") {
        pendienteRef.current = null;
      }
    };
    window.addEventListener("keydown", manejarKeyDown);
    window.addEventListener("keyup", manejarKeyUp);
    return () => {
      window.removeEventListener("keydown", manejarKeyDown);
      window.removeEventListener("keyup", manejarKeyUp);
    };
  }, []);

  const manejarCambio = (ev: ChangeEvent<HTMLInputElement>) => {
    const pendiente = pendienteRef.current;
    let valor = ev.target.value;
    if (pendiente && performance.now() <= pendiente.expira) {
      pendienteRef.current = null;
      if (valor === `${pendiente.antes}/`) {
        valor = pendiente.antes;
      } else if (valor.startsWith("/")) {
        valor = valor.slice(1);
      }
    }
    alCambiar(valor);
  };

  return { inputRef, manejarCambio };
}
