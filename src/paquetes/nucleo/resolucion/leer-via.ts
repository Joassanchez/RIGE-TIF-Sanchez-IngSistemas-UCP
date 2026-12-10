import type { Adaptador, ContextoConsulta, Declaracion, ErrorAnalisis, ViaUbicada } from "../contrato/adaptador";
import type { EntornoLectura } from "../contrato/entorno";
import type { Resultado } from "../resultado";
import type { EntradaLeida } from "./tipos";

interface DatosLectura { readonly entrada: EntradaLeida; readonly huella: string | null }
interface LecturaVia extends DatosLectura { readonly declaraciones: readonly Declaracion[] }
/** Datos ya leidos para que el consumidor decida si continuar ante una ilegible, sin releerla. */
interface ErrorLectura extends ErrorAnalisis { readonly lectura?: DatosLectura }

function lecturaControlada(error: unknown): boolean {
  return typeof error === "object" && error !== null && "codigoLectura" in error
    && (error.codigoLectura === "inaccesible" || error.codigoLectura === "tamano-excedido");
}

export function leerVia<C extends ContextoConsulta>(adaptador: Adaptador<C>, entorno: EntornoLectura, via: ViaUbicada,
  orden: number, contexto: C): Resultado<LecturaVia, ErrorLectura> {
  const referencia = via.referencia.replaceAll("\\", "/");
  let archivo = null;
  if (via.condicion === "observada") {
    try {
      archivo = entorno.leer(via.referencia);
    } catch (error) {
      if (!lecturaControlada(error)) throw error;
      const entrada: EntradaLeida = { orden, via: via.via, referencia, condicion: via.condicion, resumen: null };
      const mensaje = error instanceof Error ? error.message : `La entrada ${referencia} no se puede leer (1:1).`;
      return {
        exito: false,
        error: {
          categoria: "uso",
          codigo: "entrada-ilegible",
          ilegible: { posicion: { linea: 1, columna: 1 }, consecuencia: "falla" },
          mensaje,
          lectura: { entrada, huella: null },
        },
      };
    }
  }
  const texto = archivo?.texto ?? (via.condicion === "definida" ? entorno.variable(via.referencia)! : "");
  const entrada: EntradaLeida = { orden, via: via.via, referencia,
    condicion: via.condicion, resumen: archivo?.resumen ?? null };
  const huella = archivo?.resumen ?? (via.constituyeEntrada ? entorno.resumir(texto) : null);
  if (via.condicion === "no_observada") return { exito: true, valor: { entrada, huella, declaraciones: [] } };
  const lectura = adaptador.leer(via, texto, entorno, contexto);
  if (lectura.exito) return { exito: true, valor: { entrada, huella, declaraciones: lectura.valor } };
  return lectura.error.ilegible ? { exito: false, error: { ...lectura.error, lectura: { entrada, huella } } } : lectura;
}
