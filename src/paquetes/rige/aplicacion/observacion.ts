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

export const codigoObservacionNoDisponible = "servicio-no-disponible";

/** El servicio no tiene observador: la interfaz lo informa en lugar de simular una suscripción. */
export const errorObservacionNoDisponible: ErrorUso = {
  codigo: codigoObservacionNoDisponible,
  mensaje: "La observación de cambios en disco no está habilitada.",
};

/** Un revisado es una ruta de archivo o directorio; los nombres de variables de entorno no se vigilan. */
function esRutaRevisada(revisado: string): boolean {
  return revisado.includes("/") || revisado.includes("\\");
}

export function observarProyecto(
  dependencias: Omit<DependenciasAnalisis, "resolucion">,
  observador: PuertoObservador | undefined,
  proyecto: string,
  alCambiar: (cambio: CambioObservado) => void,
): Resultado<SuscripcionProyecto, ErrorUso> {
  if (!observador) return { exito: false, error: errorObservacionNoDisponible };
  const entradas = consultarEntradas(dependencias, proyecto);
  if (!entradas.exito) return entradas;
  const rutasVigilar = new Set<string>();
  for (const entrada of entradas.valor.entradas) {
    if (entrada.condicion === "observada") rutasVigilar.add(entrada.referencia);
  }
  // Todas las vías de archivo observables (global, proyecto, .opencode, variable de configuración,
  // Markdown, administrada): crear un archivo ausente en cualquiera de ellas también produce el aviso.
  for (const via of entradas.valor.vias ?? []) {
    if (via.estado === "no_observada") continue;
    for (const revisado of via.revisados) {
      if (esRutaRevisada(revisado)) rutasVigilar.add(revisado);
    }
  }
  return { exito: true, valor: observador.observar([...rutasVigilar], alCambiar) };
}
