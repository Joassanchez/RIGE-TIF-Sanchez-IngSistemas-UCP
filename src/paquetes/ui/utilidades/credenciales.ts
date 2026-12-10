import { formatearValor } from "./formato";

interface ReglaPatronUi {
  readonly patron: string;
  readonly regex: RegExp;
}

const PATRONES_CREDENCIALES: readonly ReglaPatronUi[] = [
  { patron: "anthropic-api-key", regex: /\bsk-ant-[A-Za-z0-9_-]{20,}\b/ },
  { patron: "openai-api-key", regex: /\bsk-(?:proj-|live-|test-)?[A-Za-z0-9_-]{20,}\b/ },
  { patron: "github-token", regex: /\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})\b/ },
  { patron: "slack-token", regex: /\bxox[baprs]-[A-Za-z0-9-]{16,}\b/ },
  { patron: "aws-access-key", regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { patron: "jwt", regex: /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/ },
  { patron: "clave-privada-pem", regex: /-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----/ },
  { patron: "bearer-token", regex: /\bBearer\s+[A-Za-z0-9._~+/=-]{20,}\b/i },
];

const PATRON_PLANTILLA = /\{(?:env|file):[^}]+\}/;

function detectarEnTexto(texto: string): { readonly patron: string; readonly coincidencia: string } | null {
  if (!texto || PATRON_PLANTILLA.test(texto)) return null;
  for (const regla of PATRONES_CREDENCIALES) {
    const match = regla.regex.exec(texto);
    if (match?.[0]) {
      return { patron: regla.patron, coincidencia: match[0] };
    }
  }
  return null;
}

function redactarTexto(coincidencia: string, patron: string): string {
  if (patron === "clave-privada-pem") return "-----BEGIN … PRIVATE KEY-----";
  if (patron === "bearer-token") return `Bearer ****…${coincidencia.trim().slice(-4)}`;
  if (coincidencia.length <= 10) return "••••";
  return `${coincidencia.slice(0, 4)}••••${coincidencia.slice(-4)}`;
}

export function contieneCredencialValor(valor: unknown): boolean {
  if (typeof valor === "string") return detectarEnTexto(valor) !== null;
  if (Array.isArray(valor)) return valor.some((item) => contieneCredencialValor(item));
  if (valor !== null && typeof valor === "object") {
    return Object.values(valor).some((v) => contieneCredencialValor(v));
  }
  return false;
}

function sanitizarValor(valor: unknown): unknown {
  if (typeof valor === "string") {
    const hallazgo = detectarEnTexto(valor);
    return hallazgo ? redactarTexto(hallazgo.coincidencia, hallazgo.patron) : valor;
  }
  if (Array.isArray(valor)) return valor.map((item) => sanitizarValor(item));
  if (valor !== null && typeof valor === "object") {
    return Object.fromEntries(
      Object.entries(valor).map(([k, v]) => [k, sanitizarValor(v)]),
    );
  }
  return valor;
}

export function enmascararValorCredencial(valor: unknown): string {
  return formatearValor(sanitizarValor(valor));
}
