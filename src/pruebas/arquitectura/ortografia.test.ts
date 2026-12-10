import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { listarFuentes, tokenizar } from "../utilidades/analisis-arquitectura";

test("T2-17 Z-1 mensajes y plantillas conservan tildes", () => {
  const raiz = resolve(import.meta.dir, "../..");
  const faltas: string[] = [];
  const sinTilde = /(?<![\p{L}\w-])(?:esta vacio|invalida|Configuracion|decision|arbol|sesion)(?![\p{L}\w-])/u;
  for (const ruta of listarFuentes(resolve(raiz, "paquetes"))) {
    const archivo = `paquetes/${ruta.replaceAll("\\", "/")}`;
    if (
      archivo.endsWith(".test.ts") ||
      archivo.endsWith(".test.tsx") ||
      archivo === "paquetes/rige/interfaces/web/activos-ui.ts"
    ) continue;
    const codigo = readFileSync(resolve(raiz, archivo), "utf8");
    const fuente = archivo.endsWith(".tsx")
      ? new Bun.Transpiler({ loader: "tsx" }).transformSync(codigo)
      : codigo;
    for (const token of tokenizar(fuente)) {
      // Incluye segmentos de plantillas, sin confundir identificadores o códigos con prosa.
      if ((token.cadena || /^[`}]|\$\{$/.test(token.valor)) && /\s/.test(token.valor) && sinTilde.test(token.valor)) {
        faltas.push(`${archivo}: ${token.valor}`);
      }
    }
  }
  expect(faltas).toEqual([]);
});
