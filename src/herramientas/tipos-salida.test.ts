import { expect, test } from "bun:test";
import { generarContratosHttp, generarTiposSalida } from "./tipos-salida";

test("RF-03 CA-2 los tipos de salida y contratos HTTP se generan desde los esquemas publicados sin divergencia", async () => {
  const salidas = await Bun.file(new URL("../paquetes/contratos/salidas.ts", import.meta.url)).text();
  expect(salidas).toBe(await generarTiposSalida());

  const http = await Bun.file(new URL("../paquetes/contratos/http.ts", import.meta.url)).text();
  expect(http).toBe(await generarContratosHttp());
});
