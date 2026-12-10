import { afterEach, describe, expect, test } from "bun:test";
import { Database } from "bun:sqlite";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, truncateSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { Resolucion } from "../../paquetes/nucleo/resolucion/tipos";
import { AlmacenSqlite, abrirConexion } from "../../paquetes/rige/adaptadores/almacen-sqlite/esquema";
import { RepositorioResolucionesSqlite } from "../../paquetes/rige/adaptadores/almacen-sqlite/resoluciones";
import { ConfiguracionSistema } from "../../paquetes/rige/adaptadores/sistema/configuracion";
import { versionRige } from "../../paquetes/rige/aplicacion/respuestas/estado";
import { adaptadorFicticio } from "../utilidades/adaptador-ficticio";
import { borrarTemporal } from "../utilidades/borrar-temporal";
import { crearEntornoMemoria } from "../utilidades/entorno-memoria";
import { resolver } from "../utilidades/resolver";

const temporales: string[] = [];
const conexiones: Database[] = [];
const instante = "2026-12-07T12:00:00.000Z";

function crearTemporal(prefijo: string): string {
  const ruta = mkdtempSync(join(tmpdir(), prefijo));
  temporales.push(ruta);
  return ruta;
}

function crearDocumento(proyecto = "/proyecto-resiliencia"): Resolucion {
  const res = resolver(
    adaptadorFicticio,
    proyecto,
    crearEntornoMemoria({
      archivos: {
        [`${proyecto}/capa-b.json`]: '{"modelo":"primero"}',
        [`${proyecto}/capa-a.json`]: '{"modelo":"segundo"}',
      },
    }),
  );
  if (!res.exito) throw new Error(res.error.mensaje);
  return res.valor;
}

afterEach(() => {
  for (const base of conexiones.splice(0)) {
    try {
      base.close();
    } catch {
      // Cierre tolerante en limpieza de prueba.
    }
  }
  for (const ruta of temporales.splice(0)) borrarTemporal(ruta);
});

