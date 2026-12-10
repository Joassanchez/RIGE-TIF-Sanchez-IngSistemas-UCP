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
  cabeceras?: Readonly<Record<string, string>>,
  cache = "private, max-age=3600",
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
