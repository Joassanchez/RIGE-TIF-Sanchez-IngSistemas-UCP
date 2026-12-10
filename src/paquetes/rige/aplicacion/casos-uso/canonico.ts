export const compararTexto = (a: string, b: string): number => (a === b ? 0 : a < b ? -1 : 1);

/** Serialización JSON canónica: objetos ordenados por clave y arreglos en orden. */
export function serializarCanonico(valor: unknown): string {
  if (Array.isArray(valor)) {
    return `[${valor.map((elemento: unknown) => (elemento === undefined ? "null" : serializarCanonico(elemento))).join(",")}]`;
  }
  if (valor !== null && typeof valor === "object") {
    const registro = valor as Record<string, unknown>;
    return `{${Object.keys(registro)
      .sort(compararTexto)
      .filter(clave => registro[clave] !== undefined)
      .map(clave => `${JSON.stringify(clave)}:${serializarCanonico(registro[clave])}`)
      .join(",")}}`;
  }
  return JSON.stringify(valor);
}
