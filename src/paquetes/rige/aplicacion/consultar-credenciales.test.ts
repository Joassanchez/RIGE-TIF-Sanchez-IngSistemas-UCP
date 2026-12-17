import { afterEach, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { adaptadorOpenCode } from "../opencode/adaptador";
import { EntornoLecturaSistema } from "../infraestructura/sistema/entorno-lectura";
import { borrarTemporal } from "../../../pruebas/utilidades/borrar-temporal";
import { consultarCredenciales } from "./diagnostico";

const temporales: string[] = [];
afterEach(() => {
  for (const dir of temporales.splice(0)) borrarTemporal(dir);
});

function crearProyecto(archivos: Record<string, string>) {
  const base = mkdtempSync(join(tmpdir(), "rige-credenciales-"));
  temporales.push(base);
  const hogar = join(base, "hogar");
  const proyecto = join(base, "proyecto");
  mkdirSync(hogar, { recursive: true });
  mkdirSync(proyecto, { recursive: true });
  for (const [ruta, contenido] of Object.entries(archivos)) {
    writeFileSync(join(proyecto, ruta), contenido, "utf8");
  }
  const entorno = new EntornoLecturaSistema({
    entorno: { HOME: hogar, USERPROFILE: hogar, RIGE_SECRET_VAR: "sk-proj-RealEnvValueNoDebeFiltrarse123456" },
    plataforma: process.platform,
  });
  return { proyecto, entorno };
}

describe("consultarCredenciales (Fase 2 heurística + RNF-04)", () => {
  test("detecta literales conocidos en provider, mcp y agent y redacta la vista previa", () => {
    const secretoOpenAi = "sk-proj-AbCdEfGhIjKlMnOpQrStUvWxYz123456";
    const secretoGithub = "ghp_1234567890abcdefghijklmnopqrSTUV";
    const secretoSlack = "xoxb-123456789012-123456789012-abcdefghij123456";
    const { proyecto, entorno } = crearProyecto({
      "opencode.jsonc": JSON.stringify({
        provider: {
          openai: {
            options: {
              apiKey: secretoOpenAi,
            },
          },
        },
        mcp: {
          remoto: {
            headers: {
              Authorization: `Bearer tokensecretolargo1234567890`,
            },
          },
        },
        agent: {
          build: {
            temperature: 0.3,
            model: "anthropic/claude-sonnet-4-5",
            options: {
              ghToken: secretoGithub,
              slack: secretoSlack,
            },
          },
        },
      }),
    });

    const res = consultarCredenciales({ adaptador: adaptadorOpenCode, entorno, rutas: entorno }, proyecto);
    expect(res.exito).toBe(true);
    if (!res.exito) return;

    expect(res.valor.credenciales.length).toBe(4);
    expect(res.valor.credenciales.map((c) => c.patron).sort()).toEqual([
      "bearer-token",
      "github-token",
      "openai-api-key",
      "slack-token",
    ]);

    const serializado = JSON.stringify(res.valor);
    expect(serializado).not.toContain(secretoOpenAi);
    expect(serializado).not.toContain(secretoGithub);
    expect(serializado).not.toContain(secretoSlack);
    expect(serializado).not.toContain("tokensecretolargo1234567890");
    expect(serializado).toContain("sk-p••••3456");
    expect(serializado).toContain("ghp_••••STUV");
  });

  test("ignora referencias {env:...} y {file:...} garantizando RNF-04 y no da falsos positivos normales", () => {
    const { proyecto, entorno } = crearProyecto({
      "token.txt": "sk-proj-ArchivoSecretoQueNoDebeAparecer9999",
      "opencode.json": JSON.stringify({
        provider: {
          openai: {
            options: {
              apiKey: "{env:RIGE_SECRET_VAR}",
              fileKey: "{file:./token.txt}",
            },
          },
        },
        agent: {
          build: {
            description: "Agente principal sin secretos ni claves",
            temperature: 0.25,
          },
        },
      }),
    });

    const res = consultarCredenciales({ adaptador: adaptadorOpenCode, entorno, rutas: entorno }, proyecto);
    expect(res.exito).toBe(true);
    if (!res.exito) return;

    expect(res.valor.credenciales).toEqual([]);
    const serializado = JSON.stringify(res.valor);
    expect(serializado).not.toContain("RealEnvValueNoDebeFiltrarse");
    expect(serializado).not.toContain("ArchivoSecretoQueNoDebeAparecer");
  });

  test("U-2 b un literal en una clave sensible se informa por nombre de clave; una plantilla no", () => {
    const { proyecto, entorno } = crearProyecto({
      "opencode.json": JSON.stringify({
        provider: {
          literal: { options: { apiKey: "abc123" } },
          plantilla: { options: { apiKey: "{env:X}" } },
        },
      }),
    });

    const res = consultarCredenciales({ adaptador: adaptadorOpenCode, entorno, rutas: entorno }, proyecto);
    expect(res.exito).toBe(true);
    if (!res.exito) return;

    expect(res.valor.credenciales.map((c) => ({ patron: c.patron, clave: c.clave }))).toEqual([
      { patron: "clave-sensible", clave: "provider.literal.options.apiKey" },
    ]);
    expect(JSON.stringify(res.valor)).not.toContain("abc123");
  });
});
