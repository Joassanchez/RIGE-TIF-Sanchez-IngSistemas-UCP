import type {
  Aplicacion,
  ClaveNoResuelta,
  ErrorAnalisis,
  LecturaEntrada,
  Secuencia,
  ValorJson,
  ValorSustituidoUbicado,
} from "../dominio/contrato/adaptador";
import { esPrefijo } from "../dominio/resolucion/proyectar";
import { acumularSustituciones } from "../dominio/resolucion/sustituciones";
import type { Resultado } from "../dominio/resultado";
import { MODOS_AGENTE, esObjetoJson, esRutaPermiso } from "./reglas";
import { valoresNativos } from "./valores-implicitos";

const clavesAgente = new Set([
  "name", "model", "variant", "prompt", "description", "temperature", "top_p",
  "mode", "hidden", "color", "steps", "maxSteps", "options", "permission", "disable", "tools",
]);

interface HojaActiva {
  readonly ruta: readonly string[];
  readonly valor: ValorJson;
}

interface IndiceHojas {
  readonly hojas: Map<string, HojaActiva>;
  readonly hijosPorPrefijo: Map<string, Set<string>>;
  registrar(claveRuta: string, ruta: readonly string[], valor: ValorJson): void;
  eliminar(claveHoja: string): void;
}

function crearIndiceHojas(): IndiceHojas {
  const hojas = new Map<string, HojaActiva>();
  const hijosPorPrefijo = new Map<string, Set<string>>();

  return {
    hojas,
    hijosPorPrefijo,
    registrar(claveRuta, ruta, valor) {
      hojas.set(claveRuta, { ruta, valor });
      for (let k = 0; k < ruta.length; k++) {
        const clavePrefijo = JSON.stringify(ruta.slice(0, k));
        let conjunto = hijosPorPrefijo.get(clavePrefijo);
        if (conjunto === undefined) {
          conjunto = new Set();
          hijosPorPrefijo.set(clavePrefijo, conjunto);
        }
        conjunto.add(claveRuta);
      }
    },
    eliminar(claveHoja) {
      const hoja = hojas.get(claveHoja);
      if (!hoja) return;
      hojas.delete(claveHoja);
      for (let k = 0; k < hoja.ruta.length; k++) {
        const clavePrefijo = JSON.stringify(hoja.ruta.slice(0, k));
        const conjunto = hijosPorPrefijo.get(clavePrefijo);
        if (!conjunto) continue;
        conjunto.delete(claveHoja);
        if (conjunto.size === 0) hijosPorPrefijo.delete(clavePrefijo);
      }
    },
  };
}

