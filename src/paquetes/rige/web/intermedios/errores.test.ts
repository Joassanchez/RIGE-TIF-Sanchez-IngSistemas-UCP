import { describe, expect, test } from "bun:test";
import { errorAlmacenSinEsquema, errorConfiguracionInvalida, errorPuertoOcupado } from "../../aplicacion/errores";
import { conErrores, respuestaErrorApi, serializarErrorApi } from "./errores";
import type { ErrorUso } from "../../aplicacion/errores";

describe("W-3", () => {
  test("oculta excepciones en API y HTML y registra el detalle en el callback", async () => {
    const falla = new Error("Detalle privado de infraestructura");
    falla.stack = "Stack privado de infraestructura";
    let llamadas = 0;

    const rHtml = await conErrores(() => {
      llamadas++;
      throw falla;
    })(new Request("http://127.0.0.1/"));
    expect(llamadas).toBe(1);
    expect(rHtml.status).toBe(500);
    expect(rHtml.headers.get("Content-Type")).toBe("text/html; charset=utf-8");
    const cuerpoHtml = await rHtml.text();
    expect(cuerpoHtml).toContain("Falla interna de RIGE.");
    expect(cuerpoHtml).not.toContain(falla.message);
    expect(cuerpoHtml).not.toContain(falla.stack);

    const rApi = await conErrores(async () => {
      throw falla;
    })(new Request("http://127.0.0.1/api/v1/estado"));
    expect(rApi.status).toBe(500);
    expect(rApi.headers.get("Content-Type")).toBe("application/json; charset=utf-8");
    expect(await rApi.json()).toEqual({
      esquema: 2,
      error: { codigo: "interno", mensaje: "Falla interna de RIGE." },
    });

    const uso = respuestaErrorApi({ ...errorAlmacenSinEsquema, mensaje: errorAlmacenSinEsquema.mensaje + " <script>&" });
    expect(uso.status).toBe(503);
    expect(uso.headers.get("Content-Type")).toBe("application/json; charset=utf-8");
    expect(await uso.json()).toEqual({
      esquema: 2,
      error: {
        codigo: "almacen-sin-esquema",
        mensaje: errorAlmacenSinEsquema.mensaje + " <script>&",
        pista: "Probá: rige esquema",
      },
    });

    const valida = new Response("respuesta", { status: 201 });
    expect(await conErrores(() => valida)(new Request("http://127.0.0.1/"))).toBe(valida);

    let registrado = "";
    const reqFallo = new Request("http://127.0.0.1/api/v1/ruta");
    const conLog = conErrores(
      () => { throw falla; },
      (req, err) => {
        registrado = `${req.method} ${new URL(req.url).pathname}: ${(err as Error).message}`;
      },
    );
    expect((await conLog(reqFallo)).status).toBe(500);
    expect(registrado).toBe("GET /api/v1/ruta: Detalle privado de infraestructura");
  });
});

describe("W-9", () => {
  test.each([
    ["solicitud-invalida", 400],
    ["proyecto-inexistente", 404],
    ["resolucion-inexistente", 404],
    ["agente-sin-declaraciones", 404],
    ["agente-inexistente", 404],
    ["clave-no-resuelta", 422],
    ["via-no-soportada", 422],
    ["version-no-soportada", 422],
    ["contenido-no-soportado", 422],
    ["entrada-ilegible", 422],
    ["cadena-incompleta", 422],
    ["entorno-incompleto", 500],
    ["nuevo-del-adaptador", 422],
    ["toString", 422],
    ["__proto__", 422],
  ] satisfies [ErrorUso["codigo"], number][])("asigna a %s el estado HTTP %i en el contrato JSON", async (codigo, estado) => {
    const respuesta = respuestaErrorApi({ codigo, mensaje: '<script>"&' });
    expect(respuesta.status).toBe(estado);
    const json = (await respuesta.json()) as { esquema: number; error: { codigo: string; mensaje: string } };
    expect(json.esquema).toBe(2);
    if (estado === 500) {
      expect(json.error).toEqual({ codigo: "interno", mensaje: "Falla interna de RIGE." });
    } else {
      expect(json.error.codigo).toBe(codigo);
      expect(json.error.mensaje).toBe('<script>"&');
    }
  });

  test("asigna el estado HTTP y conserva ubicacion y pista estructurada", () => {
    expect(respuestaErrorApi(errorAlmacenSinEsquema).status).toBe(503);
    expect(respuestaErrorApi(errorConfiguracionInvalida("RIGE_PUERTO", "valor invalido")).status).toBe(422);
    expect(respuestaErrorApi(errorPuertoOcupado(12345)).status).toBe(500);

    const conUbi = serializarErrorApi({
      codigo: "entrada-ilegible",
      mensaje: "No se puede leer.",
      ubicacion: { archivo: "/tmp/p/opencode.json", linea: 2, columna: 4 },
    });
    expect(conUbi.estado).toBe(422);
    expect(conUbi.cuerpo.error).toEqual({
      codigo: "entrada-ilegible",
      mensaje: "No se puede leer.",
      ubicacion: { archivo: "/tmp/p/opencode.json", linea: 2, columna: 4 },
    });
  });
});
