import { expect, test } from "bun:test";
import { generarContratosHttp, generarEsquemasSalida, generarTiposSalida } from "./tipos-salida";

test("RF-03 CA-2 los tipos de salida y contratos HTTP se generan desde los esquemas publicados sin divergencia", async () => {
  const salidas = await Bun.file(new URL("../paquetes/contratos/salidas.ts", import.meta.url)).text();
  expect(salidas).toBe(await generarTiposSalida());

  const http = await Bun.file(new URL("../paquetes/contratos/http.ts", import.meta.url)).text();
  expect(http).toBe(await generarContratosHttp());

  const esquemas = await Bun.file(new URL("../paquetes/contratos/esquemas-salida.ts", import.meta.url)).text();
  expect(esquemas).toBe(await generarEsquemasSalida());
});

test("H-8 cada esquema de salida exportado declara un $id propio y conserva el contenido publicado", async () => {
  const { esquemasSalida } = await import("../paquetes/contratos/esquemas-salida");
  const ids = new Set<string>();
  for (const [clave, esquema] of Object.entries(esquemasSalida) as [string, Record<string, unknown>][]) {
    expect(clave.startsWith("Respuesta")).toBe(true);
    expect(typeof esquema.$id).toBe("string");
    ids.add(esquema.$id as string);
    const nombre = (esquema.$id as string).replace("urn:rige:esquema-salida:", "");
    const { $id: _id, ...resto } = esquema;
    expect(resto).toEqual(await Bun.file(new URL(`../esquemas/salida/${nombre}.json`, import.meta.url)).json());
  }
  expect(ids.size).toBe(Object.keys(esquemasSalida).length);
});
