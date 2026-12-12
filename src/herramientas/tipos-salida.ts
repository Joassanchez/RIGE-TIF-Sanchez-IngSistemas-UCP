import { resolve } from "node:path";

type Esquema = Readonly<Record<string, unknown>>;

const esObjeto = (valor: unknown): valor is Esquema =>
  typeof valor === "object" && valor !== null && !Array.isArray(valor);

const listaEsquemas = (valor: unknown): readonly Esquema[] =>
  Array.isArray(valor) ? valor.filter(esObjeto) : [];

const listaCadenas = (valor: unknown): readonly string[] =>
  Array.isArray(valor) ? valor.filter((v): v is string => typeof v === "string") : [];

const nombresSalida = [
  "valores",
  "permiso",
  "reglas",
  "agentes",
  "entradas",
  "hallazgos",
  "error",
  "advertencia",
  "tiempos",
  "comparacion",
  "proyectos-recientes",
  "historial-proyecto",
  "estado",
] as const;

interface EspecificacionHttp {
  readonly archivo: string;
  readonly claveEsquema: string;
  readonly tipoRaiz: string;
  readonly exportarDefs: readonly string[];
  readonly reemplazos: Readonly<Record<string, string>>;
  readonly conVersionEsquema: boolean;
}

const especificacionesHttp: readonly EspecificacionHttp[] = [
  {
    archivo: "estado-http",
    claveEsquema: "EstadoHttp",
    tipoRaiz: "EstadoApi",
    exportarDefs: [],
    reemplazos: {},
    conVersionEsquema: true,
  },
  {
    archivo: "alta-resolucion",
    claveEsquema: "AltaResolucion",
    tipoRaiz: "AltaResolucionApi",
    exportarDefs: [],
    reemplazos: {},
    conVersionEsquema: true,
  },
  {
    archivo: "resumen-resolucion",
    claveEsquema: "ResumenResolucion",
    tipoRaiz: "ResumenResolucionApi",
    exportarDefs: ["ResumenResolucion", "SobreAlmacen"],
    reemplazos: { agentes: "RespuestaAgentes" },
    conVersionEsquema: true,
  },
  {
    archivo: "valores-agente",
    claveEsquema: "ValoresAgente",
    tipoRaiz: "ValoresAgenteApi",
    exportarDefs: [],
    reemplazos: { respuesta: "RespuestaValores", sobre: "SobreAlmacen" },
    conVersionEsquema: false,
  },
  {
    archivo: "credenciales",
    claveEsquema: "Credenciales",
    tipoRaiz: "RespuestaCredenciales",
    exportarDefs: ["CredencialDetectada"],
    reemplazos: {},
    conVersionEsquema: true,
  },
  {
    archivo: "evento-cambio-disco",
    claveEsquema: "EventoCambioDisco",
    tipoRaiz: "EventoCambioDisco",
    exportarDefs: [],
    reemplazos: {},
    conVersionEsquema: false,
  },
  {
    archivo: "error-http",
    claveEsquema: "ErrorHttp",
    tipoRaiz: "RespuestaErrorHttp",
    exportarDefs: ["ErrorApi"],
    reemplazos: {},
    conVersionEsquema: true,
  },
];

function convertirTipo(
  e: Esquema,
  resolverRef: (nombreDef: string) => string,
  reemplazos: Readonly<Record<string, string>> = {},
): string {
  if (typeof e.$ref === "string") {
    if (!e.$ref.startsWith("#/$defs/")) throw new Error("Referencia no soportada");
    return resolverRef(e.$ref.slice(8));
  }
  if (Object.hasOwn(e, "const")) return JSON.stringify(e.const);
  if (Array.isArray(e.enum)) return e.enum.map(v => JSON.stringify(v)).join(" | ");
  if (e.anyOf || e.oneOf) {
    return listaEsquemas(e.anyOf ?? e.oneOf).map(sub => convertirTipo(sub, resolverRef)).join(" | ");
  }
  if (Array.isArray(e.type)) {
    return listaCadenas(e.type).map(t => convertirTipo({ ...e, type: t }, resolverRef)).join(" | ");
  }
  switch (e.type) {
    case "string":
    case "boolean":
    case "null":
      return e.type;
    case "number":
    case "integer":
      return "number";
    case "array":
      if (!esObjeto(e.items)) throw new Error(`Array sin items objeto: ${JSON.stringify(e)}`);
      return `readonly (${convertirTipo(e.items, resolverRef)})[]`;
    case "object": {
      if (esObjeto(e.additionalProperties)) {
        return `{ readonly [clave: string]: ${convertirTipo(e.additionalProperties, resolverRef)} }`;
      }
      const props = esObjeto(e.properties) ? e.properties : {};
      const requeridas = new Set(listaCadenas(e.required));
      return `{ ${Object.entries(props).map(([clave, contenido]) => {
        if (!esObjeto(contenido)) throw new Error(`Propiedad invalida: ${clave}`);
        const tipoCampo = reemplazos[clave] ?? convertirTipo(contenido, resolverRef);
        return `readonly ${JSON.stringify(clave)}${requeridas.has(clave) ? "" : "?"}: ${tipoCampo};`;
      }).join(" ")} }`;
    }
    default:
      throw new Error(`Esquema sin tipo soportado: ${JSON.stringify(e)}`);
  }
}

async function leerEsquema(ruta: string): Promise<Esquema> {
  const valor: unknown = await Bun.file(ruta).json();
  if (!esObjeto(valor)) throw new Error(`El esquema ${ruta} debe ser un objeto JSON`);
  return valor;
}

