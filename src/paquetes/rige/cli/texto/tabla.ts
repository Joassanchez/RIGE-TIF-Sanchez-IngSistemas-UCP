import {
  atenuar,
  longitud,
  normalizarCelda,
  pintarCelda,
  recortar,
  seguro,
  textoCelda,
  type CeldaTabla,
  type ContextoColor,
  type Fragmento,
} from "./ansi";

export type Linea = string | { readonly tabla: string };

export const normalizarAncho = (valorAncho: number | undefined): number =>
  Math.max(40, valorAncho !== undefined && Number.isFinite(valorAncho) && valorAncho > 0 ? Math.floor(valorAncho) : 100);

export interface ContextoTabla extends ContextoColor {
  readonly ancho: number;
  readonly esConsola: boolean;
}

export interface ConfiguracionTabla {
  readonly elasticas?: readonly number[];
  readonly apilado?: (
    fila: readonly string[],
    celdas: readonly (readonly Fragmento[])[],
    indice: number,
  ) => readonly string[];
  readonly marcas?: readonly string[];
}

interface OpcionesTablaNormalizadas {
  readonly elasticas: readonly number[];
  readonly apilado?: ConfiguracionTabla["apilado"] | undefined;
  readonly marcas: readonly string[];
}

function normalizarConfiguracion(
  cabecera: readonly string[],
  configuracion: boolean | ConfiguracionTabla,
  marcas: readonly string[],
): OpcionesTablaNormalizadas {
  const base: ConfiguracionTabla = typeof configuracion === "boolean"
    ? { elasticas: configuracion ? [cabecera.length - 1] : [] }
    : configuracion;
  return {
    elasticas: base.elasticas ?? [],
    apilado: base.apilado,
    marcas: base.marcas ?? marcas,
  };
}

function dividirTablaHorizontal(
  cabecera: string[],
  filas: CeldaTabla[][],
  tamanos: readonly number[],
  limite: number,
  maximoColumnas: number,
  anchoMarca: number,
  c: ContextoTabla,
  configuracion: boolean | ConfiguracionTabla,
  marcas: readonly string[],
): Linea[] {
  const bloques: Linea[] = [];
  let inicio = 1;
  while (inicio < cabecera.length) {
    let fin = inicio + 1;
    let anchoAcum = tamanos[0]! + 2 + tamanos[inicio]! + anchoMarca;
    while (fin < cabecera.length && fin - inicio < maximoColumnas - 1) {
      const sig = anchoAcum + 2 + tamanos[fin]!;
      if (sig > limite) break;
      anchoAcum = sig;
      fin++;
    }
    const subCabecera = [cabecera[0]!, ...cabecera.slice(inicio, fin)];
    const subFilas = filas.map(f => [f[0]!, ...f.slice(inicio, fin)]);
    if (bloques.length > 0) bloques.push("");
    bloques.push(...tabla(subCabecera, subFilas, c, configuracion, marcas));
    inicio = fin;
  }
  return bloques;
}

function ajustarAnchosElasticos(
  cabecera: readonly string[],
  todas: readonly (readonly (readonly Fragmento[])[])[],
  textos: readonly (readonly string[])[],
  tamanos: number[],
  elasticas: readonly number[],
  apilado: ConfiguracionTabla["apilado"],
  limite: number,
  separadores: number,
  anchoMarca: number,
): Linea[] | null {
  const elasticasUnicas = [...new Set(elasticas.filter(i => i >= 0 && i < cabecera.length))];
  if (elasticasUnicas.length === 0 && apilado) {
    return textos.slice(1).flatMap((fila, i) => [...apilado(fila, todas[i + 1]!, i)]);
  }
  const anchoFijo = tamanos.reduce(
    (acum, tam, i) => (elasticasUnicas.includes(i) ? acum : acum + tam),
    separadores + anchoMarca,
  );
  const disponible = limite - anchoFijo;
  const minimos = new Map(elasticasUnicas.map(i => [
    i,
    Math.min(tamanos[i]!, Math.max(longitud(cabecera[i]!), 6)),
  ]));
  const minNecesario = elasticasUnicas.reduce((acum, i) => acum + minimos.get(i)!, 0);
  if (disponible < minNecesario) {
    if (apilado) {
      return textos.slice(1).flatMap((fila, i) => [...apilado(fila, todas[i + 1]!, i)]);
    }
    for (const i of elasticasUnicas) {
      tamanos[i] = Math.max(
        longitud(cabecera[i]!),
        Math.floor(Math.max(0, disponible) / elasticasUnicas.length),
      );
    }
    return null;
  }
  let actual = elasticasUnicas.reduce((acum, i) => acum + tamanos[i]!, 0);
  while (actual > disponible) {
    let mejor = -1;
    let mayorExceso = 0;
    for (const i of elasticasUnicas) {
      const exceso = tamanos[i]! - minimos.get(i)!;
      if (exceso > mayorExceso) {
        mayorExceso = exceso;
        mejor = i;
      }
    }
    if (mejor === -1) break;
    tamanos[mejor]!--;
    actual--;
  }
  return null;
}

