export interface LimitesEjecucion {
  readonly maxBytesArchivo: number;
  readonly maxProfundidadDir: number;
  readonly maxPatronWildcard: number;
  readonly retencionPorProyecto: number;
  readonly recientesMax: number;
  readonly busyTimeoutMs: number;
  readonly maxCacheResoluciones: number;
}

export const limitesPorDefecto: LimitesEjecucion = Object.freeze({
  maxBytesArchivo: 5 * 1024 * 1024,
  maxProfundidadDir: 32,
  maxPatronWildcard: 512,
  retencionPorProyecto: 20,
  recientesMax: 10,
  busyTimeoutMs: 5000,
  maxCacheResoluciones: 5,
});
