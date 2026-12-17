import { uiAppJs, uiEstilosCss, uiTemaInicialJs, uiTokensCss } from "./activos-ui";

const politicaSeguridad =
  "default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'";

export function cabecerasSeguras(
  tipo: string,
  cache: string,
  cabeceras?: Readonly<Record<string, string>>,
): Headers {
  const headers = new Headers(cabeceras);
  for (const nombre of [...headers.keys()]) {
    if (nombre.startsWith("access-control-")) headers.delete(nombre);
  }
  headers.set("Content-Type", tipo);
  headers.set("Content-Security-Policy", politicaSeguridad);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Cache-Control", cache);
  headers.set("Referrer-Policy", "no-referrer");
  headers.set("Cross-Origin-Resource-Policy", "same-origin");
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  return headers;
}

export function responderJson(
  estado: number,
  cuerpo: unknown,
  cabeceras?: Readonly<Record<string, string>>,
  cache = "no-store",
): Response {
  return new Response(JSON.stringify(cuerpo), {
    status: estado,
    headers: cabecerasSeguras("application/json; charset=utf-8", cache, cabeceras),
  });
}

export function responderSinContenido(
  estado: 204 | 304,
  cabeceras: Readonly<Record<string, string>> | undefined,
  cache: string,
): Response {
  const headers = cabecerasSeguras("application/json; charset=utf-8", cache, cabeceras);
  headers.delete("Content-Type");
  return new Response(null, { status: estado, headers });
}

export function responderHtmlSpa(
  estado: number,
  html: string,
  cabeceras?: Readonly<Record<string, string>>,
): Response {
  return new Response(html, {
    status: estado,
    headers: cabecerasSeguras("text/html; charset=utf-8", "no-store", cabeceras),
  });
}

/** Única detección de rutas de la API en la capa web. */
export function esRutaApi(destino: Request | string): boolean {
  if (typeof destino === "string") return destino.startsWith("/api/");
  try {
    return esRutaApi(new URL(destino.url).pathname);
  } catch {
    return false;
  }
}

export function escaparHtml(valor: string): string {
  return valor
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Única página HTML de error: escapa siempre el título, el mensaje y el detalle. */
export function paginaError(
  estado: number,
  titulo: string,
  mensaje: string,
  detalle?: string,
  cabeceras?: Readonly<Record<string, string>>,
): Response {
  const t = escaparHtml(titulo);
  const d = detalle === undefined ? "" : `<p>Ruta consultada: <code>${escaparHtml(detalle)}</code></p>`;
  const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${t} · RIGE</title>
  <link rel="stylesheet" href="/activos/tokens.css">
  <link rel="stylesheet" href="/activos/estilos.css">
</head>
<body>
  <main class="entry-main">
    <section class="analyze-box">
      <h1>${t}</h1>
      <p>${escaparHtml(mensaje)}</p>
      ${d}
      <a class="btn btn--secondary" href="/">Volver a Inicio</a>
    </section>
  </main>
</body>
</html>`;
  return responderHtmlSpa(estado, html, cabeceras);
}

export function responderRecurso(
  tipo: string,
  contenido: string,
  cache = "public, max-age=300",
): Response {
  return new Response(contenido, {
    status: 200,
    headers: cabecerasSeguras(tipo, cache),
  });
}

export function activosEmbebidos(): Readonly<Record<string, { readonly tipo: string; readonly contenido: string }>> {
  return {
    "/activos/app.js": { tipo: "application/javascript; charset=utf-8", contenido: uiAppJs },
    "/activos/tema-inicial.js": { tipo: "application/javascript; charset=utf-8", contenido: uiTemaInicialJs },
    "/activos/tokens.css": { tipo: "text/css; charset=utf-8", contenido: uiTokensCss },
    "/activos/estilos.css": { tipo: "text/css; charset=utf-8", contenido: uiEstilosCss },
  };
}