describe("SQLite · resiliencia ante contención, corrupción y rutas hostiles", () => {
  test("contención SQLITE_BUSY falla de forma controlada con busyTimeoutMs 0 y se recupera tras ROLLBACK/COMMIT", () => {
    const temporal = crearTemporal("rige-sqlite-busy-");
    const almacenDir = join(temporal, "almacen");
    const almacen = new AlmacenSqlite(almacenDir, { existe: existsSync });
    expect(almacen.preparar().exito).toBe(true);

    const rutaDb = join(almacenDir, "rige.db");
    const repo = new RepositorioResolucionesSqlite(almacenDir, { existe: existsSync }, versionRige, almacen);

    const bloqueante = new Database(rutaDb);
    conexiones.push(bloqueante);
    bloqueante.exec("BEGIN EXCLUSIVE");

    const contendiente = abrirConexion(rutaDb, false, 0);
    conexiones.push(contendiente);
    let falloBusy: unknown;
    try {
      contendiente.exec("BEGIN IMMEDIATE");
    } catch (error) {
      falloBusy = error;
    } finally {
      contendiente.close();
      conexiones.pop();
    }
    expect(falloBusy).toBeInstanceOf(Error);
    expect(String(falloBusy)).toMatch(/locked|busy/i);

    // Tras liberar con ROLLBACK y luego probar también tras COMMIT, el repositorio opera normalmente.
    bloqueante.exec("ROLLBACK");
    const g1 = repo.guardar(crearDocumento("/proyecto-1"), instante);
    expect(g1.exito).toBe(true);

    bloqueante.exec("BEGIN EXCLUSIVE");
    bloqueante.exec("COMMIT");
    const g2 = repo.guardar(crearDocumento("/proyecto-2"), instante);
    expect(g2.exito).toBe(true);
    if (g1.exito && g2.exito) {
      expect(repo.leer(g1.valor).exito).toBe(true);
      expect(repo.leer(g2.valor).exito).toBe(true);
    }
  });

  test("rechaza JSON corrupto o estructura inválida en tabla como ErrorUso sin modificar bytes", () => {
    const temporal = crearTemporal("rige-sqlite-json-");
    const almacenDir = join(temporal, "almacen");
    const almacen = new AlmacenSqlite(almacenDir, { existe: existsSync });
    expect(almacen.preparar().exito).toBe(true);

    const repo = new RepositorioResolucionesSqlite(almacenDir, { existe: existsSync }, versionRige, almacen);
    const marca = "MARCA_JSON_CORRUPTO_1234567890";
    const alta = repo.guardar(crearDocumento(`/${marca}`), instante);
    expect(alta.exito).toBe(true);
    if (!alta.exito) throw new Error(alta.error.mensaje);

    // Insertar JSON sintácticamente válido pero con forma incompatible de Resolucion.
    const db = new Database(join(almacenDir, "rige.db"));
    conexiones.push(db);
    db.run(
      `INSERT INTO resolucion (proyecto_id, instante, resumen_entradas, herramienta, version_herramienta, version_rige, formato_documento, documento)
       VALUES (1, ?, ?, 'ficticia', '1', ?, 2, ?)`,
      [instante, "a".repeat(64), versionRige, JSON.stringify({ formato: 2, contexto: null })],
    );
    const idEstructuraInvalida = Number(db.query<{ id: number }, []>("SELECT last_insert_rowid() AS id").get()!.id);
    db.exec("PRAGMA wal_checkpoint(TRUNCATE)");
    db.close();
    conexiones.pop();

    const leidaEstructura = repo.leer(idEstructuraInvalida);
    expect(leidaEstructura).toMatchObject({ exito: false, error: { codigo: "almacen-sin-esquema" } });

    // En copia separada, corromper literalmente los bytes del JSON guardado dentro de rige.db.
    const copiaDir = join(temporal, "copia-corrupta");
    mkdirSync(copiaDir, { recursive: true });
    const copiaDb = join(copiaDir, "rige.db");
    copyFileSync(join(almacenDir, "rige.db"), copiaDb);

    const bytesOriginales = readFileSync(copiaDb);
    const patronJson = Buffer.from(`"proyecto":"/${marca}`, "ascii");
    const indice = bytesOriginales.indexOf(patronJson);
    expect(indice).toBeGreaterThan(-1);
    const bytesAlterados = Buffer.from(bytesOriginales);
    Buffer.from('{{{{{{{{{{{{{{{{{{{{{{{{{{{{{{', "ascii").copy(bytesAlterados, indice);
    writeFileSync(copiaDb, bytesAlterados);

    const antes = readFileSync(copiaDb);
    const repoCopia = new RepositorioResolucionesSqlite(copiaDir, { existe: existsSync }, versionRige);
    const resultadoCorrupto = repoCopia.leer(alta.valor);
    expect(resultadoCorrupto).toMatchObject({ exito: false, error: { codigo: "almacen-sin-esquema" } });
    expect(readFileSync(copiaDb)).toEqual(antes);
  });

  test("base truncada en copia separada falla sin crash no manejado ni sobrescritura", () => {
    const temporal = crearTemporal("rige-sqlite-trunc-");
    const origenDir = join(temporal, "origen");
    const almacenOrigen = new AlmacenSqlite(origenDir, { existe: existsSync });
    expect(almacenOrigen.preparar().exito).toBe(true);

    const copiaDir = join(temporal, "truncada");
    mkdirSync(copiaDir, { recursive: true });
    const copiaDb = join(copiaDir, "rige.db");
    copyFileSync(join(origenDir, "rige.db"), copiaDb);
    truncateSync(copiaDb, 64);

    const antes = readFileSync(copiaDb);
    const almacenTruncado = new AlmacenSqlite(copiaDir, { existe: existsSync });
    const repoTruncado = new RepositorioResolucionesSqlite(copiaDir, { existe: existsSync }, versionRige, almacenTruncado);

    expect(() => almacenTruncado.consultar()).toThrow();
    expect(() => repoTruncado.leer(1)).toThrow();
    expect(readFileSync(copiaDb)).toEqual(antes);
  });

  test("rechaza creación de almacén cuando el directorio padre es un archivo ordinario", () => {
    const temporal = crearTemporal("rige-sqlite-padre-archivo-");
    const archivoPadre = join(temporal, "archivo-ordinario");
    writeFileSync(archivoPadre, "contenido-fijo", "utf8");
    const almacenHijo = join(archivoPadre, "almacen");

    const config = new ConfiguracionSistema({
      entorno: { RIGE_ALMACEN: almacenHijo },
      rutaArchivo: join(temporal, "rige.env"),
      plataforma: process.platform,
    });
    const lecturaConfig = config.leer();
    expect(lecturaConfig.exito).toBe(false);
    if (!lecturaConfig.exito) {
      expect(lecturaConfig.error.codigo).toBe("configuracion-invalida");
    }

    const almacen = new AlmacenSqlite(almacenHijo, { existe: existsSync });
    expect(() => almacen.preparar()).toThrow();
    expect(readFileSync(archivoPadre, "utf8")).toBe("contenido-fijo");
  });
});
