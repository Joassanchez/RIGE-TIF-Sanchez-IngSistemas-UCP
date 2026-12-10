import type { Resultado } from "@rige/nucleo/resultado";
import type { ErrorUso } from "../errores";
import type { PuertoObservador } from "../puertos/observador";
import type { DependenciasAnalisis } from "./analizar-proyecto";
import { consultarEntradas } from "./consultar-entradas";

export interface CambioObservado {
  readonly ruta: string;
  readonly archivo: string;
  readonly instante: string;
}

export interface SuscripcionProyecto {
  cerrar(): void;
}

export type ObservarProyecto = (
  proyecto: string,
  alCambiar: (cambio: CambioObservado) => void,
) => Resultado<SuscripcionProyecto, ErrorUso>;

export function observarProyecto(
  dependencias: Omit<DependenciasAnalisis, "resolucion">,
  observador: PuertoObservador | undefined,
  proyecto: string,
  alCambiar: (cambio: CambioObservado) => void,
): Resultado<SuscripcionProyecto, ErrorUso> {
  const entradas = consultarEntradas(dependencias, proyecto);
  if (!entradas.exito) return entradas;
  if (!observador) {
    return { exito: true, valor: { cerrar: () => {} } };
  }
  const rutasVigilar = new Set<string>();
  for (const entrada of entradas.valor.entradas) {
    if (entrada.condicion === "observada") rutasVigilar.add(entrada.referencia);
  }
  rutasVigilar.add(dependencias.entorno.unir(entradas.valor.proyecto, "opencode.json"));
  rutasVigilar.add(dependencias.entorno.unir(entradas.valor.proyecto, "opencode.jsonc"));
  return { exito: true, valor: observador.observar([...rutasVigilar], alCambiar) };
}
