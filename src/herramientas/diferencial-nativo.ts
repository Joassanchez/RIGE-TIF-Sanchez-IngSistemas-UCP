import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { copiarEscenario } from "../pruebas/utilidades/escenario";
import { crearEntornoAislado } from "../pruebas/utilidades/entorno-aislado";
import { entornoDeReferencia, type ReferenciaEntorno } from "../pruebas/utilidades/entorno-referencia";
import { comparar, marcadorRelativoRaiz, normalizarRutas } from "./referencias-nativas/comparar";
import { prepararGitReferencia } from "./referencias-nativas/git";
import { crearProveedor } from "./decisiones-nativas/proveedor";
import { extraerEvaluaciones, normalizarEvaluaciones } from "./decisiones-nativas/registro";

interface ReglaPlano {
  readonly permission: string;
  readonly pattern: string;
  readonly action: string;
}

const hashes: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  "linux-x64": {
    "opencode-linux-x64": "d91e0d33676d0839f7cde87924cd4127ea88c9d6784eea9f009a7d08bdc60eeb",
  },
  "windows-x64": {
    "opencode-windows-x64": "ef06e41a35795066e95acde276a42fbbf85d7a683c2787f6a19ed20bcde9b6ff",
    "opencode-windows-x64-baseline": "954f2869f9cc2131b03cb6aa7ee50c70601c1a56811fb5bcf749b827c970d290",
  },
};

function entornoAislado(hogar: string): Record<string, string> {
  const env = {
    ...crearEntornoAislado(hogar, process.env),
    XDG_CONFIG_HOME: join(hogar, ".config"),
    RIGE_ALMACEN: join(hogar, "almacen"),
    ProgramData: hogar,
    TEMP: join(hogar, "tmp"),
    TMP: join(hogar, "tmp"),
    TMPDIR: join(hogar, "tmp"),
    OPENCODE_DISABLE_EXTERNAL_SKILLS: "true",
  };
  mkdirSync(env.TEMP, { recursive: true });
  return env;
}

function normalizarReglas(reglas: readonly ReglaPlano[], directorio: string, hogar: string): readonly ReglaPlano[] {
  const rel = marcadorRelativoRaiz(directorio, hogar);
  const paso1 = normalizarRutas(reglas, {
    data: join(hogar, "opencode"),
    tmp: join(hogar, "tmp/opencode"),
    hogar,
    "hogar-relativo-raiz": rel,
  });
  return normalizarRutas(paso1, {
    data: join(hogar, ".local/share/opencode"),
    tmp: join(hogar, "AppData/Local/Temp/opencode"),
    hogar,
    "hogar-relativo-raiz": rel,
  });
}

function ejecutarRigeReglas(raizSrc: string, proyecto: string, agente: string, env: Record<string, string>): { codigo: number; cadena?: ReglaPlano[]; error: string } {
  const proc = Bun.spawnSync([process.execPath, "./paquetes/rige/arranque/rige.ts", "reglas", "--proyecto", proyecto, "--agente", agente, "--json"], {
    cwd: raizSrc,
    env,
    stdout: "pipe",
    stderr: "pipe",
    timeout: 60000,
  });
  const stdout = proc.stdout.toString().trim();
  const stderr = proc.stderr.toString().trim();
  if (proc.exitCode !== 0) return { codigo: proc.exitCode, error: stderr || stdout };
  const dato = JSON.parse(stdout) as { cadena: { sujeto: string; patron: string; efecto: string }[] };
  return {
    codigo: 0,
    cadena: dato.cadena.map(r => ({ permission: r.sujeto, pattern: r.patron, action: r.efecto })),
    error: stderr,
  };
}

function ejecutarRigePermiso(raizSrc: string, proyecto: string, agente: string, herramienta: string, objetivo: string, env: Record<string, string>): { decision: string; ofrecida: boolean } {
  const proc = Bun.spawnSync([
    process.execPath, "./paquetes/rige/arranque/rige.ts", "permiso",
    "--proyecto", proyecto, "--agente", agente, "--herramienta", herramienta, "--objetivo", objetivo, "--json",
  ], { cwd: raizSrc, env, stdout: "pipe", stderr: "pipe", timeout: 60000 });
  if (proc.exitCode !== 0) throw new Error(`rige permiso fallo (${proc.exitCode}): ${proc.stderr.toString().trim()}`);
  const dato = JSON.parse(proc.stdout.toString()) as { decision: string | null; herramienta: { ofrecida: boolean } };
  if (!dato.decision) throw new Error("rige permiso omitio decision.");
  return { decision: dato.decision, ofrecida: dato.herramienta.ofrecida };
}

