export interface CambioDisco {
  readonly ruta: string;
  readonly archivo: string;
  readonly instante: string;
}

export interface SuscripcionObservador {
  cerrar(): void;
}

export interface PuertoObservador {
  observar(
    rutas: readonly string[],
    alCambiar: (cambio: CambioDisco) => void,
  ): SuscripcionObservador;
}
