// Paridad permanente de la CLI con la versión medida v1.0.0 (606fb04, S-01).
// Ejecuta la CLI congelada pruebas/datos/cli-606fb04.bun.txt y la CLI actual sobre los escenarios de
// pruebas/escenarios/MANIFIESTO.json, con las consultas del comparador de la evidencia
// (01-relevamiento/evidencia/paridad-cli-v100-v200_20261211.ts.txt) en --json, almacenes separados y
// entorno aislado. Exige igualdad de código, stdout y stderr; la única normalización es el literal
// "versionRige" (pruebas/utilidades/version-rige.ts).
// Uso: bun run paridad (todos los escenarios del manifiesto). La prueba pruebas/regresion/paridad-v100.test.ts
// llama a compararParidadV100 con la misma configuración.
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { availableParallelism, tmpdir } from "node:os";
import { delimiter, join, resolve } from "node:path";
import { borrarTemporal } from "../pruebas/utilidades/borrar-temporal";
import { crearEntornoAislado } from "../pruebas/utilidades/entorno-aislado";
import { copiarEscenario } from "../pruebas/utilidades/escenario";
import { crearInstalacionOpenCode } from "../pruebas/utilidades/instalacion-opencode";
import { normalizarVersionRige } from "../pruebas/utilidades/version-rige";

const raiz = resolve(import.meta.dir, "..");

interface EscenarioManifiesto {
  readonly id: string;
  readonly agentes?: readonly string[];
  readonly claves?: readonly string[];
  readonly consultas?: readonly { agente: string; herramienta: string; objetivo: string; sujeto?: string }[];
}

export interface Ejecucion { readonly codigo: number; readonly salida: string; readonly error: string }
export interface Diferencia { readonly escenario: string; readonly argumentos: readonly string[]; readonly v100: Ejecucion; readonly actual: Ejecucion }
export interface ResultadoParidad {
  readonly escenarios: readonly string[];
  readonly total: number;
  readonly porComando: Readonly<Record<string, number>>;
  readonly diferencias: readonly Diferencia[];
}

export function leerEscenarios(): readonly EscenarioManifiesto[] {
  return JSON.parse(readFileSync(join(raiz, "pruebas/escenarios/MANIFIESTO.json"), "utf8")).escenarios;
}

// Mismas consultas que el comparador de la evidencia, sin el --proyecto (se agrega al ejecutar).
export function consultasDe(esc: EscenarioManifiesto): string[][] {
  const comandos: string[][] = [["agentes"], ["entradas"], ["hallazgos"], ["hallazgos", "--explicar"]];
  for (const a of esc.agentes ?? []) {
    comandos.push(["valores", "--agente", a], ["reglas", "--agente", a]);
    for (const k of esc.claves ?? []) comandos.push(["valores", "--agente", a, "--clave", k]);
  }
  for (const q of esc.consultas ?? []) {
    const base = ["permiso", "--agente", q.agente, "--herramienta", q.herramienta, "--objetivo", q.objetivo];
    comandos.push(base, [...base, "--explicar"]);
    if (q.sujeto) comandos.push(["permiso", "--agente", q.agente, "--sujeto", q.sujeto, "--objetivo", q.objetivo]);
  }
  return comandos;
}

// Clase de comando para el recuento: valores --clave y permiso --sujeto son clases propias.
export function claseDe(consulta: readonly string[]): string {
  if (consulta[0] === "valores") return consulta.includes("--clave") ? "valores --clave" : "valores";
  if (consulta[0] === "permiso") return consulta.includes("--sujeto") ? "permiso --sujeto"
    : consulta.includes("--explicar") ? "permiso --herramienta --explicar" : "permiso --herramienta";
  return consulta[0] === "hallazgos" ? consulta.join(" ") : consulta[0]!;
}

// Copia los bytes congelados a un .js temporal, con la ubicación relativa del arranque de v1.0.0.
function prepararCongelada(temporal: string): string {
  const congelada = readFileSync(join(raiz, "pruebas/datos/cli-606fb04.bun.txt"));
  const procedencia = JSON.parse(readFileSync(join(raiz, "pruebas/datos/cli-606fb04.json"), "utf8"));
  if (procedencia.commit !== "606fb04cad2b4656ad6d7633d1703d21e11241c4") throw new Error("Procedencia de la CLI congelada distinta de 606fb04");
  const sha = createHash("sha256").update(congelada).digest("hex");
  if (sha !== procedencia.sha256) throw new Error(`SHA-256 de cli-606fb04.bun.txt distinto: ${sha}`);
  const programa = join(temporal, "congelada/paquetes/rige/arranque/rige.js");
  mkdirSync(resolve(programa, ".."), { recursive: true });
  writeFileSync(programa, congelada);
  return programa;
}

