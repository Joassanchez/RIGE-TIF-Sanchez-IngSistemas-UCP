import { acumularSustituciones } from "@rige/nucleo/resolucion/sustituciones";
import { esPrefijo } from "@rige/nucleo/resolucion/proyectar";
import type { Aplicacion, ClaveNoResuelta, ErrorAnalisis, LecturaEntrada, Secuencia, ValorJson, ValorSustituidoUbicado } from "@rige/nucleo/contrato/adaptador";
import type { Resultado } from "@rige/nucleo/resultado";
import { valoresNativos } from "./valores-implicitos";

const esObjeto = (valor: ValorJson) => valor !== null && typeof valor === "object" && !Array.isArray(valor);
const clavesAgente = new Set(["name", "model", "variant", "prompt", "description", "temperature", "top_p",
  "mode", "hidden", "color", "steps", "maxSteps", "options", "permission", "disable", "tools"]);

export function secuenciar(lecturas: readonly LecturaEntrada[]): Resultado<Secuencia, ErrorAnalisis> {
  const aplicaciones: Aplicacion[] = [];
  const noResueltas: ClaveNoResuelta[] = [];
  const indicesExcluidos = new Map<string, number>();
  const excluidas = new Map<string, readonly string[]>();
  function excluir(ruta: readonly string[], regla: string, sustituciones?: readonly ValorSustituidoUbicado[]): void {
    const clave = JSON.stringify(ruta);
    const indice = indicesExcluidos.get(clave);
    if (indice !== undefined) {
      const anterior = noResueltas[indice]!;
      if (sustituciones?.length) noResueltas[indice] = { ...anterior,
        sustituciones: acumularSustituciones(anterior.sustituciones, sustituciones) };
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
  for (const { declaraciones } of lecturas) {
    for (const { ruta } of declaraciones) {
      const ambito = ruta[0] === "tools" ? []
        : ruta[0] === "agent" && ruta[2] === "tools" ? ruta.slice(0, 2) : undefined;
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
        if (ruta.length === 1 && !esObjeto(valor)) return { exito: false, error: { categoria: "uso",
          codigo: "contenido-no-soportado",
          mensaje: `RIGE no incorpora mode (${via.referencia.replaceAll("\\", "/")}:${posicion.linea}:${posicion.columna}).`,
        } };
        if (ruta.length >= 2) {
          excluir(["agent", ruta[1]!], "fuera-del-v1");
          excluir(ruta.slice(0, 2), "fuera-del-v1");
        }
      }
      if (ruta[0] === "agent" && ["mode", "hidden", "disable"].includes(ruta[2] ?? "")
        && !sustituciones?.length) {
        const valido = ruta.length === 3 && (ruta[2] === "mode"
          ? typeof valor === "string" && ["primary", "subagent", "all"].includes(valor) : typeof valor === "boolean");
        if (!valido) return { exito: false, error: { categoria: "uso", codigo: "configuracion-invalida",
          mensaje: `Configuración inválida en ${ruta.slice(0, 3).join(".")} (${via.referencia.replaceAll("\\", "/")}:${posicion.linea}:${posicion.columna}).` } };
      }
      if (sustituciones?.length) {
        const permiso = ruta[0] === "permission" || (ruta[0] === "agent" && ruta[2] === "permission");
        const modo = ruta[0] === "agent" && ruta[2] === "mode";
        if (permiso || modo) excluir(modo ? ruta.slice(0, 2) : ruta, "sustitucion-no-incorporada",
          sustituciones.map(s => ({ ...s, orden, referencia: via.referencia.replaceAll("\\", "/") })));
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
      if (ruta[0] === "model" && (ruta.length >= 2 || esObjeto(valor))) {
        excluir(["model"], "forma-v2-no-incorporada");
      }
    }
  }
  const prefijosExcluidos = [...excluidas.values()];
  const hojas = new Map<string, { readonly ruta: readonly string[]; readonly valor: ValorJson }>();
  const hijosPorPrefijo = new Map<string, Set<string>>();
  const registrarHoja = (claveRuta: string, ruta: readonly string[], valor: ValorJson) => {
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
  };
  const eliminarHoja = (claveHoja: string) => {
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
  };
  const ultimaAplicacion = new Map<string, typeof aplicaciones[number]>();
  const emitirAplicacion = (aplicacion: typeof aplicaciones[number]) => {
    aplicaciones.push(aplicacion);
    ultimaAplicacion.set(JSON.stringify(aplicacion.ruta), aplicacion);
  };
  const nombres = new Set([...Object.keys(valoresNativos), ...lecturas.flatMap(l => l.declaraciones
    .filter(d => d.ruta[0] === "agent" && d.ruta.length >= 2).map(d => d.ruta[1]!))]);
  for (const nombre of nombres) {
    const valores = Object.hasOwn(valoresNativos, nombre) ? valoresNativos[nombre]! : { mode: "all", native: false };
    for (const [clave, valor] of Object.entries(valores)) {
      const ruta = ["agent", nombre, clave];
      if (prefijosExcluidos.some(prefijo => esPrefijo(prefijo, ruta))) continue;
      emitirAplicacion({ origen: { tipo: "implicito", regla: "valor-implicito-del-agente" },
        ruta, valor, estrategia: "reemplazo", regla: "valor-implicito-del-agente" });
      registrarHoja(JSON.stringify(ruta), ruta, valor);
    }
  }
  for (const lectura of lecturas) {
    for (const declaracion of lectura.declaraciones) {
      const { ruta } = declaracion;
      if (prefijosExcluidos.some(prefijo => esPrefijo(prefijo, ruta))) continue;
      if (ruta[0] === "mode" && ruta.length === 1 && esObjeto(declaracion.valor)) continue;
      const claveRuta = JSON.stringify(ruta);
      const descendientes = hijosPorPrefijo.get(claveRuta);
      const hayDescendiente = descendientes !== undefined && descendientes.size > 0;
      let ancestro: { readonly ruta: readonly string[]; readonly valor: ValorJson } | undefined;
      const aBorrar: string[] = [];
      if (hayDescendiente) aBorrar.push(...descendientes);
      for (let k = 0; k < ruta.length; k++) {
        const clavePrefijo = JSON.stringify(ruta.slice(0, k));
        const hoja = hojas.get(clavePrefijo);
        if (hoja !== undefined) {
          ancestro = hoja;
          aBorrar.push(clavePrefijo);
        }
      }
      const anterior = hojas.get(claveRuta);
      if (anterior !== undefined) aBorrar.push(claveRuta);
      // Un objeto vacio se fusiona sin borrar las propiedades de un objeto anterior.
      if (esObjeto(declaracion.valor) && hayDescendiente) continue;
      const cambiaForma = (ancestro !== undefined && !esObjeto(ancestro.valor))
        || (hayDescendiente && !esObjeto(declaracion.valor))
        || (anterior !== undefined && esObjeto(anterior.valor) !== esObjeto(declaracion.valor));
      for (const claveHoja of aBorrar) eliminarHoja(claveHoja);
      registrarHoja(claveRuta, ruta, declaracion.valor);
      emitirAplicacion({ origen: { tipo: "declarado", orden: lectura.orden, posicion: declaracion.posicion },
        ruta, valor: declaracion.valor, estrategia: cambiaForma ? "reemplazoSubarbol" : "reemplazo", regla: "orden-de-aplicacion",
        ...(declaracion.sustituciones?.length ? { sustituciones: declaracion.sustituciones } : {}) });
    }
  }
  // disable se evalua tras fusionar las entradas, como en Agent.list del tag.
  // La propia hoja disable garantiza un rastro aun para un agente sin otras hojas.
  for (const { ruta, valor } of hojas.values()) {
    if (ruta.length !== 3 || ruta[0] !== "agent" || ruta[2] !== "disable" || valor !== true) continue;
    const declaracion = ultimaAplicacion.get(JSON.stringify(ruta))!;
    aplicaciones.push({ ...declaracion, ruta: ruta.slice(0, 2), estrategia: "eliminacion", regla: "agente-deshabilitado" });
  }
  return { exito: true, valor: { aplicaciones, noResueltas } };
}
