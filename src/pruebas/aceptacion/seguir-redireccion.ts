import { expect } from "bun:test";
import { solicitarLocal, type SolicitudLocal, type RespuestaLocal } from "../utilidades/cliente-http-local";

// Las altas conservan su 303 observable; las rutas migradas se siguen hasta su vista.
export async function solicitarPaginaLocal(solicitud: SolicitudLocal): Promise<RespuestaLocal> {
  let actual = solicitud;
  for (let paso = 0; paso < 4; paso++) {
    const respuesta = await solicitarLocal(actual);
    if (respuesta.estado !== 303 || actual.ruta.startsWith("/resolver?")) return respuesta;
    expect(respuesta.estado).toBe(303);
    expect(respuesta.cuerpo).not.toContain('id="respuesta"');
    expect(typeof respuesta.cabeceras.location).toBe("string");
    const destino = String(respuesta.cabeceras.location);
    expect(destino.startsWith("/resoluciones/")).toBe(true);
    actual = { ...actual, ruta: destino };
  }
  throw new Error("Ciclo de redirecciones en una ruta migrada");
}

export interface RespuestaJsonLocal<T = unknown> extends RespuestaLocal {
  datos: T;
}

function intentarParsearJson<T>(texto: string): T {
  if (!texto.trim()) return undefined as unknown as T;
  try {
    return JSON.parse(texto) as T;
  } catch {
    return undefined as unknown as T;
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
