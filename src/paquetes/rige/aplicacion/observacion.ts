import type { Resultado } from "../dominio/resultado";
import type { DependenciasAnalisis } from "./analisis";
import { consultarEntradas } from "./diagnostico";
import type { ErrorUso } from "./errores";
import type { CambioDisco, PuertoObservador, SuscripcionObservador } from "./puertos";

export type CambioObservado = CambioDisco;
export type SuscripcionProyecto = SuscripcionObservador;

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
  for (const via of entradas.valor.vias ?? []) {
    if (via.via !== "proyecto") continue;
    for (const revisado of via.revisados) {
      rutasVigilar.add(revisado);
    }
  }
  return { exito: true, valor: observador.observar([...rutasVigilar], alCambiar) };
}
