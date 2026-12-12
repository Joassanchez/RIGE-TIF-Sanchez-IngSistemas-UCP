import { existsSync, mkdirSync, readFileSync, watch, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const raiz = resolve(import.meta.dir, "..");
const carpetaUi = resolve(raiz, "paquetes/ui");
const entrada = resolve(carpetaUi, "entrada.tsx");
const rutaTokens = resolve(carpetaUi, "tema/tokens.css");
const rutasEstilos = [
  resolve(carpetaUi, "tema/base.css"),
  resolve(carpetaUi, "tema/layout.css"),
  resolve(carpetaUi, "tema/componentes.css"),
  resolve(carpetaUi, "tema/vistas.css"),
];
const rutaTemaInicial = resolve(carpetaUi, "tema/tema-inicial.js");
const destino = resolve(raiz, "paquetes/rige/web/activos-ui.ts");

function carpetaPaquete(nombre: string, desde: string): string {
  return dirname(Bun.resolveSync(`${nombre}/package.json`, desde));
}

/**
 * Avisos MIT de las bibliotecas de terceros que viajan dentro del bundle (S-09).
 * Se leen de node_modules para que coincidan con la versión instalada.
 */
export function avisosTerceros(): string {
  const reactDom = carpetaPaquete("react-dom", carpetaUi);
  const paquetes: readonly (readonly [string, string])[] = [
    ["react", carpetaPaquete("react", carpetaUi)],
    ["react-dom", reactDom],
    ["scheduler", carpetaPaquete("scheduler", reactDom)],
  ];
  const bloques = paquetes.map(([nombre, carpeta]) => {
    const { version } = JSON.parse(readFileSync(join(carpeta, "package.json"), "utf8")) as { version: string };
    const licencia = readFileSync(join(carpeta, "LICENSE"), "utf8").replace(/\r\n/g, "\n").trim();
    if (licencia.includes("*/")) throw new Error(`La licencia de ${nombre} no puede ir en un comentario JS.`);
    return `${nombre} ${version}\n\n${licencia}`;
  });
  return `/*! Bibliotecas de terceros incluidas en esta copia compilada.\n\n${bloques.join("\n\n---\n\n")}\n*/\n`;
}

export async function compilarUi(): Promise<void> {
  if (!existsSync(entrada)) {
    throw new Error(`Falta la entrada de la SPA: ${entrada}`);
  }
  const resultado = await Bun.build({
    entrypoints: [entrada],
    target: "browser",
    format: "esm",
    minify: true,
    sourcemap: "none",
    define: { "process.env.NODE_ENV": "\"production\"" },
  });
  if (!resultado.success) {
    const mensajes = resultado.logs.map((log) => log.message).join("\n");
    throw new Error(`Error al compilar paquetes/ui:\n${mensajes}`);
  }
  const salidaJs = resultado.outputs.find((o) => o.kind === "entry-point") ?? resultado.outputs[0];
  if (!salidaJs) {
    throw new Error("Bun.build no generó ningún bundle JS para paquetes/ui.");
  }

  const appJs = avisosTerceros() + await salidaJs.text();
  const temaInicialJs = readFileSync(rutaTemaInicial, "utf8");
  const tokensCss = readFileSync(rutaTokens, "utf8");
  const estilosCss = rutasEstilos.map((ruta) => readFileSync(ruta, "utf8")).join("\n");

  const contenido = `// Generado por herramientas/compilar-ui.ts. No editar a mano.
export const uiTemaInicialJs = ${JSON.stringify(temaInicialJs)};
export const uiAppJs = ${JSON.stringify(appJs)};
export const uiTokensCss = ${JSON.stringify(tokensCss)};
export const uiEstilosCss = ${JSON.stringify(estilosCss)};
`;

  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, contenido, "utf8");
}

if (import.meta.main) {
  await compilarUi();
  console.log("UI compilada en paquetes/rige/web/activos-ui.ts");

  if (process.argv.includes("--watch")) {
    console.log("Observando cambios en paquetes/ui...");
    let timer: ReturnType<typeof setTimeout> | undefined;
    watch(carpetaUi, { recursive: true }, (_evento, archivo) => {
      if (!archivo || String(archivo).includes("node_modules")) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        compilarUi()
          .then(() => console.log(`[dev:web] Recompilado tras cambio en ${archivo}`))
          .catch((error) => console.error("[dev:web] Error:", error));
      }, 120);
    });
  }
}
