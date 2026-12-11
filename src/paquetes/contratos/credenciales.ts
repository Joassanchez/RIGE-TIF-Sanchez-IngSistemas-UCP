export interface ReglaPatronCredencial {
  readonly patron: string;
  readonly etiqueta: string;
  readonly regex: RegExp;
}

export const PATRONES_CREDENCIALES: readonly ReglaPatronCredencial[] = [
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

export const PATRON_PLANTILLA = /\{(?:env|file):[^}]+\}/;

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

export function contieneCredencialValor(valor: unknown): boolean {
  if (typeof valor === "string") return detectarPatronCredencial(valor) !== null;
  if (Array.isArray(valor)) return valor.some((item) => contieneCredencialValor(item));
  if (valor !== null && typeof valor === "object") {
    return Object.values(valor).some((v) => contieneCredencialValor(v));
  }
  return false;
}

export function sanitizarValorCredencial(valor: unknown): unknown {
  if (typeof valor === "string") {
    const hallazgo = detectarPatronCredencial(valor);
    return hallazgo ? redactarCredencial(hallazgo.coincidencia, hallazgo.patron) : valor;
  }
  if (Array.isArray(valor)) return valor.map((item) => sanitizarValorCredencial(item));
  if (valor !== null && typeof valor === "object") {
    return Object.fromEntries(
      Object.entries(valor).map(([k, v]) => [k, sanitizarValorCredencial(v)]),
    );
  }
  return valor;
}