function componerFila(
  filaTexto: readonly string[],
  tamanos: readonly number[],
  elasticasSet: ReadonlySet<number>,
  renderizarCelda: (indice: number, anchoMaximo?: number) => string,
): string {
  return filaTexto
    .map((texto, i) => {
      const anchoMaximo = elasticasSet.has(i) ? tamanos[i]! : undefined;
      const visible = anchoMaximo !== undefined ? recortar(texto, anchoMaximo) : texto;
      return renderizarCelda(i, anchoMaximo) + " ".repeat(Math.max(0, tamanos[i]! - longitud(visible)));
    })
    .join("  ")
    .replace(/ +$/, "");
}

export function tabla(
  cabecera: string[],
  filas: CeldaTabla[][],
  c: ContextoTabla,
  configuracion: boolean | ConfiguracionTabla = true,
  marcas: readonly string[] = [],
): Linea[] {
  if (filas.length === 0) return [];
  const opciones = normalizarConfiguracion(cabecera, configuracion, marcas);
  const limite = normalizarAncho(c.ancho);
  const maximoColumnas = Math.max(2, Math.floor((limite + 3) / 9));

  const todas = [cabecera.map(s => s.toUpperCase()), ...filas].map(fila => fila.map(normalizarCelda));
  const textos = todas.map(fila => fila.map(textoCelda));
  const tamanos = cabecera.map((_, i) => Math.max(...textos.map(fila => longitud(fila[i] ?? ""))));
  const separadores = Math.max(0, cabecera.length - 1) * 2;
  const anchoMarca = filas.reduce((max, _, i) => {
    const m = opciones.marcas[i];
    return m ? Math.max(max, 2 + longitud(seguro(m))) : max;
  }, 0);
  const anchoTotal = tamanos.reduce((a, b) => a + b, 0) + separadores + anchoMarca;

  if (
    opciones.elasticas.length === 0
    && !opciones.apilado
    && cabecera.length > 2
    && (cabecera.length > maximoColumnas || (c.esConsola && anchoTotal > limite))
  ) {
    return dividirTablaHorizontal(cabecera, filas, tamanos, limite, maximoColumnas, anchoMarca, c, configuracion, opciones.marcas);
  }

  if (c.esConsola && anchoTotal > limite && (opciones.elasticas.length > 0 || opciones.apilado)) {
    const apiladas = ajustarAnchosElasticos(
      cabecera,
      todas,
      textos,
      tamanos,
      opciones.elasticas,
      opciones.apilado,
      limite,
      separadores,
      anchoMarca,
    );
    if (apiladas !== null) return apiladas;
  }

  const elasticasSet = c.esConsola ? new Set(opciones.elasticas) : new Set<number>();
  const textoCabecera = componerFila(textos[0]!, tamanos, elasticasSet, (i, anchoMaximo) =>
    anchoMaximo !== undefined ? recortar(textos[0]![i]!, anchoMaximo) : textos[0]![i]!,
  );
  return [
    { tabla: atenuar(textoCabecera, c) },
    { tabla: atenuar(tamanos.map(n => "-".repeat(n)).join("  "), c) },
    ...todas.slice(1).map((fila, indice) => {
      const filaTexto = textos[indice + 1]!;
      const marca = opciones.marcas[indice];
      const linea = componerFila(filaTexto, tamanos, elasticasSet, (i, anchoMaximo) =>
        pintarCelda(fila[i]!, anchoMaximo, c),
      );
      return { tabla: linea + (marca ? `  ${atenuar(seguro(marca), c)}` : "") };
    }),
  ];
}
