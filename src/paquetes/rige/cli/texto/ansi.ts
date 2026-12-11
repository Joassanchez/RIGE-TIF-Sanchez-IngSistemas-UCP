import type { RolPresentacion } from "../presentacion/roles";

export interface Fragmento {
  readonly texto: string;
  readonly rol?: RolPresentacion;
}

export type CeldaTabla = string | Fragmento | readonly Fragmento[];

export interface ContextoColor {
  readonly colorHabilitado: boolean;
}

export const seguro = (texto: string): string =>
  texto.replace(/[\x00-\x1f\x7f]/g, c => `\\u${c.charCodeAt(0).toString(16).padStart(4, "0")}`);

export const longitud = (s: string): number => Array.from(s).length;

export function recortar(s: string, limite: number): string {
  if (limite <= 0) return "";
  if (limite === 1) return longitud(s) <= 1 ? s : "…";
  return longitud(s) <= limite ? s : Array.from(s).slice(0, limite - 1).join("") + "…";
}

export const codigosAnsi: Readonly<Record<RolPresentacion, number>> = {
  permitida: 32,
  pregunta: 33,
  denegada: 31,
  declarado: 36,
  nativo: 90,
  estructura: 90,
  rige: 1,
  desplazado: 2,
  pista: 1,
  parcial: 35,
};

const patronAnsi = /\x1b\[[0-9;]*m/g;

export const quitarAnsi = (texto: string): string => texto.replace(patronAnsi, "");

export const pintar = (
  rol: RolPresentacion,
  texto: string,
  c: ContextoColor,
): string => (!texto || !c.colorHabilitado ? texto : `\x1b[${codigosAnsi[rol]}m${texto}\x1b[0m`);

export const atenuar = (s: string, c: ContextoColor): string => pintar("estructura", s, c);

export function normalizarCelda(celda: CeldaTabla): readonly Fragmento[] {
  if (typeof celda === "string") return [{ texto: seguro(celda) }];
  if (Array.isArray(celda)) return (celda as readonly Fragmento[]).map(f => ({ ...f, texto: seguro(f.texto) }));
  const f = celda as Fragmento;
  return [{ ...f, texto: seguro(f.texto) }];
}

export function textoCelda(celda: readonly Fragmento[]): string {
  return celda.map(f => f.texto).join("");
}

export function pintarCelda(
  celda: readonly Fragmento[],
  limite: number | undefined,
  c: ContextoColor,
): string {
  const plano = textoCelda(celda);
  if (limite === undefined || longitud(plano) <= limite) {
    return celda.map(f => (f.rol ? pintar(f.rol, f.texto, c) : f.texto)).join("");
  }
  if (limite <= 0) return "";
  if (limite === 1) {
    const rol = celda[0]?.rol;
    return rol ? pintar(rol, "…", c) : "…";
  }
  let restante = limite - 1;
  let salida = "";
  let ultimoRol: RolPresentacion | undefined;
  for (const f of celda) {
    if (restante <= 0) break;
    const chars = Array.from(f.texto);
    if (chars.length <= restante) {
      salida += f.rol ? pintar(f.rol, f.texto, c) : f.texto;
      restante -= chars.length;
      ultimoRol = f.rol;
    } else {
      const trozo = chars.slice(0, restante).join("");
      salida += f.rol ? pintar(f.rol, trozo, c) : trozo;
      restante = 0;
      ultimoRol = f.rol;
    }
  }
  return salida + (ultimoRol ? pintar(ultimoRol, "…", c) : "…");
}

export function pintarFragmentos(celda: readonly Fragmento[], c: ContextoColor): string {
  return pintarCelda(celda, undefined, c);
}

export function estadoAnsiAlFinal(texto: string): string | null {
  let activo: string | null = null;
  for (const m of texto.matchAll(/\x1b\[([0-9;]*)m/g)) {
    const codigo = m[1]!;
    activo = codigo === "" || codigo === "0" ? null : m[0];
  }
  return activo;
}
