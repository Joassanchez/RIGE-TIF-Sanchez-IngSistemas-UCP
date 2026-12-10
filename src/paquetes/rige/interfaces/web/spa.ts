import { versionRige } from "../../aplicacion/respuestas/estado";
import { responderHtmlSpa } from "./respuesta";

function escaparAtributo(valor: string): string {
  return valor
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const rutasSpa = [
  /^\/$/,
  /^\/analisis\/[0-9]+(?:\/(?:agentes(?:\/[^/]+)?|permisos|reglas|historial|hallazgos|entradas))?$/,
];

export function esRutaSpa(pathname: string): boolean {
  return rutasSpa.some((patron) => patron.test(pathname));
}

export function documentoSpa(versionHerramienta: string): string {
  const vRige = escaparAtributo(versionRige);
  const vHerramienta = escaparAtributo(versionHerramienta);
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>RIGE ${vRige}</title>
  <link rel="stylesheet" href="/activos/tokens.css">
  <link rel="stylesheet" href="/activos/estilos.css">
  <script src="/activos/tema-inicial.js"></script>
</head>
<body>
  <div id="app" data-version-rige="${vRige}" data-version-herramienta="${vHerramienta}"></div>
  <noscript>
    <main class="entry-main">
      <section class="analyze-box">
        <h1>RIGE ${vRige}</h1>
        <p>Local · solo lectura · sin red · RIGE ${vRige}</p>
        <p>Activá JavaScript para usar la interfaz interactiva en el navegador.</p>
      </section>
    </main>
  </noscript>
  <script type="module" src="/activos/app.js"></script>
</body>
</html>`;
}

export function responderPaginaNoEncontrada(ruta: string): Response {
  const limpia = escaparAtributo(ruta);
  const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Error 404 · RIGE</title>
  <link rel="stylesheet" href="/activos/tokens.css">
  <link rel="stylesheet" href="/activos/estilos.css">
</head>
<body>
  <main class="entry-main">
    <section class="analyze-box">
      <h1>Página no encontrada</h1>
      <p>Ruta consultada: <code>${limpia}</code></p>
      <a class="btn btn--secondary" href="/">Volver a Inicio</a>
    </section>
  </main>
</body>
</html>`;
  return responderHtmlSpa(404, html);
}
