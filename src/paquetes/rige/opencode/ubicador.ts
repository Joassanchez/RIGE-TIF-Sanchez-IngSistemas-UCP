import type { ErrorAnalisis, ObservacionVia, ObservarVias, ViaUbicada } from "../dominio/contrato/adaptador";
import type { EntornoLectura } from "../dominio/contrato/entorno";
import type { Resultado } from "../dominio/resultado";
import type { ContextoOpenCode } from "./contexto";

const MAX_PROFUNDIDAD_MARKDOWN = 32;
const CARPETAS_MARKDOWN = ["command", "commands", "agent", "agents", "mode", "modes"] as const;

const normalizar = (ruta: string) => ruta.replaceAll("\\", "/");

const noSoportada = (nombre: string): Resultado<never, ErrorAnalisis> => ({
  exito: false,
  error: {
    categoria: "uso",
    codigo: "via-no-soportada",
    mensaje: `RIGE no incorpora ${normalizar(nombre)}.`,
  },
});

interface RegistroVia {
  readonly via: string;
  estado: ObservacionVia["estado"];
  readonly revisados: string[];
}

function crearObservadorVias(entorno: EntornoLectura, observar?: ObservarVias) {
  const mapa = new Map<string, RegistroVia>();

  function registrar(via: string, candidato?: string): void {
    if (!observar) return;
    let registro = mapa.get(via);
    if (!registro) {
      registro = { via, estado: "ausente", revisados: [] };
      mapa.set(via, registro);
    }
    if (candidato !== undefined && !registro.revisados.includes(normalizar(candidato))) {
      registro.revisados.push(normalizar(candidato));
    }
  }

  return {
    registrar,
    revisar(via: string, ruta: string) {
      registrar(via, ruta);
      return entorno.tipo(ruta);
    },
    variable(nombre: string, via?: string) {
      if (via) registrar(via, nombre);
      return entorno.variable(nombre);
    },
    marcarNoObservada(via: string) {
      registrar(via);
      if (observar) mapa.get(via)!.estado = "no_observada";
    },
    emitir(vias: readonly ViaUbicada[]) {
      if (!observar) return;
      for (const entrada of vias) {
        if (entrada.condicion !== "no_observada") mapa.get(entrada.via)!.estado = "presente";
      }
      observar([...mapa.values()]);
    },
  };
}

function subirDirectorios(
  via: string,
  objetivos: readonly string[],
  desde: string,
  hasta: string,
  entorno: EntornoLectura,
  obs: ReturnType<typeof crearObservadorVias>,
  soloTipo?: "archivo" | "directorio",
): string[] {
  const rutas: string[] = [];
  let actual = desde;
  while (true) {
    for (const objetivo of objetivos) {
      const ruta = entorno.unir(actual, objetivo);
      if (via === "directorio-opencode") obs.registrar("markdown", ruta);
      const tipo = obs.revisar(via, ruta);
      if (soloTipo ? tipo === soloTipo : tipo !== "inexistente") rutas.push(ruta);
    }
    if (hasta === actual) break;
    const superior = entorno.padre(actual);
    if (superior === actual) break;
    actual = superior;
  }
  return rutas;
}

function recolectarMarkdown(
  directorio: string,
  entorno: EntornoLectura,
  obs: ReturnType<typeof crearObservadorVias>,
): ViaUbicada[] {
  const markdown: string[] = [];
  const visitados = new Set<string>();

  function buscar(directorioMarkdown: string, recursivo: boolean, profundidad = 0): void {
    if (profundidad > MAX_PROFUNDIDAD_MARKDOWN) return;
    if (obs.revisar("markdown", directorioMarkdown) !== "directorio") return;
    let canonico = normalizar(directorioMarkdown);
    try {
      canonico = normalizar(entorno.real(directorioMarkdown));
    } catch {
      /* Usar ruta normalizada si real() no puede resolver un enlace */
    }
    if (visitados.has(canonico)) return;
    visitados.add(canonico);
    for (const nombre of entorno.listar(directorioMarkdown)) {
      const ruta = entorno.unir(directorioMarkdown, nombre);
      const tipo = obs.revisar("markdown", ruta);
      if (tipo === "archivo" && nombre.endsWith(".md")) markdown.push(ruta);
      else if (tipo === "directorio" && recursivo) buscar(ruta, true, profundidad + 1);
    }
  }

  for (const nombre of CARPETAS_MARKDOWN) {
    buscar(entorno.unir(directorio, nombre), !["mode", "modes"].includes(nombre));
  }

  const relativaA = (ruta: string) => normalizar(entorno.relativa(directorio, ruta));
  const esComando = (ruta: string) => /^commands?\//.test(relativaA(ruta));
  markdown.sort((a, b) => Number(esComando(b)) - Number(esComando(a))
    || (normalizar(a) < normalizar(b) ? -1 : normalizar(a) > normalizar(b) ? 1 : 0));

  return markdown.map(ruta => {
    const relativa = relativaA(ruta);
    const elemento = [esComando(ruta) ? "command" : "agent", relativa.split("/").slice(1).join("/").slice(0, -3)];
    return { via: "markdown", referencia: normalizar(ruta), condicion: "observada", elemento };
  });
}

