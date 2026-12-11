import type { Database } from "bun:sqlite";
import type { Resolucion } from "../../dominio/resolucion/tipos";
import type { Resultado } from "../../dominio/resultado";
import { limitesPorDefecto, type LimitesEjecucion } from "../../aplicacion/limites";
import {
  errorAlmacenSinEsquema,
  errorResolucionInexistente,
  type ErrorUso,
  type PersistenciaRige,
  type ProyectoReciente,
  type PuertoExistenciaAlmacen,
  type PuertoResoluciones,
  type ResolucionGuardada,
  type ResumenResolucion,
} from "../../aplicacion/puertos";
import { AlmacenSqlite } from "./esquema";

export class RepositorioResolucionesSqlite implements PuertoResoluciones {
  private readonly almacen: AlmacenSqlite;
  private readonly retencion: number;
  private readonly recientesMax: number;

  constructor(
    directorio: string,
    lectura: PuertoExistenciaAlmacen,
    private readonly versionRige: string,
    almacenExistente?: AlmacenSqlite,
    limites?: Pick<LimitesEjecucion, "retencionPorProyecto" | "recientesMax" | "busyTimeoutMs">,
  ) {
    this.almacen = almacenExistente ?? new AlmacenSqlite(directorio, lectura, limites?.busyTimeoutMs);
    this.retencion = limites?.retencionPorProyecto ?? limitesPorDefecto.retencionPorProyecto;
    this.recientesMax = limites?.recientesMax ?? limitesPorDefecto.recientesMax;
  }

  private conBase<T>(soloLectura: boolean, operar: (base: Database) => Resultado<T, ErrorUso>): Resultado<T, ErrorUso> {
    return this.almacen.abrirValidada(soloLectura, base => operar(base));
  }

  guardar(resolucion: Resolucion, instante: string): Resultado<number, ErrorUso> {
    return this.conBase(false, (base) => {
      base.query("INSERT INTO proyecto (ruta) VALUES (?) ON CONFLICT(ruta) DO NOTHING").run(resolucion.proyecto);
      const proyecto = base.query<{ id: number }, [string]>("SELECT id FROM proyecto WHERE ruta = ?").get(resolucion.proyecto);
      if (proyecto === null) throw new Error("No se encontró el proyecto recién registrado");
      const alta = base.query(`INSERT INTO resolucion (proyecto_id, instante, resumen_entradas, herramienta,
        version_herramienta, version_rige, formato_documento, documento) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).run(
        proyecto.id, instante, resolucion.resumenEntradas, resolucion.identidad.herramienta,
        resolucion.identidad.version, this.versionRige, resolucion.formato, JSON.stringify(resolucion));
      const id = Number(alta.lastInsertRowid);
      const insertarEntrada = base.query(`INSERT INTO entrada_leida
        (resolucion_id, orden, via, referencia, resumen, condicion) VALUES (?, ?, ?, ?, ?, ?)`);
      for (const entrada of resolucion.entradas) {
        insertarEntrada.run(id, entrada.orden, entrada.via, entrada.referencia, entrada.resumen, entrada.condicion);
      }
      base.query(`DELETE FROM resolucion WHERE id IN (
        SELECT id FROM resolucion WHERE proyecto_id = ? ORDER BY instante DESC, id DESC LIMIT -1 OFFSET ?
      )`).run(proyecto.id, this.retencion);
      return { exito: true, valor: id } as const;
    });
  }

  leer(id: number): Resultado<ResolucionGuardada, ErrorUso> {
    return this.conBase(true, (base) => {
      const fila = base.query<{ id: number; instante: string; formato_documento: number; documento: string }, [number]>(
        "SELECT id, instante, formato_documento, documento FROM resolucion WHERE id = ?",
      ).get(id);
      if (fila === null) return { exito: false, error: errorResolucionInexistente(id) };
      if (fila.formato_documento !== 2) return { exito: false, error: errorAlmacenSinEsquema };
      let documento: unknown;
      try {
        documento = JSON.parse(fila.documento);
      } catch {
        return { exito: false, error: errorAlmacenSinEsquema };
      }
      if (typeof documento !== "object" || documento === null || !("formato" in documento) || documento.formato !== 2
        || !("contexto" in documento) || typeof documento.contexto !== "object" || documento.contexto === null
        || Array.isArray(documento.contexto)) {
        return { exito: false, error: errorAlmacenSinEsquema };
      }
      return { exito: true, valor: { id: fila.id, instante: fila.instante, resolucion: documento as Resolucion } };
    });
  }

  listar(proyecto: string): Resultado<readonly ResumenResolucion[], ErrorUso> {
    return this.conBase(true, (base) => ({ exito: true, valor: base.query<ResumenResolucion, [string]>(
      `SELECT r.id, r.instante, r.resumen_entradas AS resumenEntradas FROM resolucion r
        JOIN proyecto p ON p.id = r.proyecto_id WHERE p.ruta = ? ORDER BY r.instante DESC, r.id DESC`,
    ).all(proyecto) }));
  }

  listarProyectosRecientes(): Resultado<readonly ProyectoReciente[], ErrorUso> {
    return this.conBase(true, base => ({ exito: true, valor: base.query<ProyectoReciente, [number]>(`
      WITH fotos AS (
        SELECT p.ruta AS proyecto, r.id, r.instante,
          COUNT(*) OVER (PARTITION BY r.proyecto_id) AS cantidad,
          ROW_NUMBER() OVER (PARTITION BY r.proyecto_id ORDER BY r.instante DESC, r.id DESC) AS fila
        FROM resolucion r JOIN proyecto p ON p.id = r.proyecto_id
      )
      SELECT proyecto, id, instante, cantidad FROM fotos WHERE fila = 1
      ORDER BY instante DESC, id DESC LIMIT ?
    `).all(this.recientesMax) }));
  }
}

export function crearPersistenciaSqlite(
  directorio: string,
  lectura: PuertoExistenciaAlmacen,
  versionRige: string,
  limites?: Pick<LimitesEjecucion, "retencionPorProyecto" | "recientesMax" | "busyTimeoutMs">,
): PersistenciaRige {
  const almacen = new AlmacenSqlite(directorio, lectura, limites?.busyTimeoutMs);
  const resoluciones = new RepositorioResolucionesSqlite(directorio, lectura, versionRige, almacen, limites);
  return { almacen, resoluciones };
}
