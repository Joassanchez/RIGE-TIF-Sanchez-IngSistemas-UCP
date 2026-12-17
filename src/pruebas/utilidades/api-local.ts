import { solicitarLocal, type RespuestaLocal } from "./cliente-http-local";

export interface RespuestaJsonLocal<T = unknown> extends RespuestaLocal {
  datos: T;
}

/** Cuerpo vacío: sin datos. Cuerpo no vacío que no es JSON: falla visible. */
export function intentarParsearJson<T>(texto: string): T {
  if (!texto.trim()) return undefined as unknown as T;
  try {
    return JSON.parse(texto) as T;
  } catch (falla) {
    throw new Error(`El cuerpo de la respuesta no es JSON válido: ${texto.slice(0, 200)}`, { cause: falla });
  }
}

export async function solicitarJsonLocal<T = unknown>(
  puerto: number,
  ruta: string,
  cabeceras?: Record<string, string>,
): Promise<RespuestaJsonLocal<T>> {
  const respuesta = await solicitarLocal({
    host: "127.0.0.1",
    puerto,
    ruta,
    ...(cabeceras === undefined ? {} : { cabeceras }),
  });
  return { ...respuesta, datos: intentarParsearJson<T>(respuesta.cuerpo) };
}

export async function analizarPorApi(
  puerto: number,
  proyecto: string,
  agente?: string,
  cabeceras?: Record<string, string>,
): Promise<RespuestaJsonLocal<{ esquema: number; id?: number; error?: { codigo: string; mensaje: string } }>> {
  const cuerpo = JSON.stringify(agente !== undefined ? { proyecto, agente } : { proyecto });
  const respuesta = await solicitarLocal({
    host: "127.0.0.1",
    puerto,
    ruta: "/api/v1/resoluciones",
    metodo: "POST",
    cabeceras: {
      origin: `http://127.0.0.1:${puerto}`,
      "content-type": "application/json",
      ...cabeceras,
    },
    cuerpo,
  });
  return { ...respuesta, datos: intentarParsearJson(respuesta.cuerpo) };
}
