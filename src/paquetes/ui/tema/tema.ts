import { useCallback, useEffect, useState } from "react";

export type Tema = "claro" | "oscuro";

const CLAVE_TEMA = "rige-tema";

export function temaInicial(): Tema {
  try {
    const guardado = localStorage.getItem(CLAVE_TEMA);
    if (guardado === "claro" || guardado === "oscuro") return guardado;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
      return "oscuro";
    }
  } catch {
    /* Almacenamiento local bloqueado */
  }
  return "claro";
}

export function aplicarTema(tema: Tema): void {
  if (typeof document !== "undefined") {
    if (tema === "oscuro") {
      document.documentElement.setAttribute("data-tema", "oscuro");
    } else {
      document.documentElement.removeAttribute("data-tema");
    }
  }
  try {
    localStorage.setItem(CLAVE_TEMA, tema);
  } catch {
    /* Almacenamiento local bloqueado */
  }
}

export function usarTema(): readonly [Tema, (nuevo: Tema) => void] {
  const [tema, setTema] = useState<Tema>(() => temaInicial());

  useEffect(() => {
    aplicarTema(tema);
  }, [tema]);

  const cambiar = useCallback((nuevo: Tema) => {
    setTema(nuevo);
  }, []);

  return [tema, cambiar] as const;
}
