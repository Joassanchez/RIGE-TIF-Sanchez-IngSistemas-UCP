/** K-04: las vistas que leen el disco en vivo no muestran la foto guardada del análisis. */
export function AvisoLecturaEnVivo({ analisisId }: { readonly analisisId: number }) {
  return (
    <div className="alert alert--warn" role="note">
      <span>
        <strong>Lectura en vivo:</strong> esta vista muestra el estado actual del disco, no la foto del análisis #{analisisId}.
      </span>
    </div>
  );
}
