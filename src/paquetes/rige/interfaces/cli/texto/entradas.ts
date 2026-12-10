import type { RespuestaEntradas } from "../../../aplicacion/respuestas/contrato-generado";
import { descomponerRuta, rutaVisible } from "../../presentacion/rutas";
import { condicionEntrada, estadoVia, nombreVia, plural } from "../../presentacion/vocabulario";
import {
  type CeldaTabla,
  type ContextoPresentacion,
  conProyecto,
  pintar,
  proyecto,
  tabla,
  seguro,
  limites,
  terminar,
  unirBloques,
} from "./formato";

function carpetaAncestro(rutaNorm: string, proyectoNorm: string): string | null {
  const proy = descomponerRuta(proyectoNorm);
  const sinOpenCode = rutaNorm.endsWith("/.opencode") ? rutaNorm.slice(0, -"/.opencode".length) || "/" : null;
  const ref = descomponerRuta(sinOpenCode ?? rutaNorm);
  if (!proy || !ref || proy.raizComparar !== ref.raizComparar) return null;
  const segsCarpeta = sinOpenCode !== null ? ref.segmentos : ref.segmentos.slice(0, -1);
  if (segsCarpeta.length >= proy.segmentos.length) return null;
  for (let i = 0; i < segsCarpeta.length; i++) {
    if (segsCarpeta[i] !== proy.segmentos[i]) return null;
  }
  return segsCarpeta.length === 0 ? ref.raizMostrar : `${ref.raizMostrar}${segsCarpeta.join("/")}`;
}

export function renderizarEntradas(r: RespuestaEntradas, c: ContextoPresentacion): string {
  const ctx = conProyecto(r, c);
  const proyNorm = ctx.proyecto ? ctx.proyecto.replaceAll("\\", "/") : undefined;
  const filas: CeldaTabla[][] = r.entradas.map(e => [
    nombreVia(e.via),
    { texto: rutaVisible(e.referencia, ctx.proyecto, ctx.hogar), rol: "declarado" },
    e.legibilidad === "ilegible" ? { texto: "ilegible", rol: "denegada" } : condicionEntrada(e.condicion),
  ]);

  const ordenTabla = [...new Set(r.entradas.map(e => e.via))];
  const viasOrdenadas = [...(r.vias ?? [])].sort((a, b) => {
    const ia = ordenTabla.indexOf(a.via);
    const ib = ordenTabla.indexOf(b.via);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return 0;
  });

  const indivisiblesRevisados: string[] = [];
  const lineasVias = viasOrdenadas.flatMap(v => {
    const cabecera = `${seguro(nombreVia(v.via))}: ${estadoVia(v.estado)} (${v.cantidad})`;
    if (!ctx.todo || v.estado !== "presente") return [cabecera];
    const entradasVia = new Set(
      r.entradas.filter(e => e.via === v.via).map(e => e.referencia.replaceAll("\\", "/"))
    );
    const items = v.revisados.map(rev => {
      const revNorm = rev.replaceAll("\\", "/");
      const anc = !entradasVia.has(revNorm) && proyNorm ? carpetaAncestro(revNorm, proyNorm) : null;
      return { rev, anc };
    });
    const carpetasAncestros = new Set(items.filter(x => x.anc !== null).map(x => x.anc!));
    const colapsar = carpetasAncestros.size > 1;
    const visibles = colapsar ? items.filter(x => x.anc === null) : items;
    const lineasRev = visibles.map(({ rev }) => {
      const vis = seguro(rutaVisible(rev, ctx.proyecto, ctx.hogar));
      indivisiblesRevisados.push(seguro(rev), vis);
      return `  ${vis}`;
    });
    if (colapsar) {
      const n = carpetasAncestros.size;
      lineasRev.push(
        `  ${pintar("estructura", `+ ${n} ${plural(n, "carpeta superior", "carpetas superiores")} sin archivo`, ctx)}`
      );
    }
    return [cabecera, ...lineasRev];
  });
  const conRevisadosOcultos = !ctx.todo && viasOrdenadas.some(v => v.estado === "presente" && v.revisados.length > 0);
  const avisoRevisados = conRevisadosOcultos ? [pintar("estructura", "+ lugares revisados (--todo)", ctx)] : [];

  const lineas = unirBloques([
    proyecto(r, ctx),
    [
      "Precedencia: la de abajo prevalece",
      ...tabla(["VÍA", "ENTRADA", "CONDICIÓN"], filas, ctx, {
        elasticas: [],
        apilado: ([via, entrada, condicion]) => [
          pintar("declarado", entrada!, ctx),
          `  ${via!} · ${condicion === "ilegible" ? pintar("denegada", condicion, ctx) : condicion!}`,
        ],
      }),
    ],
    [...lineasVias, ...avisoRevisados],
    limites(r, ctx),
  ]);

  const indivisibles = [
    ...r.entradas.map(e => seguro(rutaVisible(e.referencia, ctx.proyecto, ctx.hogar))),
    ...indivisiblesRevisados,
  ];
  return terminar(lineas, ctx, indivisibles);
}
