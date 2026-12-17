import { describe, expect, test } from "bun:test";
import { contieneCredencialValor, detectarPatronCredencial } from "./credenciales";

const CLAVE_GOOGLE = `AIza${"Sy0123456789abcdefghijklmnopqrstu_-"}`;

describe("U-2 contratos/credenciales", () => {
  test("(a) detecta claves de Google AIza con 35 caracteres", () => {
    expect(CLAVE_GOOGLE).toHaveLength(39);
    expect(detectarPatronCredencial(CLAVE_GOOGLE)?.patron).toBe("google-api-key");
    expect(detectarPatronCredencial(`clave=${CLAVE_GOOGLE}`)?.coincidencia).toBe(CLAVE_GOOGLE);
    expect(detectarPatronCredencial("AIzaCorta123")).toBeNull();
  });

  test("(b) marca un literal no vacío en una clave sensible, sin distinguir mayúsculas", () => {
    for (const clave of ["apiKey", "APIKEY", "api_key", "token", "Secret", "password", "Authorization"]) {
      const hallazgo = detectarPatronCredencial("valor-literal", clave);
      expect(hallazgo?.patron).toBe("clave-sensible");
      expect(hallazgo?.coincidencia).toBe("valor-literal");
    }
    expect(detectarPatronCredencial("valor-literal")).toBeNull();
    expect(detectarPatronCredencial("valor-literal", "model")).toBeNull();
    expect(detectarPatronCredencial("", "apiKey")).toBeNull();
    expect(detectarPatronCredencial("   ", "token")).toBeNull();
    expect(detectarPatronCredencial("{env:OPENAI_API_KEY}", "apiKey")).toBeNull();
    expect(detectarPatronCredencial("Bearer {env:TOKEN}", "authorization")).toBeNull();
  });

  test("(c) la plantilla {env:…}/{file:…} descarta solo su fragmento", () => {
    const secreto = "sk-ant-PruebaFragmento1234567890";
    expect(detectarPatronCredencial(`{env:BASE}${secreto}`)?.coincidencia).toBe(secreto);
    expect(detectarPatronCredencial(`${secreto} {file:./otra}`)?.coincidencia).toBe(secreto);
    expect(detectarPatronCredencial("{env:OPENAI_API_KEY}")).toBeNull();
    expect(detectarPatronCredencial("{file:~/.secreto} y {env:OTRA}")).toBeNull();
    // El contenido de la plantilla no se evalúa como literal.
    expect(detectarPatronCredencial("{env:sk-ant-NombreDeVariable1234567890}")).toBeNull();
  });

  test("contieneCredencialValor recorre objetos con el nombre de cada clave", () => {
    expect(contieneCredencialValor({ apiKey: "literal" })).toBe(true);
    expect(contieneCredencialValor({ options: { Token: "abc" } })).toBe(true);
    expect(contieneCredencialValor({ token: "{env:T}" })).toBe(false);
    expect(contieneCredencialValor({ timeout: 3000, token: 5 })).toBe(false);
    expect(contieneCredencialValor("literal", "password")).toBe(true);
    expect(contieneCredencialValor(["sk-ant-EnLista12345678901234"])).toBe(true);
  });
});
