import { describe, expect, test } from "bun:test";
import type { Resultado } from "../../paquetes/rige/dominio/resultado";
import type { PuertoAlmacen, PuertoConfiguracion } from "../../paquetes/rige/aplicacion/puertos";
import { analizarFuente, analizarGlobales, analizarManifiesto, comprobarGlobales } from "../utilidades/analisis-arquitectura";

test("T5-23 L-10 el shebang inicial no oculta imports prohibidos al scanner", () => {
  const codigo = 'import "node:fs";';
  const archivo = "paquetes/rige/dominio/sonda.ts";
  expect(analizarFuente(archivo, "#!/usr/bin/env bun\n" + codigo)).toEqual(analizarFuente(archivo, codigo));
  expect(analizarFuente(archivo, "#!/usr/bin/env bun\n" + codigo).length).toBeGreaterThan(0);
});

describe("M-1 imports entre paquetes por workspace", () => {
  test("rechaza rutas relativas y admite subpaths declarados", () => {
    expect(analizarFuente("paquetes/ui/sonda.ts", 'import "../rige/aplicacion/errores";').length).toBeGreaterThan(0);
    expect(analizarFuente("paquetes/ui/sonda.ts", 'import "@rige/contratos/salidas";', {
      dependencias: { "@rige/contratos": "workspace:*" },
    })).toEqual([]);
  });
});

describe("M-2 dependencias del workspace declaradas", () => {
  test("rechaza un subpath si falta su dependencia", () => {
    expect(analizarFuente("paquetes/ui/sonda.ts", 'import "@rige/contratos/salidas";', {
      dependencias: {},
    }).length).toBeGreaterThan(0);
  });
});

describe("M-6 globales limitados al borde autorizado", () => {
  const prohibidos = [
    ["rige/infraestructura/sistema/sonda.ts", 'Bun.write("archivo", "valor");'],
    ["rige/aplicacion/sonda.ts", "process.env;"],
    ["rige/cli/sonda.ts", 'Bun.spawn(["comando"]);'],
    ["rige/dominio/sonda.ts", "globalThis.process;"],
    ["rige/dominio/sonda.ts", 'Bun["write"]("archivo", "valor");'],
    ["rige/web/servidor.ts", 'Bun["serve"]({});'],
    ["rige/web/servidor.ts", "Bun.spawn([]);"],
  ] as const;
  test("rechaza los globales no autorizados", () => {
    expect(prohibidos.map(caso => {
      const [archivo, codigo] = caso;
      return { caso, resultado: analizarGlobales(`paquetes/${archivo}`, codigo).length > 0 };
    })).toEqual(prohibidos.map(caso => ({ caso, resultado: true })));
  });
  const permitidos = [
    ["rige/web/servidor.ts", "Bun.serve({});"],
    ["rige/arranque.ts", "process.argv;"],
    ["rige/dominio/sonda.ts", '// Bun.write();\nconst texto = "process.env"; const regex = /Bun.write/;'],
    ["rige/dominio/sonda.test.ts", "Bun.write(); process.env;"],
  ] as const;
  test("admite los globales autorizados y el texto inerte", () => {
    expect(permitidos.map(caso => {
      const [archivo, codigo] = caso;
      return { caso, resultado: analizarGlobales(`paquetes/${archivo}`, codigo) };
    })).toEqual(permitidos.map(caso => ({ caso, resultado: [] })));
  });
});

describe("M-7 referencias solo a declaraciones de la misma carpeta", () => {
  const rutasProhibidas = ["../otro.ts", "../guion.d.ts", "./otro.ts", "/guion.d.ts", "..\\guion.d.ts"] as const;
  test("rechaza las referencias no autorizadas", () => {
    expect(rutasProhibidas.map(caso => {
      const ruta = caso;
      return { caso, resultado: analizarFuente("paquetes/rige/infraestructura/sqlite/esquema.ts",
      `/// <reference path="${ruta}" />\nexport {};`).length > 0 };
    })).toEqual(rutasProhibidas.map(caso => ({ caso, resultado: true })));
  });
  test("admite guion.d.ts de la misma carpeta", () => {
    expect(analizarFuente("paquetes/rige/infraestructura/sqlite/esquema.ts",
      '/// <reference path="./guion.d.ts" />\nexport {};')).toEqual([]);
  });
  test("detecta referencias con espacios en la asignacion", () => {
    expect(analizarFuente("paquetes/rige/infraestructura/sistema/configuracion.ts",
      '/// <reference path = "../otro.ts" />\nexport {};').length).toBeGreaterThan(0);
  });
});

