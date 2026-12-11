import { useCallback, useEffect, useRef, useState } from "react";
import {
  analizarProyecto,
  suscribirCambiosDisco,
  type EventoCambioDisco,
} from "../api/cliente";

interface OpcionesObservadorDisco {
  readonly modo: "inicio" | "workspace";
  readonly proyectoUrl: string | undefined;
  readonly resumenId: number | undefined;
  readonly onAbrirAnalisis: (id: number, mensaje?: string) => void;
  readonly onNotificar: (mensaje: string) => void;
}

export function useObservadorDisco({
  modo,
  proyectoUrl,
  resumenId,
  onAbrirAnalisis,
  onNotificar,
}: OpcionesObservadorDisco) {
  const [cambioDisco, setCambioDisco] = useState<EventoCambioDisco | null>(null);
  const [reanalizandoWatch, setReanalizandoWatch] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const limpiarCambioDisco = useCallback(() => {
    setCambioDisco(null);
  }, []);

  useEffect(() => {
    setCambioDisco(null);
    if (modo !== "workspace" || !proyectoUrl) return undefined;
    const desuscribir = suscribirCambiosDisco(proyectoUrl, (evento) => {
      setCambioDisco(evento);
    });
    return () => {
      desuscribir();
      abortRef.current?.abort();
      abortRef.current = null;
      setReanalizandoWatch(false);
    };
  }, [modo, proyectoUrl]);

  const reanalizarDesdeWatch = useCallback(async () => {
    if (!proyectoUrl || reanalizandoWatch) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setReanalizandoWatch(true);
    try {
      const res = await analizarProyecto(proyectoUrl, undefined, controller.signal);
      if (controller.signal.aborted) return;
      setReanalizandoWatch(false);
      if (!res.ok) {
        onNotificar(res.error.mensaje);
        return;
      }
      setCambioDisco(null);
      onAbrirAnalisis(
        res.valor.id,
        res.valor.id === resumenId ? "Sin cambios efectivos en disco" : `Nuevo análisis #${res.valor.id}`,
      );
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      if (!controller.signal.aborted) setReanalizandoWatch(false);
    }
  }, [onAbrirAnalisis, onNotificar, proyectoUrl, reanalizandoWatch, resumenId]);

  return {
    cambioDisco,
    reanalizandoWatch,
    limpiarCambioDisco,
    reanalizarDesdeWatch,
  };
}
