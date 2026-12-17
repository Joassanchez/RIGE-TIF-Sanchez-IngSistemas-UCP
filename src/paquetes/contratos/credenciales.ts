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
    patron: "google-api-key",
    etiqueta: "Clave de API Google",
    regex: /(?<![0-9A-Za-z_-])AIza[0-9A-Za-z_-]{35}(?![0-9A-Za-z_-])/,
  },
  {
    patron: "bearer-token",
    etiqueta: "Token Bearer",
    regex: /\bBearer\s+[A-Za-z0-9._~+/=-]{20,}\b/i,
  },
];

export const PATRON_PLANTILLA = /\{(?:env|file):[^}]+\}/;
const PATRON_PLANTILLA_GLOBAL = /\{(?:env|file):[^}]+\}/g;

/** Nombres de clave cuyo valor literal no vacío se trata como posible credencial (X-06). */
const CLAVES_SENSIBLES: ReadonlySet<string> = new Set([
  "apikey",
  "api_key",
  "token",
  "secret",
  "password",
  "authorization",
]);

export interface HallazgoPatronCredencial {
  readonly patron: string;
  readonly etiqueta: string;
  readonly coincidencia: string;
}

/**
 * Detecta un posible literal de credencial. Las plantillas `{env:…}` y `{file:…}`
 * se descartan por fragmento: solo se excluye el trozo que coincide con la plantilla.
 * Con `clave`, un valor literal (sin plantillas) no vacío en una clave sensible
 * también se marca.
 */
export function detectarPatronCredencial(texto: string, clave?: string): HallazgoPatronCredencial | null {
  if (!texto) return null;
  const fragmentos = texto.split(PATRON_PLANTILLA_GLOBAL);
  for (const regla of PATRONES_CREDENCIALES) {
    for (const fragmento of fragmentos) {
      const match = regla.regex.exec(fragmento);
      if (match?.[0]) {
        return { patron: regla.patron, etiqueta: regla.etiqueta, coincidencia: match[0] };
      }
    }
  }
  if (
    clave !== undefined
    && CLAVES_SENSIBLES.has(clave.toLowerCase())
    && fragmentos.length === 1
    && texto.trim() !== ""
  ) {
    return { patron: "clave-sensible", etiqueta: "Valor literal en clave sensible", coincidencia: texto };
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

export function contieneCredencialValor(valor: unknown, clave?: string): boolean {
  if (typeof valor === "string") return detectarPatronCredencial(valor, clave) !== null;
  if (Array.isArray(valor)) return valor.some((item) => contieneCredencialValor(item, clave));
  if (valor !== null && typeof valor === "object") {
    return Object.entries(valor).some(([k, v]) => contieneCredencialValor(v, k));
  }
  return false;
}