function recolectarExclusiones(
  lecturas: readonly LecturaEntrada[],
): Resultado<{ readonly noResueltas: ClaveNoResuelta[]; readonly prefijosExcluidos: readonly (readonly string[])[] }, ErrorAnalisis> {
  const noResueltas: ClaveNoResuelta[] = [];
  const indicesExcluidos = new Map<string, number>();
  const excluidas = new Map<string, readonly string[]>();

  function excluir(ruta: readonly string[], regla: string, sustituciones?: readonly ValorSustituidoUbicado[]): void {
    const clave = JSON.stringify(ruta);
    const indice = indicesExcluidos.get(clave);
    if (indice !== undefined) {
      const anterior = noResueltas[indice]!;
      if (sustituciones?.length) {
        noResueltas[indice] = {
          ...anterior,
          sustituciones: acumularSustituciones(anterior.sustituciones, sustituciones),
        };
      }
      return;
    }
    indicesExcluidos.set(clave, noResueltas.length);
    excluidas.set(clave, ruta);
    noResueltas.push({ ruta, regla, ...(sustituciones?.length ? { sustituciones } : {}) });
  }

  // Se conocen todos los agentes afectados antes de aplicar cualquier hoja JSON.
  for (const { via } of lecturas) {
    if (via.via !== "markdown") continue;
    if (via.elemento === undefined) throw new Error("Vía Markdown sin nombre de elemento");
    excluir(via.elemento, "markdown-no-observado");
  }

  // Mantener separado del recorrido principal para preservar el orden de insercion en noResueltas.
  for (const { declaraciones } of lecturas) {
    for (const { ruta } of declaraciones) {
      const ambito = ruta[0] === "tools"
        ? []
        : ruta[0] === "agent" && ruta[2] === "tools"
          ? ruta.slice(0, 2)
          : undefined;
      if (ambito) {
        excluir([...ambito, "tools"], "tools-legado-no-incorporado");
        excluir([...ambito, "permission"], "tools-legado-no-incorporado");
      }
    }
  }

  // Las exclusiones de cualquier archivo afectan todas las lecturas, incluso las anteriores.
  for (const { via, declaraciones, orden } of lecturas) {
    for (const { ruta, valor, posicion, sustituciones } of declaraciones) {
      if (ruta[0] === "mode") {
        if (ruta.length === 1 && !esObjetoJson(valor)) {
          return {
            exito: false,
            error: {
              categoria: "uso",
              codigo: "contenido-no-soportado",
              mensaje: `RIGE no incorpora mode (${via.referencia.replaceAll("\\", "/")}:${posicion.linea}:${posicion.columna}).`,
            },
          };
        }
        if (ruta.length >= 2) {
          excluir(["agent", ruta[1]!], "fuera-del-v1");
          excluir(ruta.slice(0, 2), "fuera-del-v1");
        }
      }
      // Las variantes con sustituciones se validan en lector.ts sobre valorE sin exponer literales (RNF-04);
      // conservar las sin sustituciones aqui preserva la precedencia de errores entre lecturas.
      if (ruta[0] === "agent" && ["mode", "hidden", "disable"].includes(ruta[2] ?? "") && !sustituciones?.length) {
        const valido = ruta.length === 3 && (ruta[2] === "mode"
          ? typeof valor === "string" && MODOS_AGENTE.has(valor as "primary" | "subagent" | "all")
          : typeof valor === "boolean");
        if (!valido) {
          return {
            exito: false,
            error: {
              categoria: "uso",
              codigo: "configuracion-invalida",
              mensaje: `Configuración inválida en ${ruta.slice(0, 3).join(".")} (${via.referencia.replaceAll("\\", "/")}:${posicion.linea}:${posicion.columna}).`,
            },
          };
        }
      }
      if (sustituciones?.length) {
        const permiso = esRutaPermiso(ruta);
        const modo = ruta[0] === "agent" && ruta[2] === "mode";
        if (permiso || modo) {
          excluir(
            modo ? ruta.slice(0, 2) : ruta,
            "sustitucion-no-incorporada",
            sustituciones.map(s => ({ ...s, orden, referencia: via.referencia.replaceAll("\\", "/") })),
          );
        }
      }
      if (ruta[0] === "agent" && ruta.length >= 3) {
        if (ruta[2] === "maxSteps") {
          excluir([...ruta.slice(0, 2), "steps"], "fuera-del-v1");
          excluir(ruta.slice(0, 3), "fuera-del-v1");
        }
        if (!clavesAgente.has(ruta[2]!)) {
          excluir(ruta.slice(0, 3), "fuera-del-v1");
          excluir([...ruta.slice(0, 2), "options"], "fuera-del-v1");
        }
      }
      if (ruta[0] === "instructions" || ruta[0] === "plugin") excluir([ruta[0]!], "fuera-del-v1");
      if (ruta[0] === "agents") {
        excluir(["agents"], "forma-v2-no-incorporada");
        if (ruta.length >= 2) excluir(["agent", ruta[1]!], "forma-v2-no-incorporada");
      }
      if (ruta[0] === "commands") {
        excluir(["commands"], "forma-v2-no-incorporada");
        excluir(["command"], "forma-v2-no-incorporada");
      }
      if (ruta[0] === "model" && (ruta.length >= 2 || esObjetoJson(valor))) {
        excluir(["model"], "forma-v2-no-incorporada");
      }
    }
  }

  return { exito: true, valor: { noResueltas, prefijosExcluidos: [...excluidas.values()] } };
}

function emitirImplicitos(
  lecturas: readonly LecturaEntrada[],
  prefijosExcluidos: readonly (readonly string[])[],
  indice: IndiceHojas,
  emitirAplicacion: (aplicacion: Aplicacion) => void,
): void {
  const nombres = new Set([
    ...Object.keys(valoresNativos),
    ...lecturas.flatMap(l => l.declaraciones
      .filter(d => d.ruta[0] === "agent" && d.ruta.length >= 2)
      .map(d => d.ruta[1]!)),
  ]);
  for (const nombre of nombres) {
    const valores = Object.hasOwn(valoresNativos, nombre) ? valoresNativos[nombre]! : { mode: "all", native: false };
    for (const [clave, valor] of Object.entries(valores)) {
      const ruta = ["agent", nombre, clave];
      if (prefijosExcluidos.some(prefijo => esPrefijo(prefijo, ruta))) continue;
      emitirAplicacion({
        origen: { tipo: "implicito", regla: "valor-implicito-del-agente" },
        ruta,
        valor,
        estrategia: "reemplazo",
        regla: "valor-implicito-del-agente",
      });
      indice.registrar(JSON.stringify(ruta), ruta, valor);
    }
  }
}

