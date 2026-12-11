import { builtinModules } from "node:module";
import { existsSync, readdirSync, realpathSync, statSync } from "node:fs";
import { posix, resolve } from "node:path";
import { createScanner, SyntaxKind } from "typescript/unstable/ast";

export interface HallazgoDependencia {
  archivo: string;
  motivo: string;
}

interface OpcionesAnalisis {
  dependencias?: Readonly<Record<string, string>>;
}

export interface Token {
  valor: string;
  cadena: boolean;
}

const raiz = resolve(import.meta.dir, "../..");
const normalizar = (ruta: string) => posix.normalize(ruta.replaceAll("\\", "/"));
const directorioSqlite = normalizar(resolve(raiz, "paquetes/rige/infraestructura/sqlite"));
const modulo = (ruta: string) => {
  const partes = normalizar(ruta).split("/");
  if (partes[0] !== "paquetes") return "fuera";
  if (partes[1] === "rige") {
    if (partes[2] === "arranque.ts") return "rige/arranque";
    return `rige/${partes[2]}`;
  }
  return partes[1] ?? "fuera";
};
const runtime = new Set(builtinModules.map((nombre) => nombre.replace(/^node:/, "")));
const red = new Set(["http", "https", "http2", "net", "tls", "dgram", "dns"]);
const auxiliaresRuntime = new Set(["assert", "buffer", "constants", "crypto", "events", "os", "path",
  "querystring", "string_decoder", "url", "util"]);
const lecturas = new Set(["readFileSync", "readFile", "readdirSync", "readdir", "statSync", "stat",
  "lstatSync", "lstat", "realpathSync", "realpath", "existsSync", "accessSync", "access", "readlinkSync", "readlink", "watch"]);

// El scanner oficial avanza desde cada token; no consume comillas de una regex como cadenas.
export function tokenizar(codigo: string): Token[] {
  const resultado: Token[] = [];
  const scanner = createScanner(true, undefined, codigo);
  const inicioExpresion = new Set<SyntaxKind | undefined>([
    undefined, SyntaxKind.EqualsToken, SyntaxKind.EqualsGreaterThanToken, SyntaxKind.OpenParenToken,
    SyntaxKind.OpenBracketToken, SyntaxKind.OpenBraceToken, SyntaxKind.CommaToken, SyntaxKind.ColonToken,
    SyntaxKind.ExclamationToken, SyntaxKind.ReturnKeyword, SyntaxKind.ThrowKeyword, SyntaxKind.CaseKeyword,
    SyntaxKind.SemicolonToken, SyntaxKind.QuestionToken, SyntaxKind.BarBarToken, SyntaxKind.AmpersandAmpersandToken,
    SyntaxKind.TypeOfKeyword, SyntaxKind.VoidKeyword, SyntaxKind.DeleteKeyword, SyntaxKind.AwaitKeyword,
    SyntaxKind.YieldKeyword, SyntaxKind.ElseKeyword, SyntaxKind.DoKeyword, SyntaxKind.PlusToken, SyntaxKind.MinusToken,
    SyntaxKind.AsteriskToken, SyntaxKind.AsteriskAsteriskToken, SyntaxKind.PercentToken, SyntaxKind.TildeToken,
    SyntaxKind.BarToken, SyntaxKind.AmpersandToken, SyntaxKind.CaretToken, SyntaxKind.QuestionQuestionToken,
  ]);
  const finExpresion = new Set<SyntaxKind>([
    SyntaxKind.Identifier, SyntaxKind.NumericLiteral, SyntaxKind.BigIntLiteral, SyntaxKind.StringLiteral,
    SyntaxKind.RegularExpressionLiteral, SyntaxKind.NoSubstitutionTemplateLiteral, SyntaxKind.TemplateTail,
    SyntaxKind.CloseBracketToken, SyntaxKind.PlusPlusToken, SyntaxKind.MinusMinusToken,
  ]);
  const plantillas: number[] = [];
  let llaves = 0;
  let anterior: SyntaxKind | undefined;
  for (let clase = scanner.scan(); clase !== SyntaxKind.EndOfFile; clase = scanner.scan()) {
    if (clase === SyntaxKind.SlashToken || clase === SyntaxKind.SlashEqualsToken) {
      if (inicioExpresion.has(anterior)) {
        clase = scanner.reScanSlashToken();
      } else if (anterior !== undefined && !finExpresion.has(anterior) && scanner.lookAhead(() => {
        return scanner.reScanSlashToken() === SyntaxKind.RegularExpressionLiteral && !scanner.isUnterminated();
      })) {
        // Sin parser AST en proceso no se adivina si un cierre pertenece a un bloque o una expresion.
        throw new Error("Dependencia no analizable: contexto ambiguo de regex o division");
      }
    }
    if (clase === SyntaxKind.CloseBraceToken && plantillas.at(-1) === llaves) {
      clase = scanner.reScanTemplateToken(false);
      if (clase === SyntaxKind.TemplateTail) plantillas.pop();
    } else if (clase === SyntaxKind.OpenBraceToken) {
      llaves++;
    } else if (clase === SyntaxKind.CloseBraceToken) {
      llaves--;
    }
    if (clase === SyntaxKind.TemplateHead) plantillas.push(llaves);
    if (scanner.isUnterminated() || clase === SyntaxKind.Unknown) {
      throw new Error("Dependencia no analizable: token incompleto o desconocido");
    }
    const cadena = clase === SyntaxKind.StringLiteral;
    const valor = cadena ? scanner.getTokenText().slice(1, -1)
      : clase === SyntaxKind.Identifier ? scanner.getTokenValue() : scanner.getTokenText();
    resultado.push({ valor, cadena });
    anterior = clase;
  }
  return resultado;
}

