import type { Permisos, EvaluacionPermiso } from "../dominio/permisos/tipos";
import type { ReglaCadena } from "../dominio/resolucion/tipos";
import { disabled, evaluate, type PermissionV1 } from "./vendor/permiso";
import { herramientas } from "./objetivo";
import { match } from "./vendor/wildcard";
import { ACCIONES_PERMISO, limitesGenerales, plantillasExplicacion } from "./reglas";

type AccionPermiso = "allow" | "ask" | "deny";

function aReglasNativas(reglas: readonly ReglaCadena[]): PermissionV1.Ruleset {
  return reglas.map(r => {
    if (!ACCIONES_PERMISO.has(r.efecto as AccionPermiso)) throw new Error("Efecto de permiso no soportado.");
    return { permission: r.sujeto, pattern: r.patron, action: r.efecto as AccionPermiso };
  });
}

export function evaluar(reglas: readonly ReglaCadena[], sujeto: string, objetivo: string, plataforma: string): EvaluacionPermiso {
  const nativas = aReglasNativas(reglas);
  const determinante = evaluate(sujeto, objetivo, plataforma, nativas);
  const posicion = nativas.indexOf(determinante);
  return { determinante: posicion < 0 ? null : reglas[posicion]!.indice,
    coincidentes: reglas.filter(r => match(sujeto, r.sujeto, plataforma) && match(objetivo, r.patron, plataforma)).map(r => r.indice) };
}

export const permisos: Permisos = {
  herramienta(nombre, reglas, plataforma) {
    if (!herramientas.includes(nombre)) return undefined;
    return { nombre, ofrecida: !disabled([nombre], aReglasNativas(reglas), plataforma).has(nombre) };
  },
  plantillas: plantillasExplicacion,
  evaluar, ordenEfectos: ["deny", "ask", "allow"], efectoPorDefecto: "ask",
  declaraciones: [...limitesGenerales],
};
