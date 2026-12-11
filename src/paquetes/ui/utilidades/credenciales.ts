import { contieneCredencialValor, sanitizarValorCredencial } from "@rige/contratos/credenciales";
import { formatearValor } from "./formato";

export { contieneCredencialValor };

export function enmascararValorCredencial(valor: unknown): string {
  return formatearValor(sanitizarValorCredencial(valor));
}