async function validarVersion(ruta: string, esperada?: unknown): Promise<{ esquema: Esquema; version: number }> {
  const esquema = await leerEsquema(ruta);
  const props = esObjeto(esquema.properties) ? esquema.properties : undefined;
  const campoEsquema = props && esObjeto(props.esquema) ? props.esquema : undefined;
  const version = campoEsquema?.const;
  if (typeof version !== "number") throw new Error(`El esquema ${ruta} debe declarar una version numerica constante`);
  if (esperada !== undefined && version !== esperada) throw new Error(`Versiones de salida diferentes en ${ruta}`);
  return { esquema, version };
}

export async function generarTiposSalida(): Promise<string> {
  let salida = "// Generado desde esquemas/salida/*.json; no editar.\n// Comando: bun herramientas/tipos-salida.ts\n\n";
  let version: number | undefined;
  const defsVistos = new Map<string, { readonly origen: string; readonly serializado: string }>();

  for (const nombre of nombresSalida) {
    const prefijo = prefijoSalida(nombre);
    const leido = await validarVersion(resolve(import.meta.dir, `../esquemas/salida/${nombre}.json`), version);
    if (version === undefined) {
      version = leido.version;
      salida += `export const versionEsquemaSalida = ${version} as const;\n`;
      salida += `export const nombresEsquemasSalida = ${JSON.stringify(nombresSalida)} as const;\n\n`;
    }
    const resolverRef = (def: string) => `${prefijo}${def}`;
    const defs = esObjeto(leido.esquema.$defs) ? leido.esquema.$defs : {};
    for (const [clave, definicion] of Object.entries(defs)) {
      if (!esObjeto(definicion)) throw new Error(`Definicion invalida en ${nombre}.json: ${clave}`);
      const serializado = JSON.stringify(definicion);
      const previo = defsVistos.get(clave);
      if (previo && previo.serializado !== serializado) {
        throw new Error(`El $def ${clave} diverge entre ${previo.origen}.json y ${nombre}.json`);
      }
      if (!previo) defsVistos.set(clave, { origen: nombre, serializado });
      salida += `type ${prefijo}${clave} = ${convertirTipo(definicion, resolverRef)};\n`;
    }
    salida += `export type Respuesta${prefijo} = ${convertirTipo(leido.esquema, resolverRef)};\n\n`;
  }
  return salida.trimEnd() + "\n";
}

const prefijoSalida = (nombre: string): string =>
  nombre.split("-").map(parte => parte[0]!.toUpperCase() + parte.slice(1)).join("");

/**
 * Esquemas de salida como objetos importables (OpenAPI los publica en `components`).
 * Cada uno lleva `$id` propio para que sus `#/$defs/...` se resuelvan dentro del esquema
 * y no contra la raíz del documento que lo incluye.
 */
export async function generarEsquemasSalida(): Promise<string> {
  let salida = "// Generado desde esquemas/salida/*.json; no editar.\n// Comando: bun herramientas/tipos-salida.ts\n\n";
  const objetos: Record<string, Esquema> = {};
  for (const nombre of nombresSalida) {
    const esquema = await leerEsquema(resolve(import.meta.dir, `../esquemas/salida/${nombre}.json`));
    const { $schema, ...resto } = esquema;
    objetos[`Respuesta${prefijoSalida(nombre)}`] = { $schema, $id: `urn:rige:esquema-salida:${nombre}`, ...resto };
  }
  salida += `export const esquemasSalida = ${JSON.stringify(objetos, null, 2)} as const;\n`;
  return salida;
}

export async function generarContratosHttp(): Promise<string> {
  let salida = "// Generado desde esquemas/http/*.json; no editar.\n// Comando: bun herramientas/tipos-salida.ts\n";
  salida += 'import type { RespuestaAgentes, RespuestaValores } from "./salidas";\n\n';
  const versionBase = (await validarVersion(resolve(import.meta.dir, "../esquemas/salida/valores.json"))).version;
  const objetosEsquema: Record<string, Esquema> = {};
  const bloquesTipos: string[] = [];

  for (const spec of especificacionesHttp) {
    const ruta = resolve(import.meta.dir, `../esquemas/http/${spec.archivo}.json`);
    const esquema = spec.conVersionEsquema
      ? (await validarVersion(ruta, versionBase)).esquema
      : await leerEsquema(ruta);
    objetosEsquema[spec.claveEsquema] = esquema;
    const exportados = new Set<string>(spec.exportarDefs);
    const resolverRef = (def: string) => (exportados.has(def) ? def : `${spec.claveEsquema}${def}`);
    const defs = esObjeto(esquema.$defs) ? esquema.$defs : {};
    for (const [clave, definicion] of Object.entries(defs)) {
      if (!esObjeto(definicion)) throw new Error(`Definicion invalida en ${spec.archivo}.json: ${clave}`);
      const nombreDef = resolverRef(clave);
      const prefijoExport = exportados.has(clave) ? "export " : "";
      bloquesTipos.push(`${prefijoExport}type ${nombreDef} = ${convertirTipo(definicion, resolverRef)};`);
    }
    bloquesTipos.push(`export type ${spec.tipoRaiz} = ${convertirTipo(esquema, resolverRef, spec.reemplazos)};`);
  }

  salida += `export const esquemasHttp = ${JSON.stringify(objetosEsquema, null, 2)} as const;\n\n`;
  salida += bloquesTipos.join("\n\n") + "\n";
  return salida;
}

if (import.meta.main) {
  await Bun.write(resolve(import.meta.dir, "../paquetes/contratos/salidas.ts"), await generarTiposSalida());
  await Bun.write(resolve(import.meta.dir, "../paquetes/contratos/http.ts"), await generarContratosHttp());
  await Bun.write(resolve(import.meta.dir, "../paquetes/contratos/esquemas-salida.ts"), await generarEsquemasSalida());
}
