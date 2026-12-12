import { describe, expect, test } from "bun:test";
import { errorObservacionNoDisponible } from "../aplicacion/observacion";
import { crearGestorEventos, type ObservarProyectoWeb } from "./eventos";

function solicitud(controlador = new AbortController()): Request {
  return new Request("http://127.0.0.1/api/v1/eventos?proyecto=/p", { signal: controlador.signal });
}

describe("H-2 (X-04) tope de conexiones SSE simultáneas", () => {
  test("admite 8 conexiones, rechaza la novena con 503 y libera el lugar y el observador al cerrar una", async () => {
    const gestor = crearGestorEventos(0);
    let abiertos = 0;
    let cerrados = 0;
    const observar: ObservarProyectoWeb = () => {
      abiertos++;
      return { exito: true, valor: { cerrar: () => { cerrados++; } } };
    };
    try {
      const controladores = Array.from({ length: 8 }, () => new AbortController());
      for (const controlador of controladores) {
        expect(gestor.responderEventosSse(solicitud(controlador), "/p", observar).status).toBe(200);
      }
      expect(abiertos).toBe(8);

      const novena = gestor.responderEventosSse(solicitud(), "/p", observar);
      expect(novena.status).toBe(503);
      expect(novena.headers.get("content-type")).toBe("application/json; charset=utf-8");
      expect(await novena.json()).toMatchObject({ esquema: 2, error: { codigo: "servicio-no-disponible" } });
      expect(abiertos).toBe(8);

      controladores[0]!.abort();
      expect(cerrados).toBe(1);
      expect(gestor.responderEventosSse(solicitud(), "/p", observar).status).toBe(200);
      expect(abiertos).toBe(9);
      expect(gestor.responderEventosSse(solicitud(), "/p", observar).status).toBe(503);
    } finally {
      gestor.cerrarTodos();
    }
    expect(cerrados).toBe(9);
  });
});

describe("H-11 (K-13) eventos sin observador", () => {
  test("responde 503 en lugar de emitir conectado cuando el servicio no tiene observador", async () => {
    const gestor = crearGestorEventos(0);
    const res = gestor.responderEventosSse(solicitud(), "/p", () => ({ exito: false, error: errorObservacionNoDisponible }));
    expect(res.status).toBe(503);
    expect(res.headers.get("content-type")).toBe("application/json; charset=utf-8");
    const cuerpo = await res.text();
    expect(cuerpo).not.toContain("conectado");
    expect(JSON.parse(cuerpo)).toMatchObject({ esquema: 2, error: { codigo: "servicio-no-disponible" } });
  });
});
