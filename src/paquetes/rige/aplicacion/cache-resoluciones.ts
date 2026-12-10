import type { Resultado } from "@rige/nucleo/resultado";
import type { ErrorUso, ProyectoReciente, PuertoResoluciones, ResolucionGuardada, ResumenResolucion } from "./puertos/resoluciones";
import { limitesPorDefecto } from "./limites";

/**
 * Caché LRU en memoria para resoluciones guardadas (inmutables por triggers SQLite).
 * Nunca cachea errores ni listados mutables entre análisis.
 */
export function conCacheResoluciones(
  repositorio: PuertoResoluciones,
  maxEntradas = limitesPorDefecto.maxCacheResoluciones,
): PuertoResoluciones {
  const limite = Math.max(0, Math.floor(maxEntradas));
  const cache = new Map<number, ResolucionGuardada>();

  return {
    guardar(resolucion, instante) {
      return repositorio.guardar(resolucion, instante);
    },
    leer(id): Resultado<ResolucionGuardada, ErrorUso> {
      if (limite > 0) {
        const hit = cache.get(id);
        if (hit !== undefined) {
          cache.delete(id);
          cache.set(id, hit);
          return { exito: true, valor: hit };
        }
      }
      const resultado = repositorio.leer(id);
      if (resultado.exito && limite > 0) {
        if (cache.size >= limite) {
          const masAntiguo = cache.keys().next().value;
          if (masAntiguo !== undefined) cache.delete(masAntiguo);
        }
        cache.set(id, resultado.valor);
      }
      return resultado;
    },
    listar(proyecto): Resultado<readonly ResumenResolucion[], ErrorUso> {
      return repositorio.listar(proyecto);
    },
    listarProyectosRecientes(): Resultado<readonly ProyectoReciente[], ErrorUso> {
      return repositorio.listarProyectosRecientes();
    },
  };
}