export function validarVias(entorno: EntornoLectura): Resultado<void, ErrorAnalisis> {
  const variable = (nombre: string) => entorno.variable(nombre);
  for (const nombre of ["OPENCODE_DISABLE_PROJECT_CONFIG", "OPENCODE_TEST_HOME", "OPENCODE_TEST_MANAGED_CONFIG_DIR"]) {
    const valor = variable(nombre);
    const definida = nombre === "OPENCODE_TEST_HOME"
      ? valor !== undefined
      : nombre === "OPENCODE_DISABLE_PROJECT_CONFIG"
        ? ["true", "1"].includes(valor?.toLowerCase() ?? "")
        : Boolean(valor);
    if (definida) return noSoportada(nombre);
  }
  const config = variable("OPENCODE_CONFIG") || undefined;
  if (config !== undefined && !entorno.esAbsoluta(config)) return noSoportada("OPENCODE_CONFIG");
  const directorio = variable("OPENCODE_CONFIG_DIR");
  if (directorio) {
    if (!entorno.esAbsoluta(directorio) || entorno.unir(directorio) !== directorio || /[\\/]$/.test(directorio)
      || (entorno.plataforma !== "win32" && directorio.includes("\\"))
      || !["directorio", "inexistente"].includes(entorno.tipo(directorio))) {
      return noSoportada("OPENCODE_CONFIG_DIR");
    }
  }
  return { exito: true, valor: undefined };
}

export function ubicar(
  proyecto: string,
  entorno: EntornoLectura,
  contexto: ContextoOpenCode,
  observar?: ObservarVias,
): Resultado<readonly ViaUbicada[], ErrorAnalisis> {
  if (!entorno.esAbsoluta(proyecto) || entorno.tipo(proyecto) !== "directorio") {
    return {
      exito: false,
      error: {
        categoria: "uso",
        codigo: "proyecto-inexistente",
        mensaje: `El proyecto ${proyecto} no existe o no es un directorio.`,
      },
    };
  }

  const obs = crearObservadorVias(entorno, observar);
  const config = obs.variable("OPENCODE_CONFIG", "variable-config") || undefined;
  const { hogar, config: global, worktree } = contexto.parametros;
  const vias: ViaUbicada[] = [];

  const agregar = (via: string, ruta: string): void => {
    if (obs.revisar(via, ruta) === "archivo") {
      vias.push({ via, referencia: normalizar(ruta), condicion: "observada" });
    }
  };
  const noObservada = (via: string): void => {
    obs.marcarNoObservada(via);
    vias.push({ via, referencia: via, condicion: "no_observada" });
  };

  const heredada = entorno.unir(global, "config");
  if (obs.revisar("global", heredada) !== "inexistente") {
    return {
      exito: false,
      error: {
        categoria: "uso",
        codigo: "via-no-soportada",
        mensaje: `RIGE no incorpora ${normalizar(heredada)}: OpenCode lo migra al ejecutarse, escribe config.json y borra config; analizarlo antes daría un estado que OpenCode no usa.`,
      },
    };
  }

  noObservada("remota-wellknown");
  for (const nombre of ["config.json", "opencode.json", "opencode.jsonc"]) agregar("global", entorno.unir(global, nombre));
  if (config !== undefined) agregar("variable-config", entorno.unir(config));

  // Invertir la lista completa conserva json antes de jsonc dentro de cada nivel.
  for (const ruta of subirDirectorios("proyecto", ["opencode.jsonc", "opencode.json"], proyecto, worktree, entorno, obs, "archivo").reverse()) {
    vias.push({ via: "proyecto", referencia: normalizar(ruta), condicion: "observada" });
  }

  const directorioVariable = obs.variable("OPENCODE_CONFIG_DIR");
  const directorios = [...new Set([
    global,
    ...subirDirectorios("directorio-opencode", [".opencode"], proyecto, worktree, entorno, obs),
    entorno.unir(hogar, ".opencode"),
    ...(directorioVariable ? [directorioVariable] : []),
  ])];
  for (const directorio of directorios) {
    const contieneJson = normalizar(directorio).endsWith("/.opencode") || directorio === directorioVariable;
    // Una comprobacion sirve a ambas vias; no se inventan hijos de directorios ausentes.
    obs.registrar("markdown", directorio);
    if (contieneJson) obs.registrar("directorio-opencode", directorio);
    if (entorno.tipo(directorio) !== "directorio") continue;
    if (contieneJson) {
      for (const nombre of ["opencode.json", "opencode.jsonc"]) agregar("directorio-opencode", entorno.unir(directorio, nombre));
    }
    vias.push(...recolectarMarkdown(directorio, entorno, obs));
  }

  if (obs.variable("OPENCODE_CONFIG_CONTENT", "variable-contenido")) {
    vias.push({ via: "variable-contenido", referencia: "OPENCODE_CONFIG_CONTENT", condicion: "definida", constituyeEntrada: true });
  }
  noObservada("remota-organizacion");

  const administrada = entorno.plataforma === "win32"
    ? entorno.unir(obs.variable("ProgramData") || "C:\\ProgramData", "opencode")
    : entorno.plataforma === "darwin"
      ? "/Library/Application Support/opencode"
      : "/etc/opencode";
  for (const nombre of ["opencode.json", "opencode.jsonc"]) agregar("administrada", entorno.unir(administrada, nombre));

  noObservada("preferencias-macos");
  if (obs.variable("OPENCODE_PERMISSION", "variable-permiso")) {
    vias.push({ via: "variable-permiso", referencia: "OPENCODE_PERMISSION", condicion: "definida", constituyeEntrada: true });
  }

  obs.emitir(vias);
  return { exito: true, valor: vias };
}
