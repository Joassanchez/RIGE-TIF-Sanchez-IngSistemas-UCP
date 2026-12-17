import { describe, expect, spyOn, test } from "bun:test";
import { errorAlmacenSinEsquema } from "../aplicacion/errores";
import type { ConsultarEstado } from "../aplicacion/historial";
import { versionRige, type RespuestaEstadoEsquema } from "../aplicacion/respuestas";
import { solicitarLocal } from "../../../pruebas/utilidades/cliente-http-local";
import { crearGestorEventos } from "./eventos";
import { crearManejador, iniciarServidor, type CasosWeb, type PresentacionWeb } from "./servidor";

const presentacion = (): PresentacionWeb => ({ versionHerramienta: "1.18.25", gestorEventos: crearGestorEventos(0) });

const respuesta: RespuestaEstadoEsquema = {
  esquema: 2,
  versionRige,
  almacen: { ruta: "/temporal/rige.db", versionEsquema: 1 },
};

function casosEstado(consultarEstado: ConsultarEstado): CasosWeb {
  return {
    consultarEstado,
    consultarReglas: () => { throw new Error("No consultar reglas en pruebas de estado"); },
    consultarHallazgos: () => { throw new Error("No consultar hallazgos en pruebas de estado"); },
    compararResoluciones: () => { throw new Error("No comparar en pruebas de estado"); },
    consultarProyectosRecientes: () => ({ exito: true, valor: { esquema: 2, proyectos: [] } }),
    resolverProyecto: () => { throw new Error("No resolver en pruebas de estado"); },
    consultarPermiso: () => { throw new Error("No consultar permisos en pruebas de estado"); },
    consultarEntradas: () => { throw new Error("No consultar entradas en este doble"); },
    consultarAgentes: () => { throw new Error("No consultar agentes en pruebas de estado"); },
    consultarResolucion: () => { throw new Error("No consultar resoluciones en pruebas de estado"); },
    consultarResumenResolucion: () => { throw new Error("No consultar resumen en pruebas de estado"); },
  };
}
const manejarEstado = (puerto: number, consultar: ConsultarEstado) =>
  crearManejador(puerto, casosEstado(consultar), presentacion());
const iniciarEstado = (puerto: number, consultar: ConsultarEstado) =>
  iniciarServidor(puerto, casosEstado(consultar), {
    versionHerramienta: "1.18.25",
  });

describe("T5-13 R-4 borde", () => {
  test("/api/v1/resoluciones/:id/reglas rechaza Host ausente y sitios ajenos antes de llamar a aplicacion", async () => {
    let consultas = 0;
    const noConsultar = (): never => {
      consultas++;
      throw new Error("No consultar");
    };
    const manejar = crearManejador(
      12345,
      { ...casosEstado(noConsultar), consultarReglas: noConsultar },
      presentacion(),
    );
    for (const headers of [
      {},
      { Host: "ajeno" },
      ...["cross-site", "same-site", "otro"].map(s => ({ Host: "localhost:12345", "Sec-Fetch-Site": s })),
    ]) {
      const r = await manejar(new Request("http://127.0.0.1/api/v1/resoluciones/1/reglas?agente=build", { headers }));
      expect(r.status).toBe(403);
      expect(await r.text()).not.toContain("rige.db");
    }
    expect(consultas).toBe(0);
  });
});

describe("W-11", () => {
  test("POST /api/v1/resoluciones valida entrada, propaga errores JSON y devuelve Location", async () => {
    const solicitudes: string[] = [];
    const casos: CasosWeb = {
      ...casosEstado(() => ({ exito: true, valor: respuesta })),
      resolverProyecto: (proyecto: string) => {
        solicitudes.push(proyecto);
        return proyecto === "malo"
          ? {
              exito: false as const,
              error: { codigo: "contenido-no-soportado" as const, mensaje: 'Contenido <script> "privado"' },
            }
          : { exito: true as const, valor: { id: 7 } };
      },
      consultarResolucion: () => { throw new Error("No consultar durante el alta"); },
    };
    const manejar = crearManejador(12345, casos, presentacion());
    const post = (body: string) =>
      manejar(
        new Request("http://127.0.0.1/api/v1/resoluciones", {
          method: "POST",
          headers: {
            Host: "127.0.0.1:12345",
            Origin: "http://127.0.0.1:12345",
            "Content-Type": "application/json",
          },
          body,
        }),
      );
    for (const invalido of ["", "{", JSON.stringify({ proyecto: "" }), JSON.stringify({ proyecto: "/p", agente: " " })]) {
      expect((await post(invalido)).status).toBe(400);
    }
    expect(solicitudes).toEqual([]);

    const fallo = await post(JSON.stringify({ proyecto: "malo", agente: "build" }));
    expect(fallo.status).toBe(422);
    expect(await fallo.json()).toMatchObject({
      esquema: 2,
      error: { codigo: "contenido-no-soportado", mensaje: 'Contenido <script> "privado"' },
    });

    const alta = await post(JSON.stringify({ proyecto: "/proyecto", agente: "a & b" }));
    expect(alta.status).toBe(201);
    expect(alta.headers.get("location")).toBe("/api/v1/resoluciones/7");
    expect(await alta.json()).toEqual({ esquema: 2, id: 7 });
    expect(solicitudes).toEqual(["malo", "/proyecto"]);
  });
});

