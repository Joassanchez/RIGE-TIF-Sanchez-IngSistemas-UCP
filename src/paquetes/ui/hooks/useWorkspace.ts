import { useCallback, useEffect, useState } from "react";
import type {
  RespuestaEntradas,
  RespuestaHallazgos,
  RespuestaProyectosRecientes,
} from "@rige/contratos/salidas";
import {
  obtenerCredenciales,
  obtenerEntradas,
  obtenerHallazgos,
  obtenerRecientes,
  obtenerResumenResolucion,
  type ErrorApi,
  type RespuestaCredenciales,
  type ResumenResolucionApi,
} from "../api/cliente";

export function useWorkspace(modo: "inicio" | "workspace", analisisId: number) {
  const [recientes, setRecientes] = useState<RespuestaProyectosRecientes["proyectos"]>([]);
  const [resumen, setResumen] = useState<ResumenResolucionApi | null>(null);
  const [errorResumen, setErrorResumen] = useState<ErrorApi | null>(null);
  const [cargandoResumen, setCargandoResumen] = useState(false);

  const [entradas, setEntradas] = useState<RespuestaEntradas | null>(null);
  const [errorEntradas, setErrorEntradas] = useState<ErrorApi | null>(null);
  const [cargandoEntradas, setCargandoEntradas] = useState(false);

  const [hallazgos, setHallazgos] = useState<RespuestaHallazgos | null>(null);
  const [errorHallazgos, setErrorHallazgos] = useState<ErrorApi | null>(null);
  const [cargandoHallazgos, setCargandoHallazgos] = useState(false);

  const [credenciales, setCredenciales] = useState<RespuestaCredenciales | null>(null);
  const [errorCredenciales, setErrorCredenciales] = useState<ErrorApi | null>(null);
  const [revisionDisco, setRevisionDisco] = useState(0);

  const limpiarDatosProyecto = useCallback(() => {
    setEntradas(null);
    setHallazgos(null);
    setCredenciales(null);
    setErrorEntradas(null);
    setErrorHallazgos(null);
    setErrorCredenciales(null);
    setCargandoEntradas(false);
    setCargandoHallazgos(false);
  }, []);

  const recargarWorkspace = useCallback(() => {
    setRevisionDisco((n) => n + 1);
  }, []);

  useEffect(() => {
    if (modo !== "workspace" || !analisisId) {
      setResumen(null);
      setErrorResumen(null);
      setCargandoResumen(false);
      limpiarDatosProyecto();
      return undefined;
    }
    const controller = new AbortController();
    setResumen(null);
    limpiarDatosProyecto();
    setCargandoResumen(true);
    setErrorResumen(null);

    Promise.all([
      obtenerResumenResolucion(analisisId, controller.signal),
      obtenerRecientes(controller.signal),
    ])
      .then(([resRes, resRec]) => {
        if (controller.signal.aborted) return;
        if (resRec.ok) setRecientes(resRec.valor.proyectos);
        if (!resRes.ok) {
          setErrorResumen(resRes.error);
          setResumen(null);
        } else {
          setResumen(resRes.valor);
        }
        setCargandoResumen(false);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setCargandoResumen(false);
      });

    return () => controller.abort();
  }, [analisisId, limpiarDatosProyecto, modo]);

  const proyectoUrl = resumen?.agentes.proyecto;
  useEffect(() => {
    if (!proyectoUrl) {
      limpiarDatosProyecto();
      return undefined;
    }
    const controller = new AbortController();
    setCargandoEntradas(true);
    setCargandoHallazgos(true);
    setErrorEntradas(null);
    setErrorHallazgos(null);
    setErrorCredenciales(null);

    Promise.all([
      obtenerEntradas(proyectoUrl, controller.signal),
      obtenerHallazgos(proyectoUrl, controller.signal),
      obtenerCredenciales(proyectoUrl, controller.signal),
    ])
      .then(([resEnt, resHal, resCred]) => {
        if (controller.signal.aborted) return;
        if (resEnt.ok) setEntradas(resEnt.valor);
        else setErrorEntradas(resEnt.error);
        setCargandoEntradas(false);

        if (resHal.ok) setHallazgos(resHal.valor);
        else setErrorHallazgos(resHal.error);
        setCargandoHallazgos(false);

        if (resCred.ok) setCredenciales(resCred.valor);
        else setErrorCredenciales(resCred.error);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setCargandoEntradas(false);
        setCargandoHallazgos(false);
      });

    return () => controller.abort();
  }, [limpiarDatosProyecto, proyectoUrl, revisionDisco]);

  return {
    recientes,
    resumen,
    errorResumen,
    cargandoResumen,
    entradas,
    errorEntradas,
    cargandoEntradas,
    hallazgos,
    errorHallazgos,
    cargandoHallazgos,
    credenciales,
    errorCredenciales,
    proyectoUrl,
    recargarWorkspace,
  };
}
