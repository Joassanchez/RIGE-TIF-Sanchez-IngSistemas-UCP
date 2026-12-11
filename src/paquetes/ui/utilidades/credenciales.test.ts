import { describe, expect, test } from "bun:test";
import { contieneCredencialValor, enmascararValorCredencial } from "./credenciales";

describe("UI utilidades/credenciales", () => {
  test("detecta literales sensibles y redacta valores sin filtrar el secreto completo", () => {
    const secreto = "sk-proj-TokenPruebaUI1234567890ABCD";
    expect(contieneCredencialValor(secreto)).toBe(true);
    const enmascarado = enmascararValorCredencial({ apiKey: secreto });
    expect(enmascarado).not.toContain("TokenPruebaUI1234567890ABCD");
    expect(enmascarado).toContain("apiKey");
  });

  test("ignora referencias {env:...} y valores normales", () => {
    expect(contieneCredencialValor("{env:OPENAI_API_KEY}")).toBe(false);
    expect(enmascararValorCredencial({ timeout: 3000 })).toBe('{"timeout":3000}');
  });
});
