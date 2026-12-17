import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { CATALOGO_ERRORES, errorDesdeAnalisis, metadatosError } from "./errores";
import { ejecutarCli, type CasosUsoCli } from "../cli/ejecutar";

describe("S-4 ADR-058", () => {
  test.each([
    { categoria: "uso", codigo: "nuevo-del-adaptador", esperado: 1 },
    { categoria: undefined, codigo: "entrada-ilegible", esperado: 70 },
    { categoria: "interna", codigo: "entrada-ilegible", esperado: 70 },
  ])("categoria $categoria y codigo $codigo salen con $esperado", ({ categoria, codigo, esperado }) => {
    const error = { categoria, codigo, mensaje: "Error del adaptador" };
    let salida = "";
    let diagnostico = "";
    const fallo = () => ({ exito: false as const, error: errorDesdeAnalisis(error) });
    const casos: CasosUsoCli = {
      compararResoluciones: fallo,
      consultarProyectosRecientes: fallo,
      consultarReglas: fallo,
      consultarValores: fallo,
      consultarPermiso: fallo,
      consultarAgentes: fallo,
      consultarEntradas: fallo,
      consultarHallazgos: fallo,
      prepararAlmacen: fallo,
      consultarEstado: fallo,
      describirAlmacen: fallo,
      iniciarServidor: fallo,
    };
    const resultado = ejecutarCli(["esquema"], () => casos, {
      escribirSalida: texto => { salida += texto; }, escribirError: texto => { diagnostico += texto; },
    });
    expect(resultado).toBe(esperado);
    expect(salida).toBe("");
    expect(JSON.parse(diagnostico).error.codigo).toBe(esperado === 1 ? codigo : "interno");
  });
});

describe("K-3 metadatos de error sin campos sin lectores", () => {
  test("cada metadato solo declara httpStatus (lo lee la web) y pista opcional", () => {
    for (const codigo of [...Object.keys(CATALOGO_ERRORES), "codigo-desconocido"]) {
      const meta = metadatosError(codigo);
      expect(typeof meta.httpStatus).toBe("number");
      for (const campo of Object.keys(meta)) expect(["httpStatus", "pista"]).toContain(campo);
    }
    expect(metadatosError("almacen-sin-esquema")).toEqual({ httpStatus: 503, pista: "Probá: rige esquema" });
  });
});

describe("K-08 catálogo único de códigos de error", () => {
  test("los códigos de la web y de la CLI de arranque figuran con su httpStatus", () => {
    expect(metadatosError("servicio-no-disponible").httpStatus).toBe(503);
    expect(metadatosError("ruta-inexistente").httpStatus).toBe(404);
    expect(metadatosError("origen-rechazado").httpStatus).toBe(403);
    expect(metadatosError("metodo-no-permitido").httpStatus).toBe(405);
    expect(metadatosError("interno").httpStatus).toBe(500);
    for (const codigo of ["servicio-no-disponible", "ruta-inexistente", "origen-rechazado", "metodo-no-permitido", "interfaz-sin-compilar", "interno"]) {
      expect(Object.hasOwn(CATALOGO_ERRORES, codigo)).toBe(true);
    }
  });

  test("todo código emitido por la API figura en el catálogo", () => {
    const raiz = new URL("../", import.meta.url);
    const fuentes = [...new Bun.Glob("**/*.ts").scanSync({ cwd: Bun.fileURLToPath(raiz) })]
      .map((archivo) => archivo.replaceAll("\\", "/"))
      .filter((archivo) => !archivo.endsWith(".test.ts") && !archivo.startsWith("cli/") && archivo !== "web/activos-ui.ts");
    const emitidos = new Set<string>();
    for (const archivo of fuentes) {
      const texto = readFileSync(new URL(archivo, raiz), "utf8");
      for (const [, codigo] of texto.matchAll(/codigo(?:ObservacionNoDisponible\s*=|:)\s*"([a-z-]+)"/g)) emitidos.add(codigo!);
    }
    expect(emitidos.size).toBeGreaterThan(10);
    expect([...emitidos].filter((codigo) => !Object.hasOwn(CATALOGO_ERRORES, codigo)).sort()).toEqual([]);
  });

  test("la web no arma cuerpos de error a mano: los emite a través del catálogo", () => {
    const raiz = new URL("../web/", import.meta.url);
    const fuentes = [...new Bun.Glob("**/*.ts").scanSync({ cwd: Bun.fileURLToPath(raiz) })]
      .map((archivo) => archivo.replaceAll("\\", "/"))
      // intermedios/errores.ts es el único serializador: traduce el ErrorUso con metadatosError.
      .filter((archivo) => !archivo.endsWith(".test.ts") && archivo !== "activos-ui.ts" && archivo !== "intermedios/errores.ts");
    const conLiteral = fuentes.filter((archivo) => /\bcodigo\s*:/.test(readFileSync(new URL(archivo, raiz), "utf8")));
    expect(conLiteral).toEqual([]);
  });
});
