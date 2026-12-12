import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import type { PresentacionWeb } from "./servidor";
import { paginaError } from "./respuesta";
import { esquemasHttp } from "@rige/contratos/http";
import { CATALOGO_ERRORES } from "../aplicacion/errores";

const raiz = new URL("./", import.meta.url);

function fuentesWeb(): { readonly archivo: string; readonly texto: string }[] {
  return [...new Bun.Glob("**/*.ts").scanSync({ cwd: Bun.fileURLToPath(raiz) })]
    .map((archivo) => archivo.replaceAll("\\", "/"))
    .filter((archivo) => !archivo.endsWith(".test.ts") && archivo !== "activos-ui.ts")
    .sort()
    .map((archivo) => ({ archivo, texto: readFileSync(new URL(archivo, raiz), "utf8") }));
}

function apariciones(patron: RegExp): string[] {
  return fuentesWeb().flatMap(({ archivo, texto }) => [...texto.matchAll(patron)].map(() => archivo));
}

describe("H-13 (K-15) gestor de eventos obligatorio", () => {
  test("PresentacionWeb exige gestorEventos y solo iniciarServidor lo crea", () => {
    const sinGestor = { versionHerramienta: "1.2.3" };
    // @ts-expect-error gestorEventos es obligatorio en PresentacionWeb.
    const presentacion: PresentacionWeb = sinGestor;
    expect(presentacion.gestorEventos).toBeUndefined();
    expect(apariciones(/(?<!function )\bcrearGestorEventos\(/g)).toEqual(["servidor.ts"]);
    expect(apariciones(/gestorEventos\s*\?\?/g)).toEqual([]);
  });
});

describe("H-14 (K-16) una sola página de error, un solo esRutaApi y un solo origen del esquema", () => {
  test("la página de error escapa siempre título, mensaje y detalle", async () => {
    const respuesta = paginaError(404, "<b>T&</b>", 'm "<script>"', "/a&b'c<script>");
    expect(respuesta.status).toBe(404);
    expect(respuesta.headers.get("content-type")).toBe("text/html; charset=utf-8");
    const html = await respuesta.text();
    expect(html).not.toContain("<script>");
    expect(html).not.toContain("<b>");
    expect(html).toContain("&lt;b&gt;T&amp;&lt;/b&gt;");
    expect(html).toContain("a&amp;b&#39;c&lt;script&gt;");
  });

  test("las fuentes de la capa web no duplican páginas de error, detección de API ni versión del esquema", () => {
    expect(apariciones(/<!doctype html>/gi).sort()).toEqual(["respuesta.ts", "spa.ts"]);
    expect(apariciones(/startsWith\("\/api\/"\)/g)).toEqual(["respuesta.ts"]);
    expect(apariciones(/function esRutaApi\b/g)).toEqual(["respuesta.ts"]);
    const origenes = new Set(
      fuentesWeb().flatMap(({ texto }) =>
        [...texto.matchAll(/import\s*\{[^}]*\bversionEsquemaSalida\b[^}]*\}\s*from\s*"([^"]+)"/g)].map((m) => m[1]),
      ),
    );
    expect([...origenes]).toEqual(["@rige/contratos/salidas"]);
  });
});

describe("K-08 ErrorHttp documenta los códigos del catálogo", () => {
  test("la descripción de codigo enumera cada código de CATALOGO_ERRORES", () => {
    const codigo = esquemasHttp.ErrorHttp.$defs.ErrorApi.properties.codigo as { readonly description?: string };
    expect(typeof codigo.description).toBe("string");
    const documentados = new Set(codigo.description!.match(/`[a-z-]+`/g)?.map((c) => c.slice(1, -1)) ?? []);
    expect(Object.keys(CATALOGO_ERRORES).filter((c) => !documentados.has(c))).toEqual([]);
  });
});
