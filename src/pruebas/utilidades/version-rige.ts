import { versionRige } from "../../paquetes/rige/aplicacion/respuestas";

// Única diferencia admitida entre la salida actual y la de un ejecutable o captura anterior:
// el literal JSON `"versionRige":"<actual>"`. Se reemplaza por la versión de la referencia
// (1.0.0 por defecto) y no se toca ningún otro byte.
export function normalizarVersionRige<T extends string | Buffer>(salida: T, referencia = "1.0.0"): T {
  const marcaActual = `"versionRige":"${versionRige}"`;
  const marcaReferencia = `"versionRige":"${referencia}"`;
  if (typeof salida === "string") return salida.replaceAll(marcaActual, marcaReferencia) as T;
  const texto = salida.toString("utf8");
  return (texto.includes(marcaActual) ? Buffer.from(texto.replaceAll(marcaActual, marcaReferencia), "utf8") : salida) as T;
}