describe("M-11 accesos indirectos a globales", () => {
  const prohibidos = [
    ["globalThis['process'];", "process"],
    ['globalThis["Bun"];', "Bun"],
    ['globalThis["process"].env;', "process"],
    ["globalThis['Bun'].write('archivo', 'valor');", "Bun"],
    ["process?.env;", "process"],
    ["Bun?.write('archivo', 'valor');", "Bun"],
    ["const { env } = process;", "process"],
    ["const { write } = Bun;", "Bun"],
    ["const entorno = process;", "process"],
    ["const runtime = Bun;", "Bun"],
  ] as const;
  test("rechaza los accesos indirectos a globales", () => {
    expect(prohibidos.map(caso => {
      const [codigo, global] = caso;
      const archivo = "paquetes/rige/aplicacion/sonda.ts";
      return { caso, resultado: analizarGlobales(archivo, codigo) };
    })).toEqual(prohibidos.map(caso => {
      const [codigo, global] = caso;
      const archivo = "paquetes/rige/aplicacion/sonda.ts";
      return { caso, resultado: [{ archivo, motivo: `Global no permitido: ${global}` }] };
    }));
  });
  const permitidos = [
    ["rige/aplicacion/sonda.ts", 'const texto = "globalThis[\'process\']; process?.env; const { write } = Bun";'],
    ["rige/aplicacion/sonda.ts", "// globalThis['Bun']; process?.env; const { env } = process;"],
    ["rige/aplicacion/sonda.ts", 'const texto = `globalThis["Bun"]; Bun?.write(); const { env } = process`;'],
    ["rige/aplicacion/sonda.ts", String.raw`const patron = /globalThis\["process"\]|Bun\?\.write|= process/;`],
    ["rige/aplicacion/sonda.ts", "const { env } = configuracion; const runtime = objeto['Bun'];"],
    ["rige/aplicacion/sonda.ts", 'const nombres = ["process", "Bun"];'],
    ["rige/web/servidor.ts", "Bun.serve({});"],
    ["rige/arranque.ts", 'const { env } = process; process?.argv; globalThis["process"];'],
    ["rige/aplicacion/sonda.test.ts", 'globalThis["Bun"]; const { env } = process;'],
  ] as const;
  test("admite los accesos autorizados y el texto inerte", () => {
    expect(permitidos.map(caso => {
      const [archivo, codigo] = caso;
      return { caso, resultado: analizarGlobales(`paquetes/${archivo}`, codigo) };
    })).toEqual(permitidos.map(caso => ({ caso, resultado: [] })));
  });
});

