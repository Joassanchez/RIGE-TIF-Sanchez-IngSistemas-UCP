import { describe, expect, test } from "bun:test";
import type { Resolucion } from "../dominio/resolucion/tipos";
import type { PuertoResoluciones, ResolucionGuardada } from "./puertos";
import { conCacheResoluciones } from "./cache-resoluciones";
import { errorResolucionInexistente } from "./errores";

const resolucionDe = (proyecto: string): Resolucion => ({
  formato: 2,
  identidad: { herramienta: "ficticia", version: "1.0" },
  proyecto,
  prefijoAgente: ["agent"],
  declaraciones: [],
  contexto: { proyecto, plataforma: "linux", parametros: {}, declaraciones: [] },
  reglas: {},
  entradas: [],
  resumenEntradas: "0".repeat(64),
  valores: [],
  noResueltas: [],
  eliminadas: [],
});

describe("conCacheResoluciones", () => {
  test("invalida solo el proyecto guardado para no servir fotos expulsadas por retencion", () => {
    const almacen = new Map<number, ResolucionGuardada>();
    let lecturas = 0;
    let siguienteId = 1;
    const base: PuertoResoluciones = {
      guardar(resolucion, instante) {
        const id = siguienteId++;
        almacen.set(id, { id, instante, resolucion });
        // Simula retencion expulsando id=1 del proyecto A al guardar el segundo.
        if (id === 3) almacen.delete(1);
        return { exito: true, valor: id };
      },
      leer(id) {
        lecturas++;
        const guardada = almacen.get(id);
        return guardada ? { exito: true, valor: guardada } : { exito: false, error: errorResolucionInexistente(id) };
      },
      listar: () => ({ exito: true, valor: [] }),
      listarProyectosRecientes: () => ({ exito: true, valor: [] }),
    };

    const conCache = conCacheResoluciones(base, 5);
    expect(conCache.guardar(resolucionDe("/proy-a"), "2026-12-10T00:00:00Z")).toEqual({ exito: true, valor: 1 });
    expect(conCache.guardar(resolucionDe("/proy-b"), "2026-12-10T00:00:01Z")).toEqual({ exito: true, valor: 2 });

    expect(conCache.leer(1).exito).toBe(true);
    expect(conCache.leer(2).exito).toBe(true);
    expect(conCache.leer(1).exito).toBe(true);
    expect(lecturas).toBe(2);

    expect(conCache.guardar(resolucionDe("/proy-a"), "2026-12-10T00:00:02Z")).toEqual({ exito: true, valor: 3 });

    // /proy-b sigue en cache (no se vuelve a leer); /proy-a fue invalidado y refleja el borrado por retencion.
    expect(conCache.leer(2).exito).toBe(true);
    expect(lecturas).toBe(2);
    expect(conCache.leer(1)).toEqual({ exito: false, error: errorResolucionInexistente(1) });
    expect(lecturas).toBe(3);
  });
});