describe("W-12", () => {
  test("acepta GET SPA /analisis/7 y devuelve error estructurado de API para resoluciones inexistentes", async () => {
    const consultas: [string, string, string][] = [];
    const manejar = crearManejador(
      12345,
      {
        ...casosEstado(() => ({ exito: true, valor: respuesta })),
        consultarResolucion: (id, agente, clave) => {
          consultas.push([id, agente, clave]);
          return { exito: false, error: { codigo: "resolucion-inexistente", mensaje: "No existe la resolución 7 en el almacén." } };
        },
      },
      presentacion(),
    );
    const solicitar = (ruta: string) =>
      manejar(new Request(`http://127.0.0.1${ruta}`, { headers: { Host: "127.0.0.1:12345" } }));

    for (const ruta of ["/analisis/abc", "/analisis/7/otra", "/otra"]) {
      const recibida = await solicitar(ruta);
      expect(recibida.status).toBe(404);
      expect(await recibida.text()).toContain("Página no encontrada");
    }
    expect((await solicitar("/analisis/7")).status).toBe(200);
    expect((await solicitar("/analisis/7/permisos")).status).toBe(200);

    const inexistente = await solicitar("/api/v1/resoluciones/7/agentes/a%20%26%20b?clave=c%20%26%20d");
    expect(inexistente.status).toBe(404);
    expect(await inexistente.json()).toMatchObject({
      esquema: 2,
      error: { codigo: "resolucion-inexistente" },
    });
    expect(consultas).toEqual([["7", "a & b", "c & d"]]);
  });
});

describe("W-4", () => {
  test("GET / sirva la SPA sin consultar almacen y GET /api/v1/estado + /recientes propagan errores", async () => {
    const llamadas: string[] = [];
    const recientes = {
      esquema: 2 as const,
      proyectos: [{ proyecto: '/p & "#', id: 7, instante: "2026-11-10", cantidad: 3 }],
    };
    const casos: CasosWeb = {
      ...casosEstado(() => {
        llamadas.push("estado");
        return { exito: true, valor: respuesta };
      }),
      consultarProyectosRecientes: () => {
        llamadas.push("recientes");
        return { exito: true as const, valor: recientes };
      },
    };
    const solicitar = (ruta = "/") => new Request(`http://127.0.0.1${ruta}`, { headers: { Host: "localhost:12345" } });
    const manejar = crearManejador(12345, casos, presentacion());

    const spa = await manejar(solicitar("/"));
    expect(spa.status).toBe(200);
    expect(await spa.text()).toContain('src="/activos/app.js"');
    expect(llamadas).toEqual([]);

    const apiEstado = await manejar(solicitar("/api/v1/estado"));
    expect(apiEstado.status).toBe(200);
    const jsonEstado = (await apiEstado.json()) as { almacen: Record<string, unknown> };
    expect(jsonEstado.almacen).toEqual({ versionEsquema: 1, disponible: true });
    expect("ruta" in jsonEstado.almacen).toBe(false);

    const apiRecientes = await manejar(solicitar("/api/v1/recientes"));
    expect(apiRecientes.status).toBe(200);
    expect(await apiRecientes.json()).toEqual(recientes);
    expect(llamadas).toEqual(["estado", "recientes"]);

    expect(
      (
        await crearManejador(
          12345,
          { ...casos, consultarProyectosRecientes: () => ({ exito: false, error: errorAlmacenSinEsquema }) },
          presentacion(),
        )(solicitar("/api/v1/recientes"))
      ).status,
    ).toBe(503);

    expect(
      (
        await crearManejador(
          12345,
          { ...casos, consultarEstado: () => { throw new Error("Detalle privado"); } },
          presentacion(),
        )(solicitar("/api/v1/estado"))
      ).status,
    ).toBe(500);
  });
});

