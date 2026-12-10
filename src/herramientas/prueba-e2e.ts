/// <reference lib="dom" />
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, realpathSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium, type Browser, type Page } from "playwright-core";
import { adaptadorOpenCode } from "../paquetes/opencode/adaptador";
import { versionSoportada } from "../paquetes/opencode/descriptor";
import { advertidas, limitesGenerales } from "../paquetes/opencode/reglas";
import { AlmacenSqlite } from "../paquetes/rige/adaptadores/almacen-sqlite/esquema";
import { RepositorioResolucionesSqlite } from "../paquetes/rige/adaptadores/almacen-sqlite/resoluciones";
import { ConfiguracionSistema } from "../paquetes/rige/adaptadores/sistema/configuracion";
import { EntornoLecturaSistema } from "../paquetes/rige/adaptadores/sistema/entorno-lectura";
import { ExistenciaSistema } from "../paquetes/rige/adaptadores/sistema/existencia";
import { ObservadorEntradasSistema } from "../paquetes/rige/adaptadores/sistema/observador-entradas";
import { RelojSistema } from "../paquetes/rige/adaptadores/sistema/reloj";
import { RegistroAdaptadores } from "../paquetes/rige/aplicacion/registro-adaptadores";
import { versionRige } from "../paquetes/rige/aplicacion/respuestas/estado";
import { ServicioRige } from "../paquetes/rige/aplicacion/servicio";
import { iniciarServidor, type ServidorIniciado } from "../paquetes/rige/interfaces/web/servidor";
import { borrarTemporal } from "../pruebas/utilidades/borrar-temporal";
import { crearEntornoAislado } from "../pruebas/utilidades/entorno-aislado";
import { crearInstalacionOpenCode } from "../pruebas/utilidades/instalacion-opencode";

const TOKEN_OPENAI_SINTETICO = "sk-proj-E2eDemoTokenNoReal123456";
const TOKEN_GITHUB_SINTETICO = "ghp_E2eDemoTokenNoReal123456";
const MARCADOR_SECRETO = "E2eDemoTokenNoReal";

interface ParametrosNavegador {
  readonly direccion: string;
  readonly proyecto: string;
  readonly tokenGithub: string;
  readonly marcadorSecreto: string;
}

function prepararEntornoE2e() {
  const temporal = realpathSync.native(mkdtempSync(join(tmpdir(), "rige-e2e-")));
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
    RIGE_PUERTO: "4747",
  };

  const adaptadores = new RegistroAdaptadores().registrar(
    adaptadorOpenCode,
    {
      advertidas,
      limitesGenerales,
      agentePorDefecto: "build",
      etiquetaHerramienta: `OpenCode ${versionSoportada}`,
    },
    true,
  );
  const configuracion = new ConfiguracionSistema({
    entorno: entornoMapa,
    plataforma: process.platform,
    rutaArchivo: join(temporal, "rige-ausente.env"),
  });
  const entorno = new EntornoLecturaSistema({ entorno: entornoMapa, plataforma: process.platform });
  const existencia = new ExistenciaSistema();
  const reloj = new RelojSistema();
  const observador = new ObservadorEntradasSistema({ reloj, plataforma: process.platform });

  const servicio = new ServicioRige({
    adaptadores,
    entorno,
    configuracion,
    existencia,
    reloj,
    observador,
    crearAlmacen: (directorio, lectura) => new AlmacenSqlite(directorio, lectura),
    crearRepositorio: (directorio, lectura, almacenDir, limites) =>
      new RepositorioResolucionesSqlite(
        directorio,
        lectura,
        versionRige,
        almacenDir instanceof AlmacenSqlite ? almacenDir : undefined,
        limites,
      ),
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
    reloj,
    hogar,
  });
  if (!iniciado.exito) {
    throw new Error(`No se pudo iniciar el servidor E2E: ${iniciado.error.mensaje}`);
  }

  return {
    temporal,
    proyecto,
    servidor: iniciado.valor,
  };
}

async function ejecutarFlujosNavegador(params: ParametrosNavegador): Promise<void> {
  const { direccion, proyecto, tokenGithub, marcadorSecreto } = params;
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

    // 2. Agentes (build) -> filtro inicial Declaradas, enmascarado + Revelar/Ocultar sin Drawer,
    //    búsqueda con '/', Drawer de base a determinante y cierre con Esc
    await page.locator("tr.row-clickable", { hasText: "build" }).first().click();
    await page.locator("h1", { hasText: "Agente · build" }).waitFor();
    await page.locator("h2", { hasText: /^Valores efectivos \(/ }).waitFor();
    const btnDeclaradas = page.getByRole("button", { name: /^Declaradas \(/ });
    assert.equal(await btnDeclaradas.getAttribute("aria-pressed"), "true");

    const filaToken = page.locator("tbody tr.row-clickable", { hasText: "options.token" });
    await filaToken.waitFor();
    const textoInicialFila = await filaToken.innerText();
    assert.ok(textoInicialFila.includes("ghp_••••3456"), "Debe enmascarar ghp_••••3456 por defecto");
    assert.ok(!textoInicialFila.includes(marcadorSecreto), "No debe exponer el secreto sin revelar");

    await filaToken.getByRole("button", { name: "Revelar" }).click();
    assert.equal(await page.locator('[role="dialog"]').count(), 0, "Revelar no debe abrir el Drawer");
    assert.ok((await filaToken.innerText()).includes(tokenGithub), "Debe mostrar el valor al revelar");

    await filaToken.getByRole("button", { name: "Ocultar" }).click();
    assert.equal(await page.locator('[role="dialog"]').count(), 0, "Ocultar no debe abrir el Drawer");
    const textoOcultoFila = await filaToken.innerText();
    assert.ok(textoOcultoFila.includes("ghp_••••3456"), "Debe volver a enmascarar al ocultar");
    assert.ok(!textoOcultoFila.includes(marcadorSecreto), "No debe quedar expuesto tras ocultar");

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

    // 5. Hallazgos -> Posibles credenciales literales redactadas sin exponer secreto completo + Historial
    await page.locator("aside.sidebar a.nav-item", { hasText: "Hallazgos" }).click();
    await page.locator("h1", { hasText: "Hallazgos en disco" }).waitFor();
    await page.getByRole("heading", { name: /Posibles credenciales literales/ }).waitFor();
    const domHallazgos = await leerDom(page);
    assert.ok(domHallazgos.bodyText.includes("sk-p••••3456"), "Debe mostrar sk-p••••3456 redactada");
    assert.ok(domHallazgos.bodyText.includes("ghp_••••3456"), "Debe mostrar ghp_••••3456 redactada");
    assert.ok(
      !domHallazgos.bodyText.includes(marcadorSecreto),
      "No debe aparecer la credencial completa en document.body.innerText",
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
    `await ejecutarFlujosNavegador({ direccion: ${JSON.stringify(direccion)}, proyecto: ${JSON.stringify(proyecto)}, tokenGithub: ${JSON.stringify(TOKEN_GITHUB_SINTETICO)}, marcadorSecreto: ${JSON.stringify(MARCADOR_SECRETO)} });`,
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
      });
    }
    console.log("E2E Nivel 5 OK: 6 flujos verificados en Chrome headless sin errores.");
  } finally {
    if (servidorActivo) {
      servidorActivo.detener();
      servidorActivo = undefined;
    }
    borrarTemporal(temporal);
  }
}

await ejecutarE2e();