export function extraerImports(codigo: string): { destino: string; clausula: Token[] }[] {
  const encontrados: { destino: string; clausula: Token[] }[] = [];
  const lista = tokenizar(codigo);
  for (let indice = 0; indice < lista.length; indice++) {
    const token = lista[indice]!;
    if (token.cadena || !["import", "export", "require"].includes(token.valor)) continue;
    if (lista[indice - 1]?.valor === ".") {
      if (token.valor === "require") throw new Error("Dependencia no analizable: cargador indirecto");
      continue;
    }
    const siguiente = lista[indice + 1];
    if (token.valor === "import" && siguiente?.valor === ".") continue;
    let destino: Token | undefined;
    let fin = indice + 1;
    if (siguiente?.valor === "(") {
      destino = lista[indice + 2];
      if (!destino?.cadena || !["(", ")", ","].includes(lista[indice + 3]?.valor ?? "")) {
        throw new Error("Dependencia no analizable: llamada con destino no literal");
      }
      fin = indice + 2;
    } else if (token.valor === "require") {
      throw new Error("Dependencia no analizable: referencia indirecta a require");
    } else if (token.valor === "import" && siguiente?.cadena) {
      destino = siguiente;
    } else {
      for (let cursor = indice + 1; cursor < lista.length; cursor++) {
        const actual = lista[cursor]!;
        if (!actual.cadena && [";", "import", "export"].includes(actual.valor)) break;
        if (!actual.cadena && actual.valor === "from" && lista[cursor + 1]?.cadena) {
          destino = lista[cursor + 1];
          fin = cursor;
          break;
        }
      }
    }
    if (destino) {
      if (destino.valor.includes("\\")) throw new Error("Dependencia no analizable: literal escapado");
      encontrados.push({ destino: destino.valor, clausula: lista.slice(indice, fin) });
    }
  }
  return encontrados;
}

function destinos(archivo: string, destino: string): string[] {
  if (destino.startsWith(".")) return [posix.join(posix.dirname(archivo), destino)];
  if (destino.startsWith("@rige/")) return [normalizar(destino.replace("@rige/", "paquetes/"))];
  return [destino];
}

function permitidoLocal(origen: string, destino: string): boolean {
  const desde = modulo(origen);
  const hacia = modulo(destino);
  if (/\.test(?:\.[cm]?[jt]sx?)?$/.test(destino)) return false;
  if (desde === "contratos") return hacia === "contratos";
  if (desde === "rige/dominio") return hacia === "rige/dominio";
  if (desde === "rige/opencode") return hacia === "rige/opencode" || hacia === "rige/dominio";
  if (desde === "rige/aplicacion") return hacia === "rige/aplicacion" || hacia === "rige/dominio" || hacia === "contratos";
  if (desde === "rige/infraestructura") {
    return hacia === "rige/dominio"
      || /^paquetes\/rige\/aplicacion\/(?:puertos|limites)(?:\.|$)/.test(destino)
      || (hacia === desde && origen.split("/")[3] === destino.split("/")[3]);
  }
  if (desde === "rige/cli" || desde === "rige/web") {
    return hacia === desde || hacia === "contratos"
      || /^paquetes\/rige\/aplicacion\/(?:analisis|consultas|diagnostico|historial|observacion|respuestas|errores)(?:\.|$)/.test(destino);
  }
  if (desde === "ui") return hacia === "ui" || hacia === "contratos";
  return desde === "rige/arranque" && hacia !== "fuera";
}

