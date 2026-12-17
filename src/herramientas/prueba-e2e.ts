/// <reference lib="dom" />
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, realpathSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium, type Browser, type Page } from "playwright-core";
import { adaptadorOpenCode } from "../paquetes/rige/opencode/adaptador";
import { versionSoportada } from "../paquetes/rige/opencode/descriptor";
import { ConfiguracionSistema } from "../paquetes/rige/infraestructura/sistema/configuracion";
import { EntornoLecturaSistema, existenciaSistema, relojSistema } from "../paquetes/rige/infraestructura/sistema/entorno-lectura";
import { ObservadorEntradasSistema } from "../paquetes/rige/infraestructura/sistema/observador-entradas";
import { crearPersistenciaSqlite } from "../paquetes/rige/infraestructura/sqlite/resoluciones";
import { versionRige } from "../paquetes/rige/aplicacion/respuestas";
import { ServicioRige } from "../paquetes/rige/aplicacion/servicio";
import { iniciarServidor, type ServidorIniciado } from "../paquetes/rige/web/servidor";
import { borrarTemporal } from "../pruebas/utilidades/borrar-temporal";
import { crearEntornoAislado } from "../pruebas/utilidades/entorno-aislado";
import { crearInstalacionOpenCode } from "../pruebas/utilidades/instalacion-opencode";

const TOKEN_OPENAI_SINTETICO = "sk-proj-E2eDemoTokenNoReal123456";
const TOKEN_GITHUB_SINTETICO = "ghp_E2eDemoTokenNoReal123456";
const MARCADOR_SECRETO = "E2eDemoTokenNoReal";
const VALOR_INYECCION = "<img src=x onerror=alert(1)>";

interface ParametrosNavegador {
  readonly direccion: string;
  readonly proyecto: string;
  readonly tokenGithub: string;
  readonly marcadorSecreto: string;
  readonly valorInyeccion: string;
}

function prepararEntornoE2e() {
  const temporal = realpathSync.native(mkdtempSync(join(tmpdir(), "rige-e2e-")));
  try {
    const hogar = join(temporal, "hogar");
    const administrada = join(temporal, "administrada");
    const almacen = join(temporal, "almacen");
    const instalacion = join(temporal, "opencode-bin");
    const proyecto = join(temporal, "proyecto-e2e");

    mkdirSync(hogar, { recursive: true });
    mkdirSync(administrada, { recursive: true });
    mkdirSync(almacen, { recursive: true });
    mkdirSync(proyecto, { recursive: true });

    crearInstalacionOpenCode(instalacion, versionSoportada);

    writeFileSync(
      join(proyecto, "opencode.json"),
      JSON.stringify(
        {
          $schema: "https://opencode.ai/config.json",
          provider: {
            openai: {
              options: {
                apiKey: TOKEN_OPENAI_SINTETICO,
              },
            },
          },
          agent: {
            build: {
              temperature: 0.1,
              description: VALOR_INYECCION,
            },
          },
        },
        null,
        2,
      ),
      "utf8",
    );

    writeFileSync(
      join(proyecto, "opencode.jsonc"),
      [
        "// Configuración principal para verificación E2E",
        "{",
        '  "$schema": "https://opencode.ai/config.json",',
        '  "agent": {',
        '    "build": {',
        '      "temperature": 0.3,',
        '      "options": {',
        `        "token": "${TOKEN_GITHUB_SINTETICO}",`,
        "      },",
        "    },",
        "  },",
        '  "permission": {',
        '    "read": {',
        '      "*.env": "allow",',
        "    },",
        "  },",
        "}",
        "",
      ].join("\n"),
      "utf8",
    );

    const entornoMapa: Record<string, string> = {
      ...crearEntornoAislado(hogar, process.env),
      PATH: `${instalacion}${delimiter}${process.env.PATH ?? ""}`,
      ProgramData: administrada,
      RIGE_ALMACEN: almacen,
    };

    const configuracion = new ConfiguracionSistema({
      entorno: entornoMapa,
      plataforma: process.platform,
      rutaArchivo: join(temporal, "rige-ausente.env"),
    });
    const entorno = new EntornoLecturaSistema({ entorno: entornoMapa, plataforma: process.platform });
    const observador = new ObservadorEntradasSistema({ reloj: relojSistema, plataforma: process.platform });

    const servicio = new ServicioRige({
      adaptador: adaptadorOpenCode,
      entorno,
      configuracion,
      existencia: existenciaSistema,
      reloj: relojSistema,
      observador,
      crearPersistencia: (directorio, lectura, limites) =>
        crearPersistenciaSqlite(directorio, lectura, versionRige, limites),
    });

    const preparacion = servicio.consultasBase().prepararAlmacen();
    if (!preparacion.exito) {
      throw new Error(`No se pudo preparar el almacén E2E: ${preparacion.error.mensaje}`);
    }
    const web = servicio.casosWeb();
    if (!web.exito) {
      throw new Error(`No se pudieron inicializar los casos web E2E: ${web.error.mensaje}`);
    }
    const iniciado = iniciarServidor(0, web.valor.casos, {
      versionHerramienta: versionSoportada,
    });
    if (!iniciado.exito) {
      throw new Error(`No se pudo iniciar el servidor E2E: ${iniciado.error.mensaje}`);
    }

    return {
      temporal,
      proyecto,
      servidor: iniciado.valor,
    };
  } catch (error) {
    borrarTemporal(temporal);
    throw error;
  }
}

