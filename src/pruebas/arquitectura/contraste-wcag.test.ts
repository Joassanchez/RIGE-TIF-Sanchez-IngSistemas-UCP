import { describe, expect, test } from "bun:test";
import { resolve } from "node:path";

interface ColorRGBA {
  r: number;
  g: number;
  b: number;
  a: number;
}

type MapaTokens = Record<string, string>;

const RUTA_TOKENS = resolve(import.meta.dir, "../../paquetes/ui/tema/tokens.css");

function extraerBloque(css: string, selector: string): MapaTokens {
  const escapado = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const coincidencia = new RegExp(`${escapado}\\s*\\{([\\s\\S]*?)\\}`).exec(css);
  if (!coincidencia) {
    throw new Error(`No se encontró el bloque CSS para ${selector}`);
  }
  const tokens: MapaTokens = {};
  for (const linea of coincidencia[1]!.split(/\r?\n/)) {
    const declaracion = /^\s*(--[a-z0-9-]+)\s*:\s*([^;]+);/.exec(linea);
    if (declaracion) {
      tokens[declaracion[1]!] = declaracion[2]!.trim();
    }
  }
  return tokens;
}

function parsearColor(valor: string): ColorRGBA {
  const hexCorto = /^#([0-9a-f]{3})$/i.exec(valor);
  if (hexCorto) {
    const [r, g, b] = hexCorto[1]!.split("").map((c) => Number.parseInt(c + c, 16));
    return { r: r!, g: g!, b: b!, a: 1 };
  }
  const hexLargo = /^#([0-9a-f]{6})$/i.exec(valor);
  if (hexLargo) {
    return {
      r: Number.parseInt(hexLargo[1]!.slice(0, 2), 16),
      g: Number.parseInt(hexLargo[1]!.slice(2, 4), 16),
      b: Number.parseInt(hexLargo[1]!.slice(4, 6), 16),
      a: 1,
    };
  }
  const rgba = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i.exec(valor);
  if (rgba) {
    return {
      r: Number(rgba[1]),
      g: Number(rgba[2]),
      b: Number(rgba[3]),
      a: rgba[4] !== undefined ? Number(rgba[4]) : 1,
    };
  }
  throw new Error(`Formato de color CSS no soportado: ${valor}`);
}

function componerAlfa(frente: ColorRGBA, fondo: ColorRGBA): ColorRGBA {
  if (fondo.a < 1) {
    throw new Error("El fondo base de composición debe ser opaco");
  }
  if (frente.a >= 1) return frente;
  const a = frente.a;
  return {
    r: frente.r * a + fondo.r * (1 - a),
    g: frente.g * a + fondo.g * (1 - a),
    b: frente.b * a + fondo.b * (1 - a),
    a: 1,
  };
}

function canalLineal(valor8Bits: number): number {
  const srgb = valor8Bits / 255;
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
}

