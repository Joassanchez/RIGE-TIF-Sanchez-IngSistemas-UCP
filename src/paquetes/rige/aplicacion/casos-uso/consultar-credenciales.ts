import type { ValorJson } from "@rige/nucleo/contrato/adaptador";
import type { Resultado } from "@rige/nucleo/resultado";
import { errorDesdeAnalisis, type ErrorUso } from "../errores";
import { versionEsquemaSalida } from "../respuestas/contrato-generado";
import type { CredencialDetectada, RespuestaCredenciales } from "../respuestas/credenciales";
import { localizacion } from "../respuestas/localizacion";
import { prepararProyecto, type DependenciasAnalisis } from "./analizar-proyecto";
import { leerEntradas } from "./leer-entradas";

export type ConsultarCredenciales = (proyecto: string) => Resultado<RespuestaCredenciales, ErrorUso>;

interface ReglaPatronCredencial {
  readonly patron: string;
  readonly etiqueta: string;
  readonly regex: RegExp;
}

const PATRONES_CREDENCIALES: readonly ReglaPatronCredencial[] = [
  {
    patron: "anthropic-api-key",
    etiqueta: "Clave de API Anthropic",
    regex: /\bsk-ant-[A-Za-z0-9_-]{20,}\b/,
  },
  {
    patron: "openai-api-key",
    etiqueta: "Clave de API OpenAI",
    regex: /\bsk-(?:proj-|live-|test-)?[A-Za-z0-9_-]{20,}\b/,
  },
  {
    patron: "github-token",
    etiqueta: "Token de GitHub",
    regex: /\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})\b/,
  },
  {
    patron: "slack-token",
    etiqueta: "Token de Slack",
    regex: /\bxox[baprs]-[A-Za-z0-9-]{16,}\b/,
  },
  {
    patron: "aws-access-key",
    etiqueta: "Clave de acceso AWS",
    regex: /\bAKIA[0-9A-Z]{16}\b/,
  },
  {
    patron: "jwt",
    etiqueta: "Token JWT",
    regex: /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/,
  },
  {
    patron: "clave-privada-pem",
    etiqueta: "Clave privada PEM",
    regex: /-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----/,
  },
  {
    patron: "bearer-token",
    etiqueta: "Token Bearer",
    regex: /\bBearer\s+[A-Za-z0-9._~+/=-]{20,}\b/i,
  },
];

const PATRON_PLANTILLA = /\{(?:env|file):[^}]+\}/;

export interface HallazgoPatronCredencial {
  readonly patron: string;
  readonly etiqueta: string;
  readonly coincidencia: string;
}

export function detectarPatronCredencial(texto: string): HallazgoPatronCredencial | null {
  if (!texto || PATRON_PLANTILLA.test(texto)) return null;
  for (const regla of PATRONES_CREDENCIALES) {
    const match = regla.regex.exec(texto);
    if (match?.[0]) {
      return { patron: regla.patron, etiqueta: regla.etiqueta, coincidencia: match[0] };
    }
  }
  return null;
}

export function redactarCredencial(coincidencia: string, patron: string): string {
  if (patron === "clave-privada-pem") {
    return "-----BEGIN … PRIVATE KEY-----";
  }
  if (patron === "bearer-token") {
    const cola = coincidencia.trim().slice(-4);
    return `Bearer ****…${cola}`;
  }
  if (coincidencia.length <= 10) {
    return "••••";
  }
  return `${coincidencia.slice(0, 4)}••••${coincidencia.slice(-4)}`;
}

function recorrerValor(
  valor: ValorJson,
  rutaBase: string,
  alEncontrar: (clave: string, hallazgo: HallazgoPatronCredencial) => void,
): void {
  if (typeof valor === "string") {
    const hallazgo = detectarPatronCredencial(valor);
    if (hallazgo) alEncontrar(rutaBase, hallazgo);
    return;
  }
  if (Array.isArray(valor)) {
    for (const [idx, item] of valor.entries()) {
      recorrerValor(item, `${rutaBase}[${idx}]`, alEncontrar);
    }
    return;
  }
  if (valor !== null && typeof valor === "object") {
    for (const [k, v] of Object.entries(valor)) {
      const siguienteRuta = rutaBase ? `${rutaBase}.${k}` : k;
      recorrerValor(v, siguienteRuta, alEncontrar);
    }
  }
}

export function consultarCredenciales(
  dependencias: Omit<DependenciasAnalisis, "resolucion">,
  proyecto: string,
): Resultado<RespuestaCredenciales, ErrorUso> {
  const preparado = prepararProyecto(dependencias, proyecto);
  if (!preparado.exito) return preparado;
  const { canonica, contexto } = preparado.valor;
  const { adaptador, entorno } = dependencias;
  const ubicacion = adaptador.ubicar(canonica, entorno, contexto);
  if (!ubicacion.exito) return { exito: false, error: errorDesdeAnalisis(ubicacion.error) };
  const leidas = leerEntradas(adaptador, entorno, ubicacion.valor, contexto, dependencias.medicion);
  if (!leidas.exito) return leidas;

  const detectadas: CredencialDetectada[] = [];
  for (const lectura of leidas.valor.lecturas) {
    if (lectura.via.condicion === "no_observada") continue;
    const referencia = lectura.via.referencia.replaceAll("\\", "/");
    for (const decl of lectura.declaraciones) {
      // RNF-04: omitir cualquier valor derivado de {env:...} o {file:...}.
      if (decl.sustituciones && decl.sustituciones.length > 0) continue;
      const loc = localizacion(referencia, decl.posicion);
      recorrerValor(decl.valor, decl.ruta.join("."), (clave, hallazgo) => {
        detectadas.push({
          patron: hallazgo.patron,
          etiqueta: hallazgo.etiqueta,
          clave,
          via: lectura.via.via,
          referencia,
          localizacion: loc,
          vistaPrevia: redactarCredencial(hallazgo.coincidencia, hallazgo.patron),
        });
      });
    }
  }

  detectadas.sort(
    (a, b) =>
      a.referencia.localeCompare(b.referencia)
      || a.localizacion.localeCompare(b.localizacion)
      || a.clave.localeCompare(b.clave)
      || a.patron.localeCompare(b.patron),
  );

  return {
    exito: true,
    valor: {
      esquema: versionEsquemaSalida,
      proyecto: canonica.replaceAll("\\", "/"),
      advertencia:
        "Detección heurística local de posibles literales de credenciales; no sustituye un gestor de secretos.",
      credenciales: detectadas,
    },
  };
}