async function correr(programa: string, args: readonly string[], cwd: string, env: Record<string, string>): Promise<Ejecucion & { bytes: [Buffer, Buffer] }> {
  const p = Bun.spawn([process.execPath, programa, ...args], { cwd, env, stdout: "pipe", stderr: "pipe" });
  const [salida, error] = await Promise.all([new Response(p.stdout).arrayBuffer(), new Response(p.stderr).arrayBuffer()]);
  const bytes: [Buffer, Buffer] = [Buffer.from(salida), Buffer.from(error)];
  return { codigo: await p.exited, salida: bytes[0].toString("utf8"), error: bytes[1].toString("utf8"), bytes };
}

async function enParalelo<T>(tareas: readonly (() => Promise<T>)[], limite: number): Promise<T[]> {
  const resultados: T[] = new Array(tareas.length);
  let siguiente = 0;
  await Promise.all(Array.from({ length: Math.min(limite, tareas.length) }, async () => {
    while (siguiente < tareas.length) { const i = siguiente++; resultados[i] = await tareas[i]!(); }
  }));
  return resultados;
}

export async function compararParidadV100(opciones: { readonly escenarios?: readonly string[]; readonly concurrencia?: number } = {}): Promise<ResultadoParidad> {
  const manifiesto = leerEscenarios();
  const ids = opciones.escenarios ?? manifiesto.map(e => e.id);
  const concurrencia = opciones.concurrencia ?? Math.max(2, Math.min(8, availableParallelism()));
  const temporal = realpathSync.native(mkdtempSync(join(tmpdir(), "rige-paridad-v100-")));
  const diferencias: Diferencia[] = [];
  const porComando: Record<string, number> = {};
  let total = 0;
  try {
    const programas = { v100: prepararCongelada(temporal), actual: join(raiz, "paquetes/rige/arranque.ts") };
    const instalacion = join(temporal, "instalacion-falsa");
    crearInstalacionOpenCode(instalacion, "1.18.25");
    const pathActual = process.env.PATH ?? process.env.Path ?? "";
    for (const id of ids) {
      const esc = manifiesto.find(e => e.id === id);
      if (esc === undefined) throw new Error(`Escenario fuera del manifiesto: ${id}`);
      const e = copiarEscenario(id);
      try {
        const hogar = join(e.raiz, "hogar");
        const envs = {} as Record<keyof typeof programas, Record<string, string>>;
        for (const nombre of Object.keys(programas) as (keyof typeof programas)[]) {
          const almacen = join(e.raiz, `almacen-${nombre}`);
          mkdirSync(almacen);
          envs[nombre] = { ...crearEntornoAislado(hogar, { PATH: instalacion + delimiter + pathActual, SystemRoot: process.env.SystemRoot }),
            ProgramData: join(e.raiz, "administrada"), RIGE_ALMACEN: almacen, BUN_RUNTIME_TRANSPILER_CACHE_PATH: "0", RIGE_PUERTO: "1" };
          const r = await correr(programas[nombre], ["esquema"], e.proyecto, envs[nombre]);
          if (r.codigo !== 0) throw new Error(`esquema ${nombre} ${id}: ${r.error}`);
        }
        const consultas = consultasDe(esc);
        await enParalelo(consultas.map(consulta => async () => {
          const args = [consulta[0]!, "--proyecto", e.proyecto, ...consulta.slice(1), "--json"];
          const [a, b] = await Promise.all([correr(programas.v100, args, e.proyecto, envs.v100), correr(programas.actual, args, e.proyecto, envs.actual)]);
          const igual = a.codigo === b.codigo && a.bytes[0].equals(normalizarVersionRige(b.bytes[0])) && a.bytes[1].equals(normalizarVersionRige(b.bytes[1]));
          total++;
          porComando[claseDe(consulta)] = (porComando[claseDe(consulta)] ?? 0) + 1;
          if (!igual) diferencias.push({ escenario: id, argumentos: [...consulta, "--json"],
            v100: { codigo: a.codigo, salida: a.salida, error: a.error }, actual: { codigo: b.codigo, salida: b.salida, error: b.error } });
        }), concurrencia);
      } finally { e.borrar(); }
    }
  } finally { borrarTemporal(temporal); }
  return { escenarios: ids, total, porComando, diferencias };
}

if (import.meta.main) {
  const inicio = performance.now();
  const r = await compararParidadV100();
  const segundos = ((performance.now() - inicio) / 1000).toFixed(1);
  console.log(`escenarios ${r.escenarios.length} · casos ${r.total} · iguales ${r.total - r.diferencias.length} · distintos ${r.diferencias.length} · ${segundos} s`);
  console.log(JSON.stringify(r.porComando));
  for (const d of r.diferencias) console.error(JSON.stringify(d));
  process.exit(r.diferencias.length === 0 ? 0 : 1);
}