describe("T5-14 K-5 borde", () => {
  test("origen y metodo se rechazan antes de comparar, listar recientes o consultar estado", async () => {
    let consultas = 0;
    const no = (): never => {
      consultas++;
      throw new Error("Consulta privada");
    };
    const manejar = crearManejador(
      12345,
      { ...casosEstado(no), compararResoluciones: no, consultarProyectosRecientes: no },
      presentacion(),
    );
    for (const ruta of ["/", "/api/v1/comparar?desde=1&hasta=2", "/api/v1/recientes"]) {
      for (const headers of [
        {},
        { Host: "ajeno" },
        ...["cross-site", "same-site"].map(s => ({ Host: "localhost:12345", "Sec-Fetch-Site": s })),
      ]) {
        const r = await manejar(new Request(`http://localhost${ruta}`, { headers }));
        expect(r.status).toBe(403);
        expect(await r.text()).not.toContain("Consulta privada");
      }
      for (const method of ["POST", "PUT", "DELETE", "HEAD", "OPTIONS"]) {
        const r = await manejar(new Request(`http://localhost${ruta}`, { method, headers: { Host: "localhost:12345" } }));
        expect(r.status).toBe(405);
        expect(r.headers.get("Allow")).toBe("GET");
      }
    }
    expect(consultas).toBe(0);
  });
});

describe("W-5", () => {
  test("traduce solo EADDRINUSE y detener libera el puerto local", () => {
    const escucha = Bun.listen({ hostname: "127.0.0.1", port: 0, socket: { data() {} } });
    const puerto = escucha.port;
    try {
      const ocupado = iniciarEstado(puerto, () => ({ exito: true, valor: respuesta }));
      if (ocupado.exito) ocupado.valor.detener();
      expect(ocupado).toEqual({
        exito: false,
        error: { codigo: "puerto-ocupado", mensaje: expect.stringContaining("RIGE_PUERTO") },
      });
      if (!ocupado.exito) {
        expect(ocupado.error.mensaje).toContain(String(puerto));
        expect(ocupado.error.mensaje).toBe(`El puerto ${puerto} de RIGE_PUERTO no está disponible.`);
      }
    } finally {
      escucha.stop(true);
    }
    const iniciado = iniciarEstado(puerto, () => ({ exito: true, valor: respuesta }));
    expect(iniciado.exito).toBe(true);
    if (!iniciado.exito) throw new Error("No inicio el servidor");
    try {
      expect(iniciado.valor.direccion).toBe(`http://127.0.0.1:${puerto}`);
    } finally {
      iniciado.valor.detener();
    }
    const liberado = Bun.listen({ hostname: "127.0.0.1", port: puerto, socket: { data() {} } });
    liberado.stop(true);
    const falla = Object.assign(new Error("Falla de infraestructura"), { code: "EACCES" });
    const servir = spyOn(Bun, "serve").mockImplementation(() => {
      throw falla;
    });
    try {
      expect(() => iniciarEstado(puerto, () => ({ exito: true, valor: respuesta }))).toThrow(falla);
    } finally {
      servir.mockRestore();
    }
  });
});