async function ejecutarFlujosNavegador(params: ParametrosNavegador): Promise<void> {
  const { direccion, proyecto, tokenGithub, marcadorSecreto, valorInyeccion } = params;
  const TEXTO_AVISO = "Posible credencial escrita en forma literal";
  const leerDom = (page: Page) =>
    page.evaluate(() => ({
      activeElementId: document.activeElement?.id ?? null,
      bodyText: document.body.innerText,
      tema: document.documentElement.getAttribute("data-tema"),
      scrollWidth: document.documentElement.scrollWidth,
    }));

  let navegador: Browser | undefined;
  const erroresConsola: string[] = [];
  const erroresPagina: string[] = [];
  const respuestasHttpError: string[] = [];
  const dialogos: string[] = [];

  try {
    navegador = await chromium.launch({ channel: "chrome", headless: true });
    const contexto = await navegador.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await contexto.newPage();

    page.on("console", (msg) => {
      if (msg.type() !== "error") return;
      const url = msg.location().url;
      if (url === `${direccion}/favicon.ico` && msg.text().includes("404")) return;
      erroresConsola.push(url ? `${msg.text()} (${url})` : msg.text());
    });
    page.on("pageerror", (err) => {
      erroresPagina.push(err.message);
    });
    page.on("dialog", (dialogo) => {
      dialogos.push(dialogo.message());
      void dialogo.dismiss();
    });
    page.on("response", (res) => {
      if (res.status() >= 400) respuestasHttpError.push(`${res.status()} ${res.url()}`);
    });

    // 1. Inicio (/) -> analizar proyecto -> Resumen + alerta de credenciales literales
    await page.goto(direccion, { waitUntil: "networkidle" });
    await page.locator("#input-carpeta").fill(proyecto);
    await page.getByRole("button", { name: "Analizar proyecto" }).click();
    await page.waitForURL(/\/analisis\/\d+/);
    await page.locator("h1", { hasText: "proyecto-e2e" }).waitFor();
    const alertaCredenciales = page.locator(".alert--warn", {
      hasText: /posibles? credenciales? literales? detectada/i,
    });
    await alertaCredenciales.waitFor();

    // 2. Agentes (build) -> filtro inicial Declaradas, valor literal completo con aviso accesible
    //    (U-1, D-21), sin Revelar/Ocultar; «Ruta completa» muestra la ruta absoluta (U-4);
    //    búsqueda con '/', Drawer de base a determinante y cierre con Esc
    await page.locator("tr.row-clickable", { hasText: "build" }).first().click();
    await page.locator("h1", { hasText: "Agente · build" }).waitFor();
    await page.locator("h2", { hasText: /^Valores efectivos \(/ }).waitFor();
    const btnDeclaradas = page.getByRole("button", { name: /^Declaradas \(/ });
    assert.equal(await btnDeclaradas.getAttribute("aria-pressed"), "true");

    const filaToken = page.locator("tbody tr.row-clickable", { hasText: "options.token" });
    await filaToken.waitFor();
    const textoFila = await filaToken.innerText();
    assert.ok(textoFila.includes(tokenGithub), "U-1: debe mostrar la credencial literal completa");
    assert.ok(!textoFila.includes("••••"), "U-1: no debe enmascarar el valor");
    assert.equal(
      await filaToken.getByRole("note", { name: TEXTO_AVISO }).count(),
      1,
      "U-1: el aviso de posible credencial debe estar junto al valor",
    );
    assert.equal(
      await filaToken.getByRole("button", { name: /Revelar|Ocultar/ }).count(),
      0,
      "U-1: no deben quedar botones Revelar/Ocultar",
    );

    const btnRutaCompleta = page.getByRole("button", { name: "Ruta completa" });
    assert.ok(!(await filaToken.innerText()).includes("proyecto-e2e"), "U-4: por defecto la ubicación es corta");
    await btnRutaCompleta.click();
    assert.equal(await btnRutaCompleta.getAttribute("aria-pressed"), "true");
    assert.equal(await page.locator('[role="dialog"]').count(), 0, "Ruta completa no debe abrir el Drawer");
    const textoFilaCompleta = await filaToken.innerText();
    assert.ok(
      /proyecto-e2e[\\/]opencode\.jsonc:\d+:\d+/.test(textoFilaCompleta),
      "U-4: con «Ruta completa» la ubicación es ruta absoluta:línea:columna",
    );
    await btnRutaCompleta.click();

    await page.keyboard.press("/");
    const domTrasSlash = await leerDom(page);
    assert.equal(domTrasSlash.activeElementId, "input-buscar-clave", "La tecla / debe enfocar #input-buscar-clave");
    await page.keyboard.type("temperature");

    const filaTemperature = page.locator("tbody tr.row-clickable", { hasText: "temperature" });
    await filaTemperature.waitFor();
    assert.equal(await page.locator("tbody tr.row-clickable").count(), 1);
    await filaTemperature.locator("td").first().click();

    const drawer = page.locator('[role="dialog"]');
    await drawer.waitFor();
    assert.match(
      (await drawer.textContent()) ?? "",
      /Cadena de precedencia \(de base a determinante\)/i,
      "El Drawer debe mostrar la cadena de base a determinante",
    );
    const textosNodos = await drawer.locator(".stack-node").allInnerTexts();
    assert.ok(textosNodos.length >= 2, "Debe mostrar declaraciones desplazadas y determinante");
    const idxBase = textosNodos.findIndex((t) => t.includes("0.1") && t.includes("Anulada"));
    const idxFinal = textosNodos.length - 1;
    assert.ok(idxBase >= 0 && idxBase < idxFinal, "La base anulada debe preceder a la determinante");
    assert.ok(
      textosNodos[idxFinal]?.includes("0.3") && textosNodos[idxFinal]?.includes("Prevalece"),
      "El último nodo debe ser la declaración determinante (0.3 · Prevalece)",
    );

    await page.keyboard.press("Escape");
    await drawer.waitFor({ state: "detached" });

    // 3. Permisos -> preset read .env -> badge Permitido y comparativa de protección nativa anulada
    await page.locator("aside.sidebar a.nav-item", { hasText: "Permisos" }).click();
    await page.locator("h1", { hasText: "Simulador de permisos" }).waitFor();
    await page.getByRole("button", { name: "read .env", exact: true }).click();
    const comparativa = page.locator(".override-compare");
    await comparativa.waitFor();
    const textoVeredicto = await page.locator(".verdict-top").innerText();
    assert.ok(textoVeredicto.includes("Permitido"), "La decisión del preset read .env debe ser Permitido");
    const textoComparativa = await comparativa.innerText();
    assert.ok(textoComparativa.includes("Protección nativa OpenCode"));
    assert.ok(textoComparativa.includes("Pregunta antes"));
    assert.ok(textoComparativa.includes("Anulada por proyecto"));
    assert.ok(textoComparativa.includes("Permitido"));

    // 4. Reglas y Matriz -> leyenda Parcial y filas .row-declared
    await page.locator("aside.sidebar a.nav-item", { hasText: "Reglas y Matriz" }).click();
    await page.locator("h1", { hasText: "Reglas y matriz de permisos" }).waitFor();
    const leyendaParcial = page.locator(".section__hint", {
      hasText: "Parcial indica que el efecto depende del objetivo concreto",
    });
    await leyendaParcial.waitFor();
    const filasDeclaradas = page.locator("tr.row-declared");
    await filasDeclaradas.first().waitFor();
    const textosDeclaradas = await filasDeclaradas.allInnerTexts();
    assert.ok(
      textosDeclaradas.some((t) => t.includes("read") && t.includes("*.env")),
      "Debe resaltar las reglas declaradas del proyecto con .row-declared",
    );

    // 5. Hallazgos -> posibles credenciales literales con aviso accesible (U-1) y aviso de
    //    lectura en vivo (U-5) + Historial
    await page.locator("aside.sidebar a.nav-item", { hasText: "Hallazgos" }).click();
    await page.locator("h1", { hasText: "Hallazgos en disco" }).waitFor();
    await page.getByRole("heading", { name: /Posibles credenciales literales/ }).waitFor();
    const domHallazgos = await leerDom(page);
    assert.ok(
      /estado actual del disco, no la foto del análisis #\d+/.test(domHallazgos.bodyText),
      "U-5: Hallazgos debe aclarar que muestra el disco actual",
    );
    const tarjetasCredenciales = page.locator("article.finding-card", { hasText: "Vista previa que entrega la API" });
    assert.equal(await tarjetasCredenciales.count(), 2, "Debe listar las dos credenciales literales del escenario");
    assert.equal(
      await tarjetasCredenciales.getByRole("note", { name: TEXTO_AVISO }).count(),
      2,
      "U-1: cada credencial detectada lleva el aviso accesible",
    );
    // La API de credenciales entrega solo la vista previa (vistaPrevia); la UI la muestra tal cual.
    assert.ok(domHallazgos.bodyText.includes("sk-p••••3456"), "Debe mostrar la vista previa de la API (OpenAI)");
    assert.ok(domHallazgos.bodyText.includes("ghp_••••3456"), "Debe mostrar la vista previa de la API (GitHub)");
    assert.ok(!domHallazgos.bodyText.includes(marcadorSecreto), "La API de credenciales no entrega el literal completo");

    await page.locator("aside.sidebar a.nav-item", { hasText: "Entradas" }).click();
    await page.locator("h1", { hasText: "Entradas y vías en disco" }).waitFor();
    assert.ok(
      /estado actual del disco, no la foto del análisis #\d+/.test((await leerDom(page)).bodyText),
      "U-5: Entradas debe aclarar que muestra el disco actual",
    );

    await page.locator("aside.sidebar a.nav-item", { hasText: "Historial y Comparar" }).click();
    await page.locator("h1", { hasText: "Historial y comparación" }).waitFor();
    await page.getByRole("heading", { name: "Análisis guardados" }).waitFor();
    assert.equal(await page.locator("section", { hasText: "Análisis guardados" }).locator("tbody tr").count(), 1);
    const domHistorial = await leerDom(page);
    assert.ok(
      domHistorial.bodyText.includes("Guardá un segundo análisis de este proyecto para comparar cambios entre fotos."),
      "Con 1 foto debe mostrar el aviso de comparar sin tabla #1 vs #1",
    );
    assert.ok(!domHistorial.bodyText.includes("Antes (#1)"), "No debe renderizar tabla #1 vs #1");

    // 6. Cambio de tema Claro <-> Oscuro + viewport móvil 390x844 sin desborde horizontal
    const grupoTema = page.locator('[role="group"][aria-label="Tema visual"]').first();
    await grupoTema.getByRole("button", { name: "Oscuro" }).click();
    assert.equal((await leerDom(page)).tema, "oscuro", "Debe aplicar data-tema='oscuro'");
    await grupoTema.getByRole("button", { name: "Claro" }).click();
    assert.equal((await leerDom(page)).tema, null, "Debe quitar data-tema en tema claro");
    await grupoTema.getByRole("button", { name: "Oscuro" }).click();
    assert.equal((await leerDom(page)).tema, "oscuro");

    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator(".mobile-bar").waitFor();
    assert.ok((await leerDom(page)).scrollWidth <= 390, "Historial en 390px no debe desbordar horizontalmente");

    await page.locator(".mobile-bar").getByRole("button", { name: "Menú" }).click();
    await page.locator("aside.sidebar a.nav-item", { hasText: "Reglas y Matriz" }).click();
    await page.locator("h1", { hasText: "Reglas y matriz de permisos" }).waitFor();
    assert.ok((await leerDom(page)).scrollWidth <= 390, "Reglas y Matriz en 390px no debe desbordar horizontalmente");

    // 7. Foco visible (U-6, S-08): al navegar con Tab, :focus-visible dibuja un contorno en ambos temas
    await page.setViewportSize({ width: 1280, height: 800 });
    for (const [boton, temaEsperado] of [["Claro", null], ["Oscuro", "oscuro"]] as const) {
      const grupo = page.locator('[role="group"][aria-label="Tema visual"]').first();
      await grupo.getByRole("button", { name: boton }).click();
      assert.equal((await leerDom(page)).tema, temaEsperado);
      await page.keyboard.press("Tab");
      const foco = await page.evaluate(() => {
        const activo = document.activeElement as HTMLElement | null;
        if (!activo || activo === document.body) return null;
        const estilo = getComputedStyle(activo);
        return {
          etiqueta: activo.tagName,
          focoVisible: activo.matches(":focus-visible"),
          estilo: estilo.outlineStyle,
          ancho: Number.parseFloat(estilo.outlineWidth),
          color: estilo.outlineColor,
          fondo: getComputedStyle(document.body).backgroundColor,
        };
      });
      assert.ok(foco, `U-6 (${boton}): Tab debe enfocar un control`);
      assert.ok(foco.focoVisible, `U-6 (${boton}): el control enfocado con Tab debe coincidir con :focus-visible`);
      assert.notEqual(foco.estilo, "none", `U-6 (${boton}): el contorno no puede ser none (${foco.etiqueta})`);
      assert.ok(foco.ancho >= 2, `U-6 (${boton}): el contorno debe medir al menos 2px (${foco.ancho})`);
      assert.ok(
        foco.color !== "transparent" && foco.color !== "rgba(0, 0, 0, 0)" && foco.color !== foco.fondo,
        `U-6 (${boton}): el color del contorno (${foco.color}) debe distinguirse del fondo (${foco.fondo})`,
      );
    }

    // 8. Inyección (U-7, K-03): un valor con HTML se muestra como texto y no crea elementos
    await page.locator("aside.sidebar a.nav-item", { hasText: "Agentes" }).click();
    await page.locator("h1", { hasText: "Agente · build" }).waitFor();
    await page.locator("#input-buscar-clave").fill("description");
    const filaInyeccion = page.locator("tbody tr.row-clickable", { hasText: "description" });
    await filaInyeccion.waitFor();
    assert.ok((await filaInyeccion.innerText()).includes(valorInyeccion), "U-7: el valor debe verse como texto literal");
    assert.equal(await page.locator("img").count(), 0, "U-7: no debe existir ningún elemento img inyectado");
    await filaInyeccion.locator("td").first().click();
    const drawerInyeccion = page.locator('[role="dialog"]');
    await drawerInyeccion.waitFor();
    assert.ok(((await drawerInyeccion.textContent()) ?? "").includes(valorInyeccion), "U-7: el Drawer muestra el valor como texto");
    assert.equal(await page.locator("img").count(), 0, "U-7: el Drawer no inyecta img");
    await page.keyboard.press("Escape");
    await drawerInyeccion.waitFor({ state: "detached" });
    assert.deepEqual(dialogos, [], `U-7: no debe abrirse ningún diálogo (${dialogos.join(" | ")})`);

    assert.deepEqual(respuestasHttpError, [], `Respuestas HTTP >= 400 inesperadas: ${respuestasHttpError.join(" | ")}`);
    assert.deepEqual(erroresConsola, [], `Errores de consola inesperados: ${erroresConsola.join(" | ")}`);
    assert.deepEqual(erroresPagina, [], `Errores de página inesperados: ${erroresPagina.join(" | ")}`);

    await contexto.close();
  } finally {
    if (navegador) await navegador.close();
  }
}

async function ejecutarConPuenteNode(temporal: string, direccion: string, proyecto: string): Promise<void> {
  const ejecutableNode = Bun.which("node");
  if (!ejecutableNode) {
    throw new Error("En Windows con Bun 1.3.14, playwright-core requiere Node.js en PATH para el canal de Chrome.");
  }
  const resuelto = import.meta.resolve("playwright-core");
  const urlPlaywright = resuelto.startsWith("file://") ? resuelto : pathToFileURL(resuelto).href;
  const guion = join(temporal, "e2e-navegador.mjs");
  const codigo = [
    'import assert from "node:assert/strict";',
    `import { chromium } from ${JSON.stringify(urlPlaywright)};`,
    `const ejecutarFlujosNavegador = ${ejecutarFlujosNavegador.toString()};`,
    `await ejecutarFlujosNavegador({ direccion: ${JSON.stringify(direccion)}, proyecto: ${JSON.stringify(proyecto)}, tokenGithub: ${JSON.stringify(TOKEN_GITHUB_SINTETICO)}, marcadorSecreto: ${JSON.stringify(MARCADOR_SECRETO)}, valorInyeccion: ${JSON.stringify(VALOR_INYECCION)} });`,
    "",
  ].join("\n");
  writeFileSync(guion, codigo, "utf8");

  const proceso = Bun.spawn([ejecutableNode, guion], {
    stdout: "inherit",
    stderr: "inherit",
  });
  const salida = await proceso.exited;
  if (salida !== 0) {
    throw new Error(`El proceso E2E de navegador terminó con código ${salida}`);
  }
}

async function ejecutarE2e(): Promise<void> {
  const { temporal, proyecto, servidor } = prepararEntornoE2e();
  let servidorActivo: ServidorIniciado | undefined = servidor;

  try {
    if (process.platform === "win32" && typeof Bun !== "undefined") {
      await ejecutarConPuenteNode(temporal, servidor.direccion, proyecto);
    } else {
      await ejecutarFlujosNavegador({
        direccion: servidor.direccion,
        proyecto,
        tokenGithub: TOKEN_GITHUB_SINTETICO,
        marcadorSecreto: MARCADOR_SECRETO,
        valorInyeccion: VALOR_INYECCION,
      });
    }
    console.log("E2E Nivel 5 OK: 8 flujos verificados en Chrome headless sin errores.");
  } finally {
    if (servidorActivo) {
      servidorActivo.detener();
      servidorActivo = undefined;
    }
    borrarTemporal(temporal);
  }
}

await ejecutarE2e();
