import { fechaLocal as fechaLocalFormato } from "@rige/contratos/formato";

// Hora local del servidor. Sin reloj implícito ni dependencia del navegador.
export function fechaLocal(instante: string): string {
  return fechaLocalFormato(instante, { estricto: true });
}
