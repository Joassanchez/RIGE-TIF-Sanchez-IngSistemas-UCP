import { afterEach, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, realpathSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { borrarTemporal } from "../../../pruebas/utilidades/borrar-temporal";
import { adaptadorOpenCode } from "../opencode/adaptador";
import { EntornoLecturaSistema, existenciaSistema } from "../infraestructura/sistema/entorno-lectura";
import { ObservadorEntradasSistema } from "../infraestructura/sistema/observador-entradas";
import { crearPersistenciaSqlite } from "../infraestructura/sqlite/resoluciones";
import type { CambioObservado } from "./observacion";
import type { PuertoObservador } from "./puertos";
import { versionRige } from "./respuestas";
import { ServicioRige } from "./servicio";

const temporales: string[] = [];
afterEach(() => {
  for (const t of temporales.splice(0)) borrarTemporal(t);
});

function preparar(observador: PuertoObservador | undefined, configuracionVariable = false) {
  // Forma canónica (larga) del temporal: el proyecto se informa canonicalizado y HOME tal como llega;
  // con TEMP en 8.3 ambos lados deben partir de la misma forma para compararse como cadenas.
  const temporal = realpathSync.native(mkdtempSync(join(tmpdir(), "rige-observacion-")));
  temporales.push(temporal);
  const hogar = join(temporal, "hogar");
  const proyecto = join(temporal, "proyecto");
  const global = join(hogar, ".config", "opencode");
  const almacenDir = join(temporal, "almacen");
  const externa = join(temporal, "externa", "rige-config.json");
  mkdirSync(global, { recursive: true });
  mkdirSync(proyecto, { recursive: true });
  mkdirSync(almacenDir, { recursive: true });
  mkdirSync(join(temporal, "externa"), { recursive: true });
  writeFileSync(join(proyecto, "opencode.json"), JSON.stringify({ agent: { build: { temperature: 0.2 } } }));
  const entorno = new EntornoLecturaSistema({
    entorno: {
      HOME: hogar, USERPROFILE: hogar, LOCALAPPDATA: almacenDir,
      ...(configuracionVariable ? { OPENCODE_CONFIG: externa } : {}),
    },
    plataforma: process.platform,
  });
  const reloj = { ahora: () => "2026-12-12T10:00:00.000Z" };
  const servicio = new ServicioRige({
    adaptador: adaptadorOpenCode,
    entorno,
    configuracion: { leer: () => ({ exito: true, valor: { puerto: 4747, directorioAlmacen: almacenDir } }) },
    existencia: existenciaSistema,
    reloj,
    ...(observador ? { observador } : {}),
    crearPersistencia: (dir, lectura, lim) => crearPersistenciaSqlite(dir, lectura, versionRige, lim),
  });
  const web = servicio.casosWeb();
  if (!web.exito) throw new Error(web.error.mensaje);
  const observar = web.valor.casos.observarProyecto;
  if (!observar) throw new Error("Sin observarProyecto");
  return { proyecto, global, hogar, externa, observar };
}

const normalizar = (ruta: string) => ruta.replaceAll("\\", "/");

describe("H-5 (C-05) el aviso de cambios vigila todas las vías de archivo observables", () => {
  test("incluye los revisados de global, .opencode, OPENCODE_CONFIG, Markdown y administrada; no los nombres de variables", () => {
    const rutas: string[] = [];
    const doble: PuertoObservador = {
      observar: (r) => { rutas.push(...r); return { cerrar() {} }; },
    };
    const { proyecto, global, hogar, externa, observar } = preparar(doble, true);
    const suscripcion = observar(proyecto, () => {});
    expect(suscripcion.exito).toBe(true);
    const vigiladas = new Set(rutas.map(normalizar));
    for (const esperada of [
      join(global, "opencode.json"),
      join(global, "config.json"),
      join(proyecto, ".opencode"),
      join(hogar, ".opencode"),
      externa,
      join(proyecto, "opencode.jsonc"),
    ]) {
      expect(vigiladas.has(normalizar(esperada))).toBe(true);
    }
    expect([...vigiladas].some((ruta) => /\/opencode\/opencode\.json$/.test(ruta) && !ruta.startsWith(normalizar(hogar)))).toBe(true);
    expect([...vigiladas].filter((ruta) => !ruta.includes("/"))).toEqual([]);
  });

  test("crear un archivo global ausente produce el evento", async () => {
    const observador = new ObservadorEntradasSistema({ reloj: { ahora: () => "2026-12-12T10:00:00.000Z" }, debounceMs: 20, plataforma: process.platform });
    const { proyecto, global, observar } = preparar(observador);
    const cambios: CambioObservado[] = [];
    const suscripcion = observar(proyecto, (cambio) => cambios.push(cambio));
    if (!suscripcion.exito) throw new Error(suscripcion.error.mensaje);
    try {
      await Bun.sleep(60);
      writeFileSync(join(global, "opencode.json"), JSON.stringify({ agent: { build: { temperature: 0.5 } } }));
      const limite = Date.now() + 3000;
      while (Date.now() < limite && !cambios.some((c) => c.archivo === "opencode.json")) await Bun.sleep(25);
      expect(cambios.some((c) => normalizar(c.ruta) === normalizar(join(global, "opencode.json")))).toBe(true);
    } finally {
      suscripcion.valor.cerrar();
    }
  });
});
