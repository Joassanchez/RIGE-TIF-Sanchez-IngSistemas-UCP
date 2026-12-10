import type { RespuestaValores } from "./contrato-generado";
import type { SobreAlmacen } from "./sobre";

export interface RespuestaConsulta {
  readonly respuesta: RespuestaValores;
  readonly sobre: SobreAlmacen;
}
