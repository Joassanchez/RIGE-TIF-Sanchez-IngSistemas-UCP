import { versionRige } from "../aplicacion/respuestas";
import { escaparHtml, paginaError } from "./respuesta";

const rutasSpa = [
  /^\/$/,
  /^\/analisis\/[0-9]+(?:\/(?:agentes(?:\/[^/]+)?|permisos|reglas|historial|hallazgos|entradas))?$/,
];

export function esRutaSpa(pathname: string): boolean {
  return rutasSpa.some((patron) => patron.test(pathname));
}

export function documentoSpa(versionHerramienta: string): string {
  const vRige = escaparHtml(versionRige);
  const vHerramienta = escaparHtml(versionHerramienta);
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
        <p>Local · solo lectura sobre la configuración · sin red · RIGE ${vRige}</p>
        <p>Activá JavaScript para usar la interfaz interactiva en el navegador.</p>
      </section>
    </main>
  </noscript>
  <script type="module" src="/activos/app.js"></script>
</body>
</html>`;
}

export function responderPaginaNoEncontrada(ruta: string): Response {
  return paginaError(404, "Página no encontrada", "La ruta no corresponde a ninguna vista de RIGE.", ruta);
}