function nombresImportados(clausula: Token[]): string[] {
  const valores = clausula.map((token) => token.valor);
  const inicio = valores.indexOf("{");
  const fin = valores.indexOf("}");
  if (inicio < 0 || fin < 0 || valores.slice(1, inicio).some((valor) => valor !== "type")) return [];
  return valores.slice(inicio + 1, fin).join(" ").split(",")
    .map((nombre) => nombre.trim().replace(/^type\s+/, "").split(/\s+as\s+/)[0]!).filter(Boolean);
}

function permitidoSql(origen: string, destino: string, literal: string): boolean {
  if (!origen.startsWith("paquetes/rige/infraestructura/sqlite/")
    || !/^paquetes\/rige\/infraestructura\/sqlite\/.+\.sql$/.test(destino)
    || (!literal.startsWith(".") && literal === destino)) return false;
  const ruta = resolve(raiz, destino);
  if (!existsSync(ruta)) return false;
  // El destino fisico tambien debe quedar dentro del directorio autorizado.
  const real = normalizar(realpathSync(ruta));
  return real.startsWith(`${directorioSqlite}/`) && real.endsWith(".sql") && statSync(real).isFile();
}

export function analizarFuente(archivo: string, codigo: string, opciones: OpcionesAnalisis = {}): HallazgoDependencia[] {
  archivo = normalizar(archivo);
  if (/\.test\.[cm]?[jt]sx?$/.test(archivo)) return [];
  // Bun 1.3.14 ejecuta el shebang, pero scanImports no lo admite.
  codigo = codigo.replace(/^#![^\r\n]*/, "");
  const esJsx = /\.[jt]sx$/.test(archivo);
  const scanner = new Bun.Transpiler({ loader: esJsx ? "tsx" : "ts" }).scanImports(codigo);
  let imports: { destino: string; clausula: Token[] }[];
  if (esJsx) {
    const transpilado = new Bun.Transpiler({ loader: "tsx" }).transformSync(codigo);
    imports = extraerImports(transpilado);
    const tipos = (codigo.match(/(?:^|\n)\s*(?:import|export)\s+type\b[^;]*?from\s+["'][^"']+["']\s*;?/g) ?? []).join("\n");
    for (const entrada of extraerImports(tipos)) {
      if (!imports.some((e) => e.destino === entrada.destino)) imports.push(entrada);
    }
  } else {
    imports = extraerImports(codigo);
  }
  const hallazgos: HallazgoDependencia[] = [];
  for (const { destino } of imports) {
    if (destinos(archivo, destino).some(d => /^paquetes\/rige\/opencode\/sustituciones(?:\.[cm]?[jt]s)?$/.test(d))
      && !archivo.startsWith("pruebas/")
      && !["paquetes/rige/opencode/lector.ts", "paquetes/rige/opencode/sustituciones-oraculo.ts"].includes(archivo)) {
      hallazgos.push({ archivo, motivo: `Importacion del motor privado no autorizada: ${destino}` });
    }
    if (/(?:^|\/)sustituciones-oraculo(?:\.[cm]?[jt]s)?$/.test(destino.replaceAll("\\", "/"))
      && !normalizar(archivo).startsWith("pruebas/") && !normalizar(archivo).startsWith("herramientas/")
      && !archivo.endsWith(".test.ts")) {
      hallazgos.push({ archivo, motivo: `Importacion del oraculo no autorizada: ${destino}` });
    }
  }
  for (const entrada of scanner) {
    if (!imports.some((encontrado) => encontrado.destino === entrada.path)) {
      imports.push({ destino: entrada.path, clausula: [] });
    }
  }
  for (const referencia of codigo.matchAll(/^\s*\/\/\/\s*<reference\s+path\s*=\s*["']([^"']+)["'][^>]*>/gm)) {
    const ruta = normalizar(referencia[1]!);
    const destino = posix.join(posix.dirname(archivo), ruta);
    if (!ruta.endsWith(".d.ts") || posix.isAbsolute(ruta)
      || posix.dirname(destino) !== posix.dirname(archivo)) {
      hallazgos.push({ archivo, motivo: `Referencia no permitida: ${ruta}` });
    }
  }
  for (const entrada of imports) {
    for (const destino of destinos(archivo, entrada.destino)) {
      let permitido = false;
      let motivo = `Dependencia no permitida: ${entrada.destino} -> ${destino}`;
      const nombreRuntime = destino.replace(/^node:/, "");
      if (/\.sql(?:\/|$)/.test(destino) || /\.sql(?:\/|$)/.test(entrada.destino)) {
        permitido = permitidoSql(archivo, destino, entrada.destino);
        if (!archivo.startsWith("paquetes/rige/infraestructura/sqlite/")) {
          motivo = `Origen SQL no autorizado: ${entrada.destino} -> ${destino}`;
        }
      } else if (destino.startsWith("paquetes/")) {
        permitido = permitidoLocal(archivo, destino)
          && !(entrada.destino.startsWith(".") && archivo.split("/")[1] !== destino.split("/")[1]);
        const origenPaquete = archivo.split("/")[1];
        const destinoPaquete = destino.split("/")[1];
        if (opciones.dependencias && origenPaquete !== destinoPaquete
          && opciones.dependencias[`@rige/${destinoPaquete}`] !== "workspace:*") permitido = false;
      } else if (nombreRuntime === "fs") {
        const nombres = nombresImportados(entrada.clausula);
        permitido = nombres.length > 0 && (archivo.startsWith("paquetes/rige/infraestructura/sistema/")
          ? nombres.every((nombre) => lecturas.has(nombre))
          : archivo.startsWith("paquetes/rige/infraestructura/sqlite/") && nombres.every((nombre) => nombre === "mkdirSync"));
      } else if (destino === "bun:sqlite") {
        permitido = archivo.startsWith("paquetes/rige/infraestructura/sqlite/");
      } else if (runtime.has(nombreRuntime)) {
        permitido = auxiliaresRuntime.has(nombreRuntime.split("/")[0]!) && !red.has(nombreRuntime.split("/")[0]!)
          && ["rige/infraestructura", "rige/cli", "rige/web", "rige/arranque"].includes(modulo(archivo))
          && nombreRuntime !== "fs/promises";
      } else if (destino === "jsonc-parser") {
        permitido = modulo(archivo) === "rige/opencode" && opciones.dependencias?.[destino] === "3.3.1";
      } else if (["react", "react-dom", "react-dom/client", "react/jsx-runtime", "react/jsx-dev-runtime"].includes(destino)) {
        permitido = modulo(archivo) === "ui"
          && opciones.dependencias?.react === "19.3.1"
          && opciones.dependencias?.["react-dom"] === "19.3.1";
      }
      if (!permitido) hallazgos.push({ archivo, motivo });
    }
  }
  return hallazgos;
}

interface Manifiesto {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  optionalDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
}

export function analizarManifiesto(paquete: string, manifiesto: Manifiesto): HallazgoDependencia[] {
  const permitidas: Record<string, Record<string, string>> = {
    contratos: {},
    rige: { "@rige/contratos": "workspace:*", "jsonc-parser": "3.3.1" },
    ui: { "@rige/contratos": "workspace:*", react: "19.3.1", "react-dom": "19.3.1" },
  };
  const permitidasDev: Record<string, Record<string, string>> = {
    ui: { "@types/react": "19.3.3", "@types/react-dom": "19.3.0" },
  };
  const hallazgos: HallazgoDependencia[] = [];
  for (const seccion of ["dependencies", "devDependencies", "optionalDependencies", "peerDependencies"] as const) {
    for (const [nombre, version] of Object.entries(manifiesto[seccion] ?? {})) {
      const tabla = seccion === "dependencies" ? permitidas : seccion === "devDependencies" ? permitidasDev : undefined;
      if (!tabla || tabla[paquete]?.[nombre] !== version) {
        hallazgos.push({ archivo: `paquetes/${paquete}/package.json`, motivo: `${seccion} no permitida: ${nombre}@${version}` });
      }
    }
  }
  return hallazgos;
}

const extensionFuente = /\.(?:[cm]?[jt]sx?)$/;

export function listarFuentes(directorio: string): string[] {
  const resultado: string[] = [];
  const recorrer = (actual: string, prefijo: string) => {
    for (const entrada of readdirSync(actual, { withFileTypes: true })) {
      if (entrada.name === "node_modules") continue;
      const relativa = prefijo ? `${prefijo}/${entrada.name}` : entrada.name;
      const completo = resolve(actual, entrada.name);
      if (entrada.isDirectory()) {
        recorrer(completo, relativa);
      } else if (entrada.isFile() && extensionFuente.test(entrada.name)) {
        resultado.push(relativa);
      }
    }
  };
  recorrer(directorio, "");
  return resultado;
}

export async function comprobarDependencias(): Promise<HallazgoDependencia[]> {
  const hallazgos: HallazgoDependencia[] = [];
  for (const paquete of ["contratos", "rige", "ui"]) {
    const manifiesto: Manifiesto = await Bun.file(resolve(raiz, "paquetes", paquete, "package.json")).json();
    hallazgos.push(...analizarManifiesto(paquete, manifiesto));
    for (const ruta of listarFuentes(resolve(raiz, "paquetes", paquete))) {
      const archivo = `paquetes/${paquete}/${normalizar(ruta)}`;
      hallazgos.push(...analizarFuente(archivo, await Bun.file(resolve(raiz, archivo)).text(), {
        dependencias: manifiesto.dependencies ?? {},
      }));
    }
  }
  return hallazgos.sort((a, b) => a.archivo.localeCompare(b.archivo) || a.motivo.localeCompare(b.motivo));
}

export function analizarIdentificaciones(archivo: string, codigo: string): HallazgoDependencia[] {
  archivo = normalizar(archivo);
  return (archivo.startsWith("paquetes/rige/dominio/") || archivo.startsWith("paquetes/contratos/")) && /opencode/i.test(codigo)
    ? [{ archivo, motivo: "Identificacion de herramienta en la fuente original del nucleo" }] : [];
}

export async function comprobarIdentificaciones(): Promise<HallazgoDependencia[]> {
  const hallazgos: HallazgoDependencia[] = [];
  for (const paquete of ["rige/dominio", "contratos"]) {
    for (const ruta of listarFuentes(resolve(raiz, "paquetes", paquete))) {
      const archivo = `paquetes/${paquete}/${normalizar(ruta)}`;
      hallazgos.push(...analizarIdentificaciones(archivo, await Bun.file(resolve(raiz, archivo)).text()));
    }
  }
  return hallazgos.sort((a, b) => a.archivo.localeCompare(b.archivo));
}

export function analizarGlobales(archivo: string, codigo: string): HallazgoDependencia[] {
  archivo = normalizar(archivo);
  if (!archivo.startsWith("paquetes/") || /\.test\.[cm]?[jt]sx?$/.test(archivo)) return [];
  const hallazgos: HallazgoDependencia[] = [];
  const fuente = /\.[jt]sx$/.test(archivo)
    ? new Bun.Transpiler({ loader: "tsx" }).transformSync(codigo)
    : codigo;
  const lista = tokenizar(fuente);
  for (const [indice, token] of lista.entries()) {
    if (!["Bun", "process"].includes(token.valor)) continue;
    const globalCalculado = token.cadena && lista[indice - 2]?.valor === "globalThis"
      && lista[indice - 1]?.valor === "[" && lista[indice + 1]?.valor === "]";
    if (token.cadena && !globalCalculado) continue;
    const acceso = lista[indice + 1]?.valor;
    const global = globalCalculado || (lista[indice - 2]?.valor === "globalThis"
      && [".", "?."].includes(lista[indice - 1]?.valor ?? ""));
    const asignacion = !token.cadena && lista[indice - 1]?.valor === "=";
    if (![".", "[", "?."].includes(acceso ?? "") && !global && !asignacion) continue;
    if (token.valor === "process" && archivo === "paquetes/rige/arranque.ts") continue;
    if (token.valor === "Bun" && acceso === "." && lista[indice + 2]?.valor === "serve"
      && archivo === "paquetes/rige/web/servidor.ts") continue;
    hallazgos.push({ archivo, motivo: `Global no permitido: ${token.valor}` });
  }
  return hallazgos;
}

export async function comprobarGlobales(): Promise<HallazgoDependencia[]> {
  const hallazgos: HallazgoDependencia[] = [];
  for (const ruta of listarFuentes(resolve(raiz, "paquetes"))) {
    const archivo = `paquetes/${normalizar(ruta)}`;
    hallazgos.push(...analizarGlobales(archivo, await Bun.file(resolve(raiz, archivo)).text()));
  }
  return hallazgos.sort((a, b) => a.archivo.localeCompare(b.archivo) || a.motivo.localeCompare(b.motivo));
}
