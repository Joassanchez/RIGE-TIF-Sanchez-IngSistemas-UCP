import type { Adaptador } from "@rige/nucleo/contrato/adaptador";
import { versionSoportada } from "./descriptor";
import { leerEntrada } from "./lector";
import { reglas, reglasHallazgos, plantillasHallazgo } from "./reglas";
import { secuenciar } from "./secuenciador";
import { ubicar } from "./ubicador";
import { cadena } from "./cadena";
import { permisos } from "./permisos";
import { resumirPermisos } from "./resumen-permisos";
import { prepararConsulta } from "./objetivo";
import { listarAgentes } from "./agentes";
import { contextoOpenCode, restaurarContextoOpenCode, type ContextoOpenCode } from "./contexto";
import { abarca, causaRutaRegla, elementosSinUso } from "./hallazgos";

export const adaptadorOpenCode: Adaptador<ContextoOpenCode> = {
  referencias: [
    { ruta: ["default_agent"], elemento: "agente", causa: "agente-predeterminado-inexistente" },
    { ruta: ["command", "*", "agent"], elemento: "agente", causa: "agente-comando-inexistente" },
  ],
  plantillasHallazgo,
  abarca,
  causaRutaRegla,
  elementosSinUso,
  contexto: contextoOpenCode,
  restaurarContexto: restaurarContextoOpenCode,
  listarAgentes,
  resumirPermisos,
  permisos,
  prepararConsulta,
  identidad: { herramienta: "opencode", version: versionSoportada },
  prefijoAgente: ["agent"],
  clavePermisos: "permission",
  motivosHallazgos: { parciales: "hallazgos-parciales", sustitucionSinValor: "wellknown-no-observada" },
  esSujetoComodin: sujeto => /[*?]/.test(sujeto),
  causaEntradaDescartada: entrada => entrada.via === "variable-permiso" ? "permiso-invalido" : "entrada-descartada",
  resumirElementos(resolucion, entradas, contexto) {
    const comandoExcluido = resolucion.noResueltas.some(n =>
      n.ruta.length === 0 || (n.ruta.length === 1 && n.ruta[0] === "command"));
    return {
      agentes: listarAgentes(resolucion, contexto).agentes.filter(a => a.estado === "activo" || a.estado === "no-observado").length,
      comandos: comandoExcluido
        ? 0
        : new Set([...resolucion.valores, ...resolucion.noResueltas].filter(v => v.ruta[0] === "command" && v.ruta.length >= 2).map(v => v.ruta[1]!)).size,
      entradas: entradas.filter(e => e.condicion === "observada" || e.condicion === "definida").length,
    };
  },
  reglas: { ...reglas, ...reglasHallazgos },
  estrategias: {},
  ubicar,
  leer(via, texto, entorno, contexto) {
    if (via.via !== "markdown") return leerEntrada(via, texto, entorno, contexto);
    const limpio = texto.replace(/^\uFEFF/, "");
    if (limpio.startsWith("---")) {
      const lineas = limpio.split(/\r?\n/);
      const cierre = lineas.findIndex((linea, indice) => indice > 0 && linea.trim() === "---");
      if (cierre > 0 && lineas.slice(1, cierre).some(linea => /^\s*name\s*:/.test(linea))) return { exito: false, error: { categoria: "uso",
        codigo: "via-no-soportada", mensaje: `RIGE no incorpora ${via.referencia.replaceAll("\\", "/")}.`,
      } };
    }
    return { exito: true, valor: [] };
  },
  secuenciar,
  cadena,
};
