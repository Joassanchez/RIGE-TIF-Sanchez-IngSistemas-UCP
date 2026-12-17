import { describe, expect, test } from "bun:test";
import { contieneCredencialValor } from "./credenciales";

describe("UI utilidades/credenciales", () => {
  test("detecta literales sensibles por patrón y por nombre de clave", () => {
    expect(contieneCredencialValor("sk-proj-TokenPruebaUI1234567890ABCD")).toBe(true);
    expect(contieneCredencialValor({ apiKey: "literal" })).toBe(true);
    expect(contieneCredencialValor("literal", "token")).toBe(true);
  });

  test("ignora referencias {env:...} y valores normales", () => {
    expect(contieneCredencialValor("{env:OPENAI_API_KEY}")).toBe(false);
    expect(contieneCredencialValor({ apiKey: "{env:OPENAI_API_KEY}" })).toBe(false);
    expect(contieneCredencialValor({ timeout: 3000 })).toBe(false);
  });
});