describe("T0-05 analisis de dependencias", () => {
  test("el scanner Bun omite imports de tipos: el analisis debe recuperarlos", async () => {
    const codigo = 'import type { Descriptor } from "../opencode/descriptor"; export type { Otro } from "../opencode/descriptor";';
    expect(new Bun.Transpiler({ loader: "ts" }).scanImports(codigo)).toEqual([]);
    expect(analizarFuente("paquetes/rige/dominio/sonda.ts", codigo).length).toBeGreaterThan(0);
  });

  const prohibidos = [
    ["rige/dominio/sonda.ts", 'import "../opencode/descriptor";'],
    ["rige/dominio/sonda.ts", 'import "node:fs";'],
    ["rige/opencode/sonda.ts", 'export * from "../aplicacion/errores";'],
    ["rige/opencode/sonda.ts", 'import "ajena";'],
    ["rige/aplicacion/sonda.ts", 'import "../infraestructura/sistema/configuracion";'],
    ["rige/aplicacion/sonda.ts", 'import "../opencode/adaptador";'],
    ["rige/aplicacion/sonda.ts", 'import "node:path";'],
    ["rige/infraestructura/sistema/sonda.ts", 'import "../../aplicacion/historial";'],
    ["rige/infraestructura/sistema/sonda.ts", 'import "../sqlite/esquema";'],
    ["rige/infraestructura/sistema/sonda.ts", 'import { writeFileSync } from "node:fs";'],
    ["rige/infraestructura/sistema/sonda.ts", 'import fs from "node:fs";'],
    ["rige/infraestructura/sqlite/sonda.ts", 'import { readFileSync } from "node:fs";'],
    ["rige/infraestructura/sqlite/sonda.ts", 'import * as fs from "node:fs";'],
    ["rige/cli/sonda.ts", 'import "../infraestructura/sistema/configuracion";'],
    ["rige/cli/sonda.ts", 'import type { Puerto } from "../aplicacion/puertos";'],
    ["rige/cli/sonda.ts", 'import "../dominio/resultado";'],
    ["rige/cli/sonda.ts", 'import "bun:sqlite";'],
    ["rige/arranque.ts", 'import "node:fs";'],
    ["rige/arranque.ts", 'import "bun:sqlite";'],
    ["rige/arranque.ts", 'import "node:https";'],
    ["rige/arranque.ts", 'import "node:child_process";'],
    ["rige/infraestructura/sistema/sonda.ts", 'import "@rige/rige/aplicacion/puertos/../cli/ejecutar";'],
    ["rige/dominio/sonda.ts", 'import { type Descriptor } from "../opencode/descriptor";'],
    ["rige/dominio/sonda.ts", 'export { type Descriptor } from "../opencode/descriptor";'],
    ["rige/dominio/sonda.ts", 'export { type Descriptor as "import" } from "../opencode/descriptor";'],
    ["rige/dominio/sonda.ts", 'import type { "export" as Descriptor } from "../opencode/descriptor";'],
    ["rige/dominio/sonda.ts", 'type T = import("../opencode/descriptor").Descriptor;'],
    ["rige/dominio/sonda.ts", 'const cargar = () => import("../opencode/descriptor");'],
    ["rige/dominio/sonda.ts", 'const paquete = require("../opencode/descriptor");'],
  ] as const;
  test("rechaza todas las dependencias prohibidas", () => {
    expect(prohibidos.map(caso => ({ caso, resultado: analizarFuente(`paquetes/${caso[0]}`, caso[1]).length > 0 })))
      .toEqual(prohibidos.map(caso => ({ caso, resultado: true })));
  });

  const permitidos = [
    ["rige/dominio/sonda.ts", 'import type { Resultado } from "./resultado";'],
    ["rige/opencode/sonda.ts", 'import type { Resultado } from "../dominio/resultado";'],
    ["rige/aplicacion/sonda.ts", 'import type { Resultado } from "../dominio/resultado";'],
    ["rige/infraestructura/sistema/sonda.ts", 'import type { Puerto } from "../../aplicacion/puertos";'],
    ["rige/infraestructura/sistema/sonda.ts", 'import { readFileSync as leer, existsSync } from "node:fs";'],
    ["rige/infraestructura/sqlite/sonda.ts", 'import { mkdirSync as crear } from "node:fs";'],
    ["rige/infraestructura/sqlite/sonda.ts", 'import { Database } from "bun:sqlite";'],
    ["rige/cli/sonda.ts", 'import { parseArgs } from "node:util";'],
    ["rige/cli/sonda.ts", 'import "../aplicacion/historial";'],
    ["rige/web/sonda.ts", 'import "../aplicacion/respuestas";'],
    ["rige/cli/sonda.ts", 'import "../aplicacion/errores";'],
    ["rige/arranque.ts", 'import "./infraestructura/sistema/configuracion";'],
    ["contratos/sonda.ts", 'import type { RespuestaValores } from "./salidas";'],
  ] as const;
  test("admite todas las dependencias permitidas", () => {
    expect(permitidos.map(caso => ({ caso, resultado: analizarFuente(`paquetes/${caso[0]}`, caso[1]) })))
      .toEqual(permitidos.map(caso => ({ caso, resultado: [] })));
  });

  test("no confunde comentarios o cadenas con imports", async () => {
    expect(analizarFuente("paquetes/rige/dominio/sonda.ts", '// import "../opencode/descriptor";\nconst ejemplo = \'import "../opencode/descriptor";\';')).toEqual([]);
    expect(analizarFuente("paquetes/rige/dominio/sonda.ts", 'import "./../../../fuera";').length).toBeGreaterThan(0);
  });

  test("falla visiblemente ante imports calculados y no ejecuta la fuente", async () => {
    for (const codigo of ['import(nombre);', 'require(nombre);', 'const cargar = require;', 'import(`../${nombre}`);', 'module.require("../opencode/descriptor");']) {
      expect(() => analizarFuente("paquetes/rige/dominio/sonda.ts", codigo)).toThrow("no analizable");
    }
    expect(() => analizarFuente("paquetes/rige/dominio/sonda.ts", "import {")).toThrow();
  });

  test("manifiestos controlados aun sin imports y tests separados del producto", async () => {
    expect(analizarManifiesto("contratos", { dependencies: { "@rige/rige": "workspace:*" } }).length).toBeGreaterThan(0);
    expect(analizarManifiesto("rige", { dependencies: { "@rige/contratos": "workspace:*", "jsonc-parser": "^3.3.1" } }).length).toBeGreaterThan(0);
    expect(analizarManifiesto("rige", { dependencies: { "@rige/contratos": "workspace:*", "jsonc-parser": "3.3.1" } })).toEqual([]);
    expect(analizarManifiesto("rige", { devDependencies: { ajena: "2.3.4" } }).length).toBeGreaterThan(0);
    expect(analizarFuente("paquetes/rige/dominio/resultado.test.ts", 'import {test} from "bun:test";')).toEqual([]);
    expect(analizarFuente("paquetes/rige/dominio/resultado.ts", 'import {test} from "bun:test";').length).toBeGreaterThan(0);
    expect(analizarFuente("paquetes/rige/dominio/resultado.ts", 'import "./resultado.test";').length).toBeGreaterThan(0);
  });


  test("descriptor y error minimo tienen contratos estables", async () => {
    const { versionSoportada } = await import("../../paquetes/rige/opencode/descriptor");
    const { errorAlmacenSinEsquema } = await import("../../paquetes/rige/aplicacion/errores");
    expect(versionSoportada).toBe("1.18.25");
    expect(errorAlmacenSinEsquema.codigo).toBe("almacen-sin-esquema");
    expect(errorAlmacenSinEsquema.mensaje).toContain("bun run esquema");
  });

  test("los puertos permiten dobles puros y Resultado distingue exito y error", () => {
    const configuracion: PuertoConfiguracion = { leer: () => ({ exito: true, valor: { puerto: 4747, directorioAlmacen: "temporal" } }) };
    const almacen: PuertoAlmacen = {
      preparar: () => ({ exito: true, valor: { ruta: "temporal/rige.db", versionEsquema: 1 } }),
      consultar: () => ({ exito: false, error: { codigo: "almacen-sin-esquema", mensaje: "Ejecute bun run esquema" } }),
    };
    expect(configuracion.leer().exito).toBe(true);
    expect(almacen.preparar().exito).toBe(true);
    expect(almacen.consultar().exito).toBe(false);
    // @ts-expect-error Una respuesta fallida exige error, no valor.
    const invalido: Resultado<number, string> = { exito: false, valor: 1 };
    expect(invalido.exito).toBe(false);
  });

  test("exige declarar dependencias entre paquetes y externas", async () => {
    expect(analizarFuente("paquetes/ui/sonda.ts", 'import "@rige/contratos/salidas";', { dependencias: {} }).length).toBeGreaterThan(0);
    expect(analizarFuente("paquetes/rige/opencode/sonda.ts", 'import "jsonc-parser";', { dependencias: { "jsonc-parser": "3.3.1" } })).toEqual([]);
    expect(analizarFuente("paquetes/rige/opencode/sonda.ts", 'import "jsonc-parser";')).not.toEqual([]);
  });

  test("las futuras unitarias usan tipos Bun de raiz sin contaminar el dominio", async () => {
    const raiz = await Bun.file(new URL("../../tsconfig.json", import.meta.url)).json();
    const dominio = await Bun.file(new URL("../../paquetes/rige/tsconfig.dominio.json", import.meta.url)).json();
    expect(raiz.include).toContain("paquetes/**/*.test.ts");
    expect(raiz.compilerOptions.types).toEqual(["bun"]);
    expect(dominio.exclude).toContain("dominio/**/*.test.ts");
    expect(dominio.compilerOptions.types).toEqual([]);
  });

  test("el recorrido lexico distingue regex de imports y conserva tipos en divisiones", () => {
    expect(analizarFuente("paquetes/rige/dominio/sonda.ts", 'const patron = /import "externo"/;')).toEqual([]);
    expect(analizarFuente("paquetes/rige/dominio/sonda.ts", 'const valor = a / (b as import("../opencode/descriptor").Tipo) / c;').length).toBeGreaterThan(0);
  });

  test("regresiones: conserva los tipos despues de regex con comillas", () => {
    const casos = ['/"/', "/'/"].flatMap(regex => ["import type {X} from '../opencode/descriptor';", "type X = import('../opencode/descriptor').X;",
      'import type {X} from "../opencode/descriptor";', 'type X = import("../opencode/descriptor").X;'].map(dependencia => ({ regex, dependencia })));
    expect(casos.map(caso => {
      const codigo = `const pattern = ${caso.regex}; ${caso.dependencia}`;
      return { caso, importsBun: new Bun.Transpiler({ loader: "ts" }).scanImports(codigo),
        rechazado: analizarFuente("paquetes/rige/dominio/x.ts", codigo).length > 0 };
    })).toEqual(casos.map(caso => ({ caso, importsBun: [], rechazado: true })));
  });

  test("regresion: regex de una funcion flecha no declara un import", () => {
    const codigo = 'const pattern = () => /import "external"/;';
    expect(new Bun.Transpiler({ loader: "ts" }).scanImports(codigo)).toEqual([]);
    expect(analizarFuente("paquetes/rige/dominio/x.ts", codigo)).toEqual([]);
  });

  test("no interpreta silenciosamente una regex con contexto gramatical ambiguo", () => {
    for (const codigo of ['if (condicion) /"/.test(texto); import type {X} from "../opencode/descriptor";',
      'if (condicion) /import "external"/.test(texto);']) {
      expect(new Bun.Transpiler({ loader: "ts" }).scanImports(codigo)).toEqual([]);
      expect(() => analizarFuente("paquetes/rige/dominio/x.ts", codigo)).toThrow("no analizable");
    }
  });
});

