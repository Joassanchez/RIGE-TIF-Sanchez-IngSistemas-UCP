import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir, userInfo } from "node:os";
import { join, relative, resolve } from "node:path";
import { borrarTemporal } from "../pruebas/utilidades/borrar-temporal";
import { entornoDeReferencia, type ReferenciaEntorno } from "../pruebas/utilidades/entorno-referencia";
import { copiarEscenario, type OpcionesEscenario } from "../pruebas/utilidades/escenario";
import { comparar, marcadorRelativoRaiz, normalizar, normalizarRutas } from "./referencias-nativas/comparar";
import { comprobarAislamiento } from "./referencias-nativas/aislamiento";
import { entornoAisladoHerramienta as entornoAislado, hashesBinarioOpenCode as hashes } from "./referencias-nativas/binario";
import { prepararGitReferencia } from "./referencias-nativas/git";

type Referencia = {
  readonly procedencia: ReferenciaEntorno["procedencia"] & { readonly version: string; readonly directorio: string; readonly hogar: string;
    readonly fallaEsperada?: boolean | "sintaxis" | "configuracion";
    readonly OPENCODE_CONFIG?: string; readonly git?: OpcionesEscenario["git"]; readonly skillsExternosExcluidos?: boolean; readonly [clave: string]: unknown };
  readonly agente: string;
  readonly valores: Record<string, unknown>;
  readonly cadenas: Record<string, unknown[]>;
  readonly valoresAgentes?: Record<string, Record<string, unknown>>;
  readonly agentes?: readonly { readonly nombre: string; readonly modo: string }[];
  readonly herramientas?: Record<string, Record<string, boolean>>;
  readonly comandos?: readonly string[];
  readonly registro?: { readonly codigo: number; readonly diagnosticoVisible: boolean; readonly avisoEnRegistro: boolean };
  readonly falla?: { readonly codigo: number; readonly tipo?: "configuracion-invalida"; readonly archivo?: string; readonly linea?: number; readonly columna?: number };
};

const herramientasAccion = ["read", "edit", "write", "apply_patch", "bash", "glob", "grep", "webfetch", "task", "todowrite", "skill"];
const agentesNativos = ["build", "plan", "general", "explore", "compaction", "title", "summary"];

function comprobarProteccion(valor: unknown, referencia: Referencia, env: Record<string, string>): void {
  const texto = JSON.stringify(valor);
  // Solo los nombres nativos pueden coincidir con metadatos publicos del binario.
  if (texto.includes("MARCA-") || Object.keys(referencia.procedencia.entorno ?? {})
    .some(nombre => env[nombre] && !agentesNativos.includes(env[nombre]!) && texto.includes(env[nombre]!))) {
    throw new Error("Contenido sustituido detectado; se omite el diagnostico para protegerlo.");
  }
}

