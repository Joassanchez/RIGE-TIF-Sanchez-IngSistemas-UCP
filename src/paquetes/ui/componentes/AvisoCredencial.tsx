import { contieneCredencialValor } from "../utilidades/credenciales";
import { formatearValor } from "../utilidades/formato";

export const TEXTO_AVISO_CREDENCIAL = "Posible credencial escrita en forma literal";

/** Aviso heurístico junto a un valor literal que parece credencial (D-76, R-18): el valor sigue visible. */
export function AvisoCredencial() {
  return (
    <span role="note" aria-label={TEXTO_AVISO_CREDENCIAL} className="badge badge--warn aviso-credencial">
      {TEXTO_AVISO_CREDENCIAL}
    </span>
  );
}

/**
 * Muestra el valor completo tal como lo devuelve la API y, si parece una credencial
 * literal, agrega el aviso. Lo sustituido ({env:…}, {file:…}) nunca trae contenido (RNF-04).
 */
export function ValorConAviso({
  valor,
  clave,
  className,
}: {
  readonly valor: unknown;
  readonly clave?: string | undefined;
  readonly className?: string | undefined;
}) {
  const texto = formatearValor(valor);
  if (!contieneCredencialValor(valor, clave)) return <span className={className}>{texto}</span>;
  return (
    <span className="secret-value">
      <span className={className}>{texto}</span>
      <AvisoCredencial />
    </span>
  );
}