function aplicarDeclaraciones(
  lecturas: readonly LecturaEntrada[],
  prefijosExcluidos: readonly (readonly string[])[],
  indice: IndiceHojas,
  emitirAplicacion: (aplicacion: Aplicacion) => void,
): void {
  for (const lectura of lecturas) {
    for (const declaracion of lectura.declaraciones) {
      const { ruta } = declaracion;
      if (prefijosExcluidos.some(prefijo => esPrefijo(prefijo, ruta))) continue;
      if (ruta[0] === "mode" && ruta.length === 1 && esObjetoJson(declaracion.valor)) continue;
      const claveRuta = JSON.stringify(ruta);
      const descendientes = indice.hijosPorPrefijo.get(claveRuta);
      const hayDescendiente = descendientes !== undefined && descendientes.size > 0;
      let ancestro: HojaActiva | undefined;
      const aBorrar: string[] = [];
      if (hayDescendiente) aBorrar.push(...descendientes);
      for (let k = 0; k < ruta.length; k++) {
        const clavePrefijo = JSON.stringify(ruta.slice(0, k));
        const hoja = indice.hojas.get(clavePrefijo);
        if (hoja !== undefined) {
          ancestro = hoja;
          aBorrar.push(clavePrefijo);
        }
      }
      const anterior = indice.hojas.get(claveRuta);
      if (anterior !== undefined) aBorrar.push(claveRuta);
      // Un objeto vacio se fusiona sin borrar las propiedades de un objeto anterior.
      if (esObjetoJson(declaracion.valor) && hayDescendiente) continue;
      const cambiaForma = (ancestro !== undefined && !esObjetoJson(ancestro.valor))
        || (hayDescendiente && !esObjetoJson(declaracion.valor))
        || (anterior !== undefined && esObjetoJson(anterior.valor) !== esObjetoJson(declaracion.valor));
      for (const claveHoja of aBorrar) indice.eliminar(claveHoja);
      indice.registrar(claveRuta, ruta, declaracion.valor);
      emitirAplicacion({
        origen: { tipo: "declarado", orden: lectura.orden, posicion: declaracion.posicion },
        ruta,
        valor: declaracion.valor,
        estrategia: cambiaForma ? "reemplazoSubarbol" : "reemplazo",
        regla: "orden-de-aplicacion",
        ...(declaracion.sustituciones?.length ? { sustituciones: declaracion.sustituciones } : {}),
      });
    }
  }
}

function aplicarDeshabilitaciones(
  hojas: ReadonlyMap<string, HojaActiva>,
  ultimaAplicacion: ReadonlyMap<string, Aplicacion>,
  aplicaciones: Aplicacion[],
): void {
  // disable se evalua tras fusionar las entradas, como en Agent.list del tag.
  // La propia hoja disable garantiza un rastro aun para un agente sin otras hojas.
  for (const { ruta, valor } of hojas.values()) {
    if (ruta.length !== 3 || ruta[0] !== "agent" || ruta[2] !== "disable" || valor !== true) continue;
    const declaracion = ultimaAplicacion.get(JSON.stringify(ruta))!;
    aplicaciones.push({ ...declaracion, ruta: ruta.slice(0, 2), estrategia: "eliminacion", regla: "agente-deshabilitado" });
  }
}

export function secuenciar(lecturas: readonly LecturaEntrada[]): Resultado<Secuencia, ErrorAnalisis> {
  const exclusiones = recolectarExclusiones(lecturas);
  if (!exclusiones.exito) return exclusiones;

  const { noResueltas, prefijosExcluidos } = exclusiones.valor;
  const aplicaciones: Aplicacion[] = [];
  const ultimaAplicacion = new Map<string, Aplicacion>();
  const emitirAplicacion = (aplicacion: Aplicacion) => {
    aplicaciones.push(aplicacion);
    ultimaAplicacion.set(JSON.stringify(aplicacion.ruta), aplicacion);
  };
  const indice = crearIndiceHojas();

  emitirImplicitos(lecturas, prefijosExcluidos, indice, emitirAplicacion);
  aplicarDeclaraciones(lecturas, prefijosExcluidos, indice, emitirAplicacion);
  aplicarDeshabilitaciones(indice.hojas, ultimaAplicacion, aplicaciones);

  return { exito: true, valor: { aplicaciones, noResueltas } };
}