describe("O-4", () => {
  test("verifica cualquier ruta antes de consultar y nunca emite cabeceras CORS", async () => {
    const puerto = 12345;
    let llamadas = 0;
    const manejar = manejarEstado(puerto, () => {
      llamadas++;
      return { exito: true, valor: respuesta };
    });
    const casos = [
      ["/api/v1/estado", "GET", { Host: `127.0.0.1:${puerto}` }, 200],
      ["/", "GET", { Host: `127.0.0.1:${puerto}` }, 200],
      ["/otra", "GET", { Host: `localhost:${puerto}` }, 404],
      ...["/", "/otra", "/api/v1/estado"].flatMap(
        (ruta) =>
          [
            [ruta, "GET", { Host: `ajeno.example:${puerto}` }, 403],
            [ruta, "GET", { Host: `127.0.0.1:${puerto}`, "Sec-Fetch-Site": "cross-site" }, 403],
            [ruta, "POST", { Host: `127.0.0.1:${puerto}` }, 405],
          ] as const,
      ),
    ] as const;
    const respuestas: Response[] = [];
    for (const [ruta, method, headers, estado] of casos) {
      const recibida = await manejar(new Request(`http://127.0.0.1${ruta}`, { method, headers }));
      expect(recibida.status).toBe(estado);
      respuestas.push(recibida);
    }
    expect(llamadas).toBe(1);
    const solicitud = () => new Request("http://127.0.0.1/api/v1/estado", { headers: { Host: `127.0.0.1:${puerto}` } });
    const uso = await manejarEstado(puerto, () => ({ exito: false, error: errorAlmacenSinEsquema }))(solicitud());
    const falla = await manejarEstado(puerto, () => {
      throw new Error("Detalle privado");
    })(solicitud());
    expect(uso.status).toBe(503);
    expect(falla.status).toBe(500);
    expect(await falla.clone().text()).not.toContain("Detalle privado");
    for (const recibida of [...respuestas, uso, falla]) {
      expect([...recibida.headers.keys()].filter((nombre) => nombre.startsWith("access-control-"))).toEqual([]);
    }
  });
});

describe("H-3 (X-05) límite del cuerpo en Bun.serve", () => {
  test("el manejador corta un cuerpo sin fin al superar 64 KiB sin leerlo entero", async () => {
    let altas = 0;
    let leidos = 0;
    const manejar = crearManejador(12345, {
      ...casosEstado(() => ({ exito: true, valor: respuesta })),
      resolverProyecto: () => { altas++; return { exito: true as const, valor: { id: 1 } }; },
    }, presentacion());
    const sinFin = new ReadableStream<Uint8Array>({
      pull(controlador) {
        leidos++;
        controlador.enqueue(new Uint8Array(4096).fill(0x78));
      },
    });
    const res = await manejar(new Request("http://127.0.0.1/api/v1/resoluciones", {
      method: "POST",
      headers: { Host: "127.0.0.1:12345", "Content-Type": "application/json" },
      body: sinFin,
    }));
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({ error: { codigo: "solicitud-invalida" } });
    expect(leidos).toBeLessThan(40);
    expect(altas).toBe(0);
  });

  test("un POST chunked mayor a 64 KiB se rechaza sin llegar al caso de uso", async () => {
    let altas = 0;
    const casos: CasosWeb = {
      ...casosEstado(() => ({ exito: true, valor: respuesta })),
      resolverProyecto: () => { altas++; return { exito: true as const, valor: { id: 1 } }; },
    };
    const original = Bun.serve;
    let opciones: Parameters<typeof Bun.serve>[0] | undefined;
    const servir = spyOn(Bun, "serve").mockImplementation(((o: Parameters<typeof Bun.serve>[0]) => {
      opciones = o;
      return original(o);
    }) as typeof Bun.serve);
    let iniciado: ReturnType<typeof iniciarServidor>;
    try {
      iniciado = iniciarServidor(0, casos, { versionHerramienta: "1.18.25" });
    } finally {
      servir.mockRestore();
    }
    if (!iniciado.exito) throw new Error(iniciado.error.mensaje);
    expect(opciones && "maxRequestBodySize" in opciones ? opciones.maxRequestBodySize : undefined).toBe(64 * 1024);
    const puerto = Number(new URL(iniciado.valor.direccion).port);
    try {
      // Bun responde 413 o corta la conexión sin leer el resto del cuerpo: ambos son rechazo.
      const estado = await solicitarLocal({
        host: "127.0.0.1", puerto, ruta: "/api/v1/resoluciones", metodo: "POST",
        cabeceras: { Host: `127.0.0.1:${puerto}`, "Content-Type": "application/json", "Transfer-Encoding": "chunked" },
        cuerpo: `{"proyecto":"${"x".repeat(96 * 1024)}"}`,
      }).then(
        (r) => r.estado,
        (falla: { code?: string }) => {
          if (falla.code === "ECONNRESET" || falla.code === "EPIPE") return 413;
          throw falla;
        },
      );
      expect([400, 413]).toContain(estado);
      expect(altas).toBe(0);
    } finally {
      iniciado.valor.detener();
    }
  });
});
