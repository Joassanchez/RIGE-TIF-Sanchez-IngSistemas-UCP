import type { Adaptador, ContextoConsulta } from "../../paquetes/rige/dominio/contrato/adaptador";
import type { EntornoLectura } from "../../paquetes/rige/dominio/contrato/entorno";
import { resolver as resolverNucleo } from "../../paquetes/rige/dominio/resolucion/resolver";

/** Ensamblado de prueba: prepara explicitamente el contexto antes del motor. */
export function resolver(adaptador: Adaptador, proyecto: string, entorno: EntornoLectura, contexto?: ContextoConsulta) {
  const preparado = contexto ? { exito: true as const, valor: contexto } : adaptador.contexto(proyecto, entorno);
  return preparado.exito ? resolverNucleo(adaptador, proyecto, entorno, preparado.valor) : preparado;
}