function ejecutar(): number {
  const hogarReal = userInfo().homedir;
  const argumentos = process.argv.slice(2);
  const uso = "Uso: bun run referencias --raiz <directorio global de npm> [--regenerar] [--escenario <nombre>] (repetible).";
  if (argumentos[0] !== "--raiz" || !argumentos[1]?.trim()) throw new Error(uso);
  let regenerar = false;
  const seleccion = new Set<string>();
  for (let indice = 2; indice < argumentos.length; indice++) {
    if (argumentos[indice] === "--regenerar" && !regenerar) regenerar = true;
    else if (argumentos[indice] === "--escenario" && argumentos[indice + 1]?.trim() && !argumentos[indice + 1]!.startsWith("--")) seleccion.add(argumentos[++indice]!);
    else throw new Error(uso);
  }
  const escenarios = join(import.meta.dir, "../pruebas/escenarios");
  const referencias = readdirSync(escenarios, { withFileTypes: true })
    .filter(entrada => entrada.isDirectory() && existsSync(join(escenarios, entrada.name, "REFERENCIA.json")))
    .filter(entrada => !seleccion.size || seleccion.has(entrada.name))
    .map(entrada => entrada.name).sort().map(nombre => ({ nombre,
      referencia: JSON.parse(readFileSync(join(escenarios, nombre, "REFERENCIA.json"), "utf8")) as Referencia,
    }))
    // Las decisiones de herramienta se capturan y comparan con bun run decisiones.
    .filter(({ referencia }) => referencia.procedencia.soloDecisiones !== true);
  if (!referencias.length) throw new Error("No se encontraron referencias nativas.");
  if ([...seleccion].some(nombre => !referencias.some(r => r.nombre === nombre))) throw new Error("Escenario sin referencia nativa.");
  for (const { nombre, referencia } of referencias) {
    if (!referencia.procedencia.hogar || !referencia.procedencia.directorio || !referencia.cadenas
      || (!Object.keys(referencia.cadenas).length && !referencia.procedencia.fallaEsperada)) {
      throw new Error(`Referencia sin hogar, directorio o agentes de cadenas: ${nombre}.`);
    }
  }
  const binario = resolve(argumentos[1], "opencode-ai/bin/opencode.exe");
  const hash = createHash("sha256").update(readFileSync(binario)).digest("hex");
  const plataforma = `${process.platform === "win32" ? "windows" : process.platform}-${process.arch}`;
  const variante = Object.hasOwn(hashes, plataforma)
    ? Object.entries(hashes[plataforma]!).find(([, conocido]) => conocido === hash)?.[0] : undefined;
  if (!variante) {
    throw new Error(`Binario no verificado (${plataforma}); SHA-256 obtenido: ${hash}.`);
  }
  const hogarVersion = mkdtempSync(join(tmpdir(), "rige-nativas-version-"));
  let obtenida: string;
  let codigoVersion: number;
  try {
    const version = Bun.spawnSync([binario, "--version"], {
      env: entornoAislado(hogarVersion), stdout: "pipe", stderr: "pipe", timeout: 120000,
    });
    obtenida = version.stdout.toString().trim();
    codigoVersion = version.exitCode;
  } finally { borrarTemporal(hogarVersion); }
  if (codigoVersion !== 0 || referencias.some(({ referencia }) => referencia.procedencia.version !== obtenida)) {
    throw new Error(`Version nativa inesperada: ${obtenida}; SHA-256 obtenido: ${hash}.`);
  }
  console.log(`binario: ${variante} ${obtenida}`);
  let codigo = 0;
  for (const { nombre, referencia } of referencias) {
    const copia = copiarEscenario(nombre, { git: referencia.procedencia.git ?? "raiz" });
    const protegido = referencia.procedencia.entorno !== undefined;
    try {
      const hogar = join(copia.raiz, referencia.procedencia.hogar);
      const env = entornoDeReferencia(referencia, copia);
      comprobarProteccion(referencia, referencia, env);
      const controlGit = prepararGitReferencia(copia, referencia.procedencia.git ?? "raiz",
        join(copia.raiz, referencia.procedencia.directorio), env, nombre);
      if (referencia.procedencia.fallaEsperada) {
        const proceso = Bun.spawnSync([binario, "debug", "agent", referencia.agente], {
          cwd: join(copia.raiz, referencia.procedencia.directorio), env, stdout: "pipe", stderr: "pipe", timeout: 120000,
        });
        const stderr = proceso.stderr.toString();
        let falla: NonNullable<Referencia["falla"]>;
        if (referencia.procedencia.fallaEsperada === "configuracion") {
          if (proceso.exitCode === 0 || !/Configuration is invalid/.test(stderr)) {
            throw new Error("El binario no confirmo la falla de configuracion esperada.");
          }
          const archivo = /(?:Configuration is invalid at|Config file at) (.+?\.jsonc?)(?=[:\r\n]|$)/.exec(stderr)?.[1]?.trim();
          falla = {
            codigo: proceso.exitCode,
            tipo: "configuracion-invalida",
            ...(archivo ? { archivo: relative(copia.raiz, archivo).replaceAll("\\", "/") } : {}),
          };
        } else {
          const archivo = /Config file at (.+?) is not valid JSON\(C\)/.exec(stderr)?.[1];
          if (proceso.exitCode === 0 || !archivo) throw new Error("El binario no confirmo la falla de sintaxis esperada.");
          const posicion = /at line (\d+), column (\d+)/.exec(stderr);
          falla = { codigo: proceso.exitCode, archivo: relative(copia.raiz, archivo).replaceAll("\\", "/"),
            ...(posicion ? { linea: Number(posicion[1]), columna: Number(posicion[2]) } : {}) };
        }
        const capturada = { ...referencia,
          procedencia: { ...referencia.procedencia, binario: `${variante}@${obtenida}`, sha256Binario: hash,
            fecha: new Date().toISOString().slice(0, 10), comando: "opencode debug agent <agente>", ...(controlGit ? { controlGit } : {}) }, falla,
        };
        comprobarProteccion(capturada, referencia, env);
        if (regenerar) writeFileSync(join(escenarios, nombre, "REFERENCIA.json"), JSON.stringify(capturada, null, 2) + "\n");
        const diferencias = regenerar ? [] : comparar({ falla: referencia.falla }, { falla });
        comprobarProteccion(diferencias, referencia, env);
        console.log(`${nombre}: ${diferencias.length ? JSON.stringify(diferencias) : regenerar ? "regenerada" : "ok"}`);
        if (diferencias.length) codigo = 1;
        continue;
      }
      const herramientas: Referencia["herramientas"] = referencia.herramientas === undefined ? undefined : {};
      const cadenas: Record<string, unknown[]> = {};
      const valoresAgentes: Record<string, Record<string, unknown>> = {};
      let valores: Record<string, unknown> | undefined;
      for (const agente of new Set([referencia.agente, ...Object.keys(referencia.cadenas), ...agentesNativos,
        ...(referencia.procedencia.sustituidas ?? []).map(([agente]) => agente)])) {
        const proceso = Bun.spawnSync([binario, "debug", "agent", agente], {
          cwd: join(copia.raiz, referencia.procedencia.directorio), env,
          stdout: "pipe", stderr: "pipe", timeout: 120000,
        });
        if (proceso.exitCode !== 0) {
          if (!Object.hasOwn(referencia.cadenas, agente) && agente !== referencia.agente
            && proceso.stderr.toString().includes(`Agent ${agente} not found`)) continue;
          throw new Error(`Comando nativo fallido (codigo ${proceso.exitCode})${protegido ? "." : `: ${proceso.stderr.toString().trim()}`}`);
        }
        const salida = JSON.parse(proceso.stdout.toString());
        if (herramientas !== undefined && Object.hasOwn(referencia.herramientas!, agente)) {
          if (typeof salida.tools !== "object" || salida.tools === null || Object.values(salida.tools).some(v => typeof v !== "boolean")) throw new Error("tools nativas inválidas.");
          herramientas[agente] = Object.fromEntries(Object.entries(salida.tools).filter(([nombre]) => herramientasAccion.includes(nombre))) as Record<string, boolean>;
        }
        const sustituidas = (referencia.procedencia.sustituidas ?? []).filter(([nombre]) => nombre === agente).map(([, clave]) => clave);
        for (const clave of sustituidas) {
          if (!Object.hasOwn(salida, clave)) throw new Error("Clave sustituida ausente en la captura nativa.");
          salida[clave] = { tipo: "sustituido", sha256: createHash("sha256").update(JSON.stringify(salida[clave])).digest("hex") };
        }
        valoresAgentes[agente] = Object.fromEntries(["name", "description", "mode", "native", "hidden", "temperature"]
          .concat(sustituidas.filter(clave => !["name", "description", "mode", "native", "hidden", "temperature"].includes(clave)))
          .filter(clave => Object.hasOwn(salida, clave)).map(clave => [clave, salida[clave]]));
        if (!sustituidas.includes("prompt") && typeof salida.prompt === "string" && ["explore", "compaction", "title", "summary"].includes(agente)) {
          valoresAgentes[agente]!.prompt = { tipo: "texto-nativo", sha256: createHash("sha256").update(salida.prompt).digest("hex") };
        }
        if (!Array.isArray(salida.permission)) throw new Error(`El agente ${agente} no tiene una cadena permission.`);
        if (Object.hasOwn(referencia.cadenas, agente)) cadenas[agente] = normalizarRutas(salida.permission, {
          data: join(hogar, "opencode"), tmp: join(hogar, "tmp/opencode"), hogar,
          "hogar-relativo-raiz": marcadorRelativoRaiz(join(copia.raiz, referencia.procedencia.directorio), hogar),
        });
        if (agente === referencia.agente) valores = normalizar(salida);
      }
      if (!valores) throw new Error("No se obtuvo el agente de valores.");
      let agentes: Referencia["agentes"];
      let comandos: Referencia["comandos"];
      let registro: Referencia["registro"];
      if (referencia.registro !== undefined) {
        const argumentosRegistro = [binario, "debug", "agent", referencia.agente];
        if (process.platform !== "win32") {
          argumentosRegistro.push("--tool", "bash", "--params", JSON.stringify({ command: "sleep 1.2" }));
        }
        const proceso = Bun.spawnSync(argumentosRegistro, {
          cwd: join(copia.raiz, referencia.procedencia.directorio), env, stdout: "pipe", stderr: "pipe", timeout: 120000,
        });
        const directorioRegistro = join(hogar, "opencode", "log");
        const textoRegistro = readdirSync(directorioRegistro, { withFileTypes: true })
          .filter(e => e.isFile()).map(e => readFileSync(join(directorioRegistro, e.name), "utf8")).join("\n");
        registro = { codigo: proceso.exitCode,
          diagnosticoVisible: /OPENCODE_PERMISSION/i.test(proceso.stdout.toString() + proceso.stderr.toString()),
          avisoEnRegistro: /OPENCODE_PERMISSION/i.test(textoRegistro) };
      }
      if (referencia.comandos !== undefined) {
        const proceso = Bun.spawnSync([binario, "debug", "config"], {
          cwd: join(copia.raiz, referencia.procedencia.directorio), env, stdout: "pipe", stderr: "pipe", timeout: 120000,
        });
        if (proceso.exitCode !== 0) throw new Error(`debug config fallo (codigo ${proceso.exitCode}).`);
        comandos = Object.keys(JSON.parse(proceso.stdout.toString()).command ?? {}).sort();
      }
      if (referencia.agentes !== undefined) {
        const proceso = Bun.spawnSync([binario, "agent", "list"], {
          cwd: join(copia.raiz, referencia.procedencia.directorio), env, stdout: "pipe", stderr: "pipe", timeout: 120000,
        });
        if (proceso.exitCode !== 0) throw new Error(`agent list fallo (codigo ${proceso.exitCode})${protegido ? "." : `: ${proceso.stderr.toString().trim()}`}`);
        agentes = [...proceso.stdout.toString().matchAll(/^([^\r\n]+) \((primary|subagent|all)\)\r?$/gm)]
          .map(([, nombre, modo]) => ({ nombre: nombre!, modo: modo! }));
        if (!agentes.length) throw new Error("agent list no produjo lineas nombre (modo).");
      }
      comprobarAislamiento(cadenas, hogarReal, process.platform);
      if (!regenerar) comprobarAislamiento(referencia.cadenas, hogarReal, process.platform);
      if (regenerar) {
        const seleccionados = Object.fromEntries(Object.keys(referencia.valores).map(k => {
          if (!Object.hasOwn(valores!, k)) throw new Error(`Clave nativa ausente: ${k}.`);
          return [k, valores![k]];
        }));
        const capturada = { ...referencia,
          procedencia: { ...referencia.procedencia, binario: `${variante}@${obtenida}`, sha256Binario: hash,
            ...(controlGit ? { controlGit } : {}),
            fecha: new Date().toISOString().slice(0, 10), criterio: "Comparacion profunda de todas las reglas de cadenas, en orden y con rutas normalizadas; valores conserva las claves seleccionadas del escenario.",
            comando: agentes === undefined ? "opencode debug agent <agente>" : "opencode debug agent <agente>; opencode agent list", aislamiento: `Modo Git: ${referencia.procedencia.git ?? "raiz"}; git init y rev-parse en raiz/proyecto y repositorios exteriores de casos anidados; gitfile-roto exige el fallo de rev-parse. HOME, USERPROFILE, APPDATA, LOCALAPPDATA, datos XDG y ProgramData=hogar; XDG_CONFIG_HOME=hogar/.config; TEMP/TMP/TMPDIR=hogar/tmp; solo PATH y SystemRoot heredados. ${referencia.procedencia.skillsExternosExcluidos ? "OPENCODE_DISABLE_EXTERNAL_SKILLS=true evita la subida al HOME real fuera de VCS." : "Sin flags que deshabiliten skills."} Comprobacion de HOME real sobre todas las reglas normalizadas; external_directory sigue parcialmente observado en RIGE.` },
          ...(herramientas === undefined ? {} : { herramientas }),
          valores: seleccionados, valoresAgentes, cadenas, ...(agentes === undefined ? {} : { agentes }), ...(comandos === undefined ? {} : { comandos }),
          ...(registro === undefined ? {} : { registro }),
        };
        comprobarProteccion(capturada, referencia, env);
        writeFileSync(join(escenarios, nombre, "REFERENCIA.json"), JSON.stringify(capturada, null, 2) + "\n");
      }
      const diferencias = regenerar ? [] : [...comparar(referencia.valores, valores), ...comparar(referencia.cadenas, cadenas),
        ...comparar(referencia.valoresAgentes ?? {}, valoresAgentes),
        ...(agentes === undefined ? [] : comparar({ agentes: referencia.agentes }, { agentes })),
        ...(herramientas === undefined ? [] : comparar({ herramientas: referencia.herramientas }, { herramientas })),
        ...(comandos === undefined ? [] : comparar({ comandos: referencia.comandos }, { comandos })),
        ...(registro === undefined ? [] : comparar({ registro: referencia.registro }, { registro }))];
      comprobarProteccion(diferencias, referencia, env);
      console.log(`${nombre}: ${diferencias.length ? JSON.stringify(protegido ? diferencias.map(d => d.clave) : diferencias) : regenerar ? "regenerada" : "ok"}`);
      if (diferencias.length) codigo = 1;
    } catch (error) {
      console.log(`${nombre}: error: ${protegido ? "Captura protegida fallida; detalle omitido para no revelar contenido sustituido." : error instanceof Error ? error.message : String(error)}`);
      codigo = 1;
    } finally {
      copia.borrar();
    }
  }
  return codigo;
}

let codigo: number;
try { codigo = ejecutar(); }
catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  codigo = 1;
}
process.exit(codigo);