function luminanciaRelativa(color: ColorRGBA): number {
  const r = canalLineal(color.r);
  const g = canalLineal(color.g);
  const b = canalLineal(color.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function razonContraste(frente: ColorRGBA, fondo: ColorRGBA): number {
  const l1 = luminanciaRelativa(frente);
  const l2 = luminanciaRelativa(fondo);
  const mayor = Math.max(l1, l2);
  const menor = Math.min(l1, l2);
  return (mayor + 0.05) / (menor + 0.05);
}

function colorToken(tokens: MapaTokens, nombre: string): ColorRGBA {
  const crudo = tokens[nombre];
  if (!crudo) {
    throw new Error(`Falta el token ${nombre} en tokens.css`);
  }
  return parsearColor(crudo);
}

const css = await Bun.file(RUTA_TOKENS).text();
const temas: Array<{ nombre: string; tokens: MapaTokens }> = [
  { nombre: "claro", tokens: extraerBloque(css, ":root") },
  { nombre: "oscuro", tokens: extraerBloque(css, ':root[data-tema="oscuro"]') },
];

describe("WCAG 2.1 AA sobre tokens de UI", () => {
  for (const { nombre, tokens } of temas) {
    describe(`tema ${nombre}`, () => {
      const bg = colorToken(tokens, "--bg");
      const surface = colorToken(tokens, "--surface");

      test("texto base, secundario y atenuado sobre superficies >= 4.5:1", () => {
        const textos = ["--text", "--text-secondary", "--text-muted"] as const;
        const fondos = ["--bg", "--surface", "--surface-elevated", "--surface-hover"] as const;
        for (const fg of textos) {
          for (const bgToken of fondos) {
            const ratio = razonContraste(colorToken(tokens, fg), colorToken(tokens, bgToken));
            expect(ratio, `${nombre}: ${fg} sobre ${bgToken} = ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(4.5);
          }
        }
      });

      test("texto sobre acento primario y hover >= 4.5:1", () => {
        const accentFg = colorToken(tokens, "--accent-fg");
        for (const bgToken of ["--accent", "--accent-hover"] as const) {
          const ratio = razonContraste(accentFg, colorToken(tokens, bgToken));
          expect(ratio, `${nombre}: --accent-fg sobre ${bgToken} = ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(4.5);
        }
      });

      test("texto de acento sobre superficies y sobre accent-soft compuesto >= 4.5:1", () => {
        const accentText = colorToken(tokens, "--accent-text");
        for (const bgToken of ["--bg", "--surface", "--surface-elevated"] as const) {
          const ratio = razonContraste(accentText, colorToken(tokens, bgToken));
          expect(ratio, `${nombre}: --accent-text sobre ${bgToken} = ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(4.5);
        }
        const accentSoft = colorToken(tokens, "--accent-soft");
        for (const [baseNombre, baseColor] of [["--surface", surface], ["--bg", bg]] as const) {
          const fondoCompuesto = componerAlfa(accentSoft, baseColor);
          for (const fg of ["--accent-text", "--text", "--text-secondary"] as const) {
            const ratio = razonContraste(colorToken(tokens, fg), fondoCompuesto);
            expect(
              ratio,
              `${nombre}: ${fg} sobre --accent-soft(${baseNombre}) = ${ratio.toFixed(2)}:1`,
            ).toBeGreaterThanOrEqual(4.5);
          }
        }
      });

      test("estados semanticos y texto sobre fondos semanticos compuestos >= 4.5:1", () => {
        const paresSemanticos = [
          ["--ok", "--ok-bg"],
          ["--warn", "--warn-bg"],
          ["--danger", "--danger-bg"],
          ["--partial", "--partial-bg"],
        ] as const;
        for (const [fg, bgToken] of paresSemanticos) {
          const fondo = colorToken(tokens, bgToken);
          for (const [baseNombre, baseColor] of [["--surface", surface], ["--bg", bg]] as const) {
            const fondoCompuesto = componerAlfa(fondo, baseColor);
            const ratio = razonContraste(colorToken(tokens, fg), fondoCompuesto);
            expect(
              ratio,
              `${nombre}: ${fg} sobre ${bgToken}(${baseNombre}) = ${ratio.toFixed(2)}:1`,
            ).toBeGreaterThanOrEqual(4.5);
          }
        }

        for (const bgToken of ["--danger-bg", "--warn-bg"] as const) {
          const fondo = colorToken(tokens, bgToken);
          for (const [baseNombre, baseColor] of [["--surface", surface], ["--bg", bg]] as const) {
            const fondoCompuesto = componerAlfa(fondo, baseColor);
            for (const fg of ["--text", "--text-secondary"] as const) {
              const ratio = razonContraste(colorToken(tokens, fg), fondoCompuesto);
              expect(
                ratio,
                `${nombre}: ${fg} sobre ${bgToken}(${baseNombre}) = ${ratio.toFixed(2)}:1`,
              ).toBeGreaterThanOrEqual(4.5);
            }
          }
        }
      });

      test("borde de controles (--border-control) sobre --surface y --bg >= 3.0:1", () => {
        const borde = colorToken(tokens, "--border-control");
        for (const [baseNombre, baseColor] of [["--surface", surface], ["--bg", bg]] as const) {
          const ratio = razonContraste(borde, baseColor);
          expect(ratio, `${nombre}: --border-control sobre ${baseNombre} = ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(3.0);
        }
      });
    });
  }
});