function ejecutarBinarioCadena(binario: string, cwd: string, agente: string, env: Record<string, string>): { codigo: number; cadena?: ReglaPlano[]; error: string } {
  const proc = Bun.spawnSync([binario, "debug", "agent", agente], {
    cwd,
    env,
    stdout: "pipe",
    stderr: "pipe",
    timeout: 120000,
  });
  const stderr = proc.stderr.toString().trim();
  if (proc.exitCode !== 0) return { codigo: proc.exitCode, error: stderr };
  const salida = JSON.parse(proc.stdout.toString()) as { permission: ReglaPlano[] };
  return { codigo: 0, cadena: salida.permission, error: stderr };
}

function mulberry32(semilla: number): () => number {
  let estado = semilla >>> 0;
  return () => {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = Math.imul(estado ^ (estado >>> 15), 1 | estado);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function elegir<T>(rng: () => number, lista: readonly T[]): T {
  return lista[Math.floor(rng() * lista.length)]!;
}

interface CasoGenerado {
  readonly id: string;
  readonly globalRaw: string;
  readonly proyectoRaw: string;
  readonly sonda?: {
    readonly herramienta: "read" | "edit" | "bash";
    readonly objetivo: string;
    readonly argumentos: Readonly<Record<string, string>>;
  };
}

function generarCasos(semilla: number, cantidad: number): CasoGenerado[] {
  const rng = mulberry32(semilla);
  const efectos = ["allow", "ask", "deny"] as const;
  const patronesRead = ["*", "*.env", "src/*.ts", "config/secretos.json"] as const;
  const patronesBash = ["*", "git *", "rm *", "ls *"] as const;
  const casos: CasoGenerado[] = [];

  for (let i = 0; i < cantidad; i++) {
    const modo = i % 5;
    let globalRaw = "{}";
    let proyectoRaw = "{}";
    let sonda: CasoGenerado["sonda"] | undefined;

    if (modo === 0) {
      // Combinacion escalar vs objeto en permission / agent.build.permission (patron de respuesta invertida)
      const escGlobal = rng() < 0.5;
      const effEsc = elegir(rng, efectos);
      const effEdit = elegir(rng, efectos);
      const effRead = elegir(rng, efectos);
      const effBash = elegir(rng, efectos);
      if (escGlobal) {
        globalRaw = JSON.stringify({ permission: effEsc, agent: { build: { permission: { "*": "ask", edit: effEdit } } } }, null, 2);
        proyectoRaw = JSON.stringify({ permission: { bash: effBash }, agent: { build: { permission: { read: effRead } } } }, null, 2);
      } else {
        globalRaw = JSON.stringify({ permission: { read: effRead, edit: effEdit } }, null, 2);
        proyectoRaw = JSON.stringify({ permission: effBash, agent: { build: { permission: effEsc } } }, null, 2);
      }
      if (i === 0 || i === 5) {
        sonda = { herramienta: "read", objetivo: "src/app.ts", argumentos: { filePath: "<PROYECTO>/src/app.ts" } };
      }
    } else if (modo === 1) {
      // Claves duplicadas en el mismo objeto JSON + precedencia global vs proyecto
      const p1 = elegir(rng, patronesBash);
      const p2 = elegir(rng, patronesBash);
      const e1 = elegir(rng, efectos);
      const e2 = elegir(rng, efectos);
      const e3 = elegir(rng, efectos);
      globalRaw = `{\n  "permission": {\n    "bash": {\n      "${p1}": "${e1}"\n    }\n  },\n  "permission": {\n    "bash": {\n      "${p2}": "${e2}"\n    }\n  }\n}`;
      proyectoRaw = JSON.stringify({ agent: { build: { permission: { bash: { [p1]: e3 } } } } }, null, 2);
      if (i === 1) sonda = { herramienta: "bash", objetivo: "rm -rf tmp", argumentos: { command: "rm -rf tmp", description: "Sonda diferencial" } };
    } else if (modo === 2) {
      // BOM UTF-8 y archivo vacio con reglas variadas de read/edit
      const pat = elegir(rng, patronesRead);
      const eff = elegir(rng, efectos);
      const cfg = JSON.stringify({ permission: { read: { [pat]: eff }, edit: elegir(rng, efectos) } }, null, 2);
      if (rng() < 0.5) {
        globalRaw = `\uFEFF${cfg}`;
        proyectoRaw = "";
      } else {
        globalRaw = "";
        proyectoRaw = `\uFEFF${cfg}`;
      }
    } else if (modo === 3) {
      // Precedencia de comodines con patrones solapados
      const e1 = elegir(rng, efectos);
      const e2 = elegir(rng, efectos);
      const e3 = elegir(rng, efectos);
      globalRaw = JSON.stringify({ permission: { read: { "*": e1, "src/*.ts": e2 } } }, null, 2);
      proyectoRaw = JSON.stringify({ permission: { read: { "*.env": e3, [elegir(rng, patronesRead)]: elegir(rng, efectos) } } }, null, 2);
      if (i === 3) sonda = { herramienta: "read", objetivo: "src/app.ts", argumentos: { filePath: "<PROYECTO>/src/app.ts" } };
    } else {
      // Combinacion mixta de herramientas y agente build
      globalRaw = JSON.stringify({
        permission: { "*": elegir(rng, efectos), webfetch: elegir(rng, efectos) },
        agent: { build: { permission: { edit: elegir(rng, efectos) } } },
      }, null, 2);
      proyectoRaw = JSON.stringify({
        permission: { read: { "*.env": elegir(rng, efectos), "*": elegir(rng, efectos) } },
        agent: { build: { permission: { bash: { [elegir(rng, patronesBash)]: elegir(rng, efectos) } } } },
      }, null, 2);
    }
    casos.push({ id: `gen-${String(i + 1).padStart(2, "0")}`, globalRaw, proyectoRaw, ...(sonda ? { sonda } : {}) });
  }
  return casos;
}

async function verificarDecisionEnVivo(
  binario: string,
  raizSrc: string,
  copia: { raiz: string; proyecto: string },
  directorio: string,
  hogar: string,
  env: Record<string, string>,
  agente: string,
  sonda: { herramienta: "read" | "edit" | "bash"; objetivo: string; argumentos: Readonly<Record<string, string>> },
  idCaso: string,
): Promise<void> {
  const args = Object.fromEntries(
    Object.entries(sonda.argumentos).map(([k, v]) => [k, v.replaceAll("<PROYECTO>", copia.proyecto).replaceAll("<RAIZ>", copia.raiz)]),
  );
  const proveedor = crearProveedor(sonda.herramienta, args, "permisos");
  try {
    const aux = join(hogar, "proveedor-dif.json");
    writeFileSync(aux, JSON.stringify({
      provider: {
        simulado: {
          npm: "@ai-sdk/openai-compatible",
          name: "Simulado diferencial",
          options: { baseURL: `http://127.0.0.1:${proveedor.servidor.port}/v1` },
          models: { permisos: { name: "Simulado", limit: { context: 32000, output: 2048 } } },
        },
      },
      model: "simulado/permisos",
    }));
    const envRun = { ...env, OPENCODE_CONFIG: aux };
    const proc = Bun.spawn([binario, "--print-logs", "run", "--agent", agente, "Ejecuta la accion local fija del proveedor."], {
      cwd: directorio,
      env: envRun,
      stdout: "pipe",
      stderr: "pipe",
      timeout: 120000,
    });
    const [stdout, stderr, exitCode] = await Promise.all([new Response(proc.stdout).text(), new Response(proc.stderr).text(), proc.exited]);
    if (exitCode !== 0) throw new Error(`opencode run fallo (${exitCode}) en ${idCaso}: ${stderr.trim()}`);
    const evals = normalizarEvaluaciones(extraerEvaluaciones(`${stdout}\n${stderr}`), copia.raiz);
    const evaluada = evals.find(e => e.sujeto === sonda.herramienta) ?? evals[0];
    const rige = ejecutarRigePermiso(raizSrc, directorio, agente, sonda.herramienta, sonda.objetivo, env);
    if (!evaluada) {
      if (rige.ofrecida) {
        throw new Error(`OpenCode no ofrecio ${sonda.herramienta} en ${idCaso}, pero RIGE informo ofrecida=true (${rige.decision}).`);
      }
      return;
    }
    if (!rige.ofrecida) {
      throw new Error(`OpenCode evaluo ${sonda.herramienta} (${evaluada.regla.action}) en ${idCaso}, pero RIGE informo ofrecida=false.`);
    }
    if (rige.decision !== evaluada.regla.action) {
      throw new Error(`Divergencia de decision en ${idCaso}: OpenCode=${evaluada.regla.action}, RIGE=${rige.decision}.`);
    }
  } finally {
    proveedor.servidor.stop(true);
  }
}

async function ejecutar(): Promise<number> {
  const args = process.argv.slice(2);
  const uso = "Uso: bun run diferencial --raiz <directorio global de npm> [--semilla <entero>]";
  if (args[0] !== "--raiz" || !args[1]?.trim() || args[1].startsWith("--")) throw new Error(uso);
  let semilla = 20261202;
  for (let i = 2; i < args.length; i++) {
    if (args[i] === "--semilla" && args[i + 1] && /^\d+$/.test(args[i + 1]!)) semilla = Number(args[++i]);
    else throw new Error(uso);
  }

  const raizSrc = resolve(import.meta.dir, "..");
  const binario = resolve(args[1], "opencode-ai/bin/opencode.exe");
  const hash = createHash("sha256").update(readFileSync(binario)).digest("hex");
  const plataforma = `${process.platform === "win32" ? "windows" : process.platform}-${process.arch}`;
  const variante = Object.hasOwn(hashes, plataforma)
    ? Object.entries(hashes[plataforma]!).find(([, h]) => h === hash)?.[0]
    : undefined;
  if (!variante) throw new Error(`Binario no verificado (${plataforma}); SHA-256: ${hash}`);

  const hogarVer = mkdtempSync(join(tmpdir(), "rige-dif-ver-"));
  try {
    const v = Bun.spawnSync([binario, "--version"], { env: entornoAislado(hogarVer), stdout: "pipe", stderr: "pipe", timeout: 120000 });
    if (v.exitCode !== 0 || v.stdout.toString().trim() !== "1.18.25") {
      throw new Error(`Version nativa inesperada: ${v.stdout.toString().trim()}`);
    }
  } finally {
    rmSync(hogarVer, { recursive: true, force: true });
  }

  console.log(`diferencial binario: ${variante}@1.18.25 | semilla=${semilla}`);
  let fallos = 0;

  // Bloque A: los 5 escenarios de divergencia encontrados el 13/11 (v6-*)
  const escenariosV6 = [
    "v6-permiso-cadena-fusion",
    "v6-clave-duplicada",
    "v6-plurales-v2",
    "v6-config-invalida",
    "v6-bom-vacio",
  ] as const;

  for (const nombre of escenariosV6) {
    const refPath = join(raizSrc, "pruebas/escenarios", nombre, "REFERENCIA.json");
    const ref = JSON.parse(readFileSync(refPath, "utf8")) as ReferenciaEntorno & {
      procedencia: { directorio: string; hogar: string; fallaEsperada?: boolean | "sintaxis" | "configuracion"; git?: "raiz" | "proyecto" | "sintetico" | "ninguno" };
      agente: string;
    };
    const copia = copiarEscenario(nombre, { git: ref.procedencia.git ?? "raiz" });
    try {
      const hogar = join(copia.raiz, ref.procedencia.hogar);
      const env = { ...entornoDeReferencia(ref, copia), OPENCODE_DISABLE_EXTERNAL_SKILLS: "true" };
      const cwd = join(copia.raiz, ref.procedencia.directorio);
      prepararGitReferencia(copia, ref.procedencia.git ?? "raiz", cwd, env, nombre);

      const bin = ejecutarBinarioCadena(binario, cwd, ref.agente, env);
      const rige = ejecutarRigeReglas(raizSrc, cwd, ref.agente, env);

      if (ref.procedencia.fallaEsperada) {
        if (bin.codigo === 0 || rige.codigo === 0) {
          throw new Error(`Falla esperada no coincidente en ${nombre}: binario=${bin.codigo}, RIGE=${rige.codigo}`);
        }
        console.log(`  [A] ${nombre}: ok (falla coincidente)`);
        continue;
      }

      if (bin.codigo !== 0 || rige.codigo !== 0 || !bin.cadena || !rige.cadena) {
        throw new Error(`Error inesperado en ${nombre}: binario=${bin.codigo} (${bin.error}), RIGE=${rige.codigo} (${rige.error})`);
      }
      const nBin = normalizarReglas(bin.cadena, cwd, hogar);
      const nRige = normalizarReglas(rige.cadena, cwd, hogar);
      const difs = comparar({ cadena: nBin }, { cadena: nRige });
      if (difs.length) throw new Error(`Diferencia en ${nombre}: ${JSON.stringify(difs)}`);

      if (nombre === "v6-permiso-cadena-fusion") {
        await verificarDecisionEnVivo(binario, raizSrc, copia, cwd, hogar, env, ref.agente, {
          herramienta: "read", objetivo: "src/index.ts", argumentos: { filePath: "<PROYECTO>/src/index.ts" },
        }, `${nombre}/read`);
      }
      console.log(`  [A] ${nombre}: ok`);
    } catch (e) {
      console.error(`  [A] ${nombre}: FALLO -> ${e instanceof Error ? e.message : String(e)}`);
      fallos++;
    } finally {
      copia.borrar();
    }
  }

  // Bloque B: 20 casos limite generados deterministamente con semilla fija
  const generados = generarCasos(semilla, 20);
  for (const caso of generados) {
    const rootTmp = mkdtempSync(join(tmpdir(), `rige-dif-${caso.id}-`));
    try {
      const hogar = join(rootTmp, "hogar");
      const cfgDir = join(hogar, ".config/opencode");
      const proyecto = join(rootTmp, "proyecto");
      mkdirSync(cfgDir, { recursive: true });
      mkdirSync(join(proyecto, "src"), { recursive: true });
      writeFileSync(join(proyecto, "src/app.ts"), "// prueba diferencial\n");
      writeFileSync(join(cfgDir, "opencode.json"), caso.globalRaw, "utf8");
      writeFileSync(join(proyecto, "opencode.json"), caso.proyectoRaw, "utf8");

      const env = entornoAislado(hogar);
      prepararGitReferencia({ raiz: rootTmp, proyecto }, "raiz", proyecto, env, caso.id);

      const bin = ejecutarBinarioCadena(binario, proyecto, "build", env);
      const rige = ejecutarRigeReglas(raizSrc, proyecto, "build", env);
      if (bin.codigo !== 0 || rige.codigo !== 0 || !bin.cadena || !rige.cadena) {
        throw new Error(`Ejecucion fallida en ${caso.id}: binario=${bin.codigo}, RIGE=${rige.codigo}`);
      }
      const nBin = normalizarReglas(bin.cadena, proyecto, hogar);
      const nRige = normalizarReglas(rige.cadena, proyecto, hogar);
      const difs = comparar({ cadena: nBin }, { cadena: nRige });
      if (difs.length) throw new Error(`Divergencia en ${caso.id} (semilla=${semilla}): ${JSON.stringify(difs)}`);

      if (caso.sonda) {
        await verificarDecisionEnVivo(binario, raizSrc, { raiz: rootTmp, proyecto }, proyecto, hogar, env, "build", caso.sonda, caso.id);
      }
      console.log(`  [B] ${caso.id}: ok${caso.sonda ? ` (+run ${caso.sonda.herramienta})` : ""}`);
    } catch (e) {
      console.error(`  [B] ${caso.id}: FALLO -> ${e instanceof Error ? e.message : String(e)}`);
      fallos++;
    } finally {
      rmSync(rootTmp, { recursive: true, force: true });
    }
  }

  console.log(`diferencial resumen: ${25 - fallos}/25 aprobados, ${fallos} fallidos.`);
  return fallos === 0 ? 0 : 1;
}

if (import.meta.main) {
  try { process.exitCode = await ejecutar(); }
  catch (error) { console.error(error instanceof Error ? error.message : String(error)); process.exitCode = 1; }
}