describe("T0-09 excepcion SQL limitada al almacen", () => {
  const origen = "paquetes/rige/infraestructura/sqlite/esquema.ts";

  const permitidos = ["./001_inicial.sql",
    "../sqlite/001_inicial.sql"] as const;
  test("admite los imports SQL normalizados", () => {
    expect(permitidos.map(caso => {
      const destino = caso;
      return { caso, resultado: analizarFuente(origen, `import guion from "${destino}" with { type: "text" };`) };
    })).toEqual(permitidos.map(caso => ({ caso, resultado: [] })));
  });

  const prohibidos = ["../../../esquemas/salida/ajeno.sql",
    "./inexistente.sql", "../sistema/ajeno.sql",
    "./001_inicial.sql/", "sql-externo", "paquetes/rige/infraestructura/sqlite/001_inicial.sql"] as const;
  test("rechaza los destinos SQL no autorizados", () => {
    expect(prohibidos.map(caso => {
      const destino = caso;
      return { caso, resultado: analizarFuente(origen, `import guion from "${destino}" with { type: "text" };`).length > 0 };
    })).toEqual(prohibidos.map(caso => ({ caso, resultado: true })));
  });

  test("la declaracion solo exporta string para SQL y no se interpreta como import", async () => {
    const archivo = "paquetes/rige/infraestructura/sqlite/guion.d.ts";
    const codigo = await Bun.file(new URL(`../../${archivo}`, import.meta.url)).text();
    expect(codigo).toMatch(/declare\s+module\s+["']\*\.sql["']\s*\{/);
    expect(codigo).toMatch(/const\s+(\w+)\s*:\s*string\s*;\s*export\s+default\s+\1\s*;/);
    expect(codigo).not.toMatch(/\bany\b/);
    expect(analizarFuente(archivo, codigo)).toEqual([]);
    const adaptador = await Bun.file(new URL(`../../${origen}`, import.meta.url)).text();
    expect(adaptador).toMatch(/^\s*\/\/\/\s*<reference\s+path=["']\.\/guion\.d\.ts["']\s*\/>/m);
  });
});

describe("M-9 SQL rechazado por origen no autorizado", () => {
  const capasProhibidas = ["rige/dominio", "rige/opencode", "rige/aplicacion", "rige/infraestructura/sistema",
    "rige/cli", "rige/web", "rige/infraestructura/sqlite-ajeno"] as const;
  test("rechaza SQL desde todas las capas no autorizadas", () => {
    expect(capasProhibidas.map(caso => {
      const capa = caso;
      const archivo = `paquetes/${capa}/sonda.ts`;
      const profundidad = capa.split("/").length;
      const relativo = "../".repeat(profundidad) + "rige/infraestructura/sqlite/001_inicial.sql";
      return { caso, resultado: analizarFuente(archivo, `import guion from "${relativo}" with { type: "text" };`) };
    })).toEqual(capasProhibidas.map(caso => {
      const capa = caso;
      const archivo = `paquetes/${capa}/sonda.ts`;
      const profundidad = capa.split("/").length;
      const relativo = "../".repeat(profundidad) + "rige/infraestructura/sqlite/001_inicial.sql";
      return { caso, resultado: [
        { archivo, motivo: `Origen SQL no autorizado: ${relativo} -> paquetes/rige/infraestructura/sqlite/001_inicial.sql` },
      ] };
    }));
  });
});

describe("Repositorio real", () => {
  test("cumple las restricciones de globales", async () => {
    expect(await comprobarGlobales()).toEqual([]);
  });

  test("contratos no admite node:fs ni dependencias hacia rige", () => {
    expect(analizarFuente("paquetes/contratos/sonda.ts", 'import "node:fs";').length).toBeGreaterThan(0);
    expect(analizarFuente("paquetes/contratos/sonda.ts", 'import "@rige/rige/aplicacion/errores";', {
      dependencias: { "@rige/rige": "workspace:*" },
    }).length).toBeGreaterThan(0);
  });

  test("paquetes/ui controla React exacto y solo importa de @rige/contratos", () => {
    expect(analizarManifiesto("ui", {
      dependencies: { "@rige/contratos": "workspace:*", react: "19.3.1", "react-dom": "19.3.1" },
      devDependencies: { "@types/react": "19.3.3", "@types/react-dom": "19.3.0" },
    })).toEqual([]);
    expect(analizarManifiesto("ui", { dependencies: { react: "^19.3.1", "react-dom": "19.3.1" } }).length).toBeGreaterThan(0);
    expect(analizarFuente("paquetes/ui/sonda.ts", 'import type { RespuestaAgentes } from "@rige/contratos/salidas";', {
      dependencias: { "@rige/contratos": "workspace:*" },
    })).toEqual([]);
    expect(analizarFuente("paquetes/ui/sonda.ts", 'import type { RespuestaAgentes } from "../rige/aplicacion/respuestas";', {
      dependencias: { "@rige/contratos": "workspace:*" },
    }).length).toBeGreaterThan(0);
    expect(analizarFuente("paquetes/ui/sonda.ts", 'import "node:fs";').length).toBeGreaterThan(0);
  });
});
