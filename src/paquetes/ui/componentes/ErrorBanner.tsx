import type { ErrorApi } from "../api/cliente";
import { vscodeHref } from "../utilidades/formato";
import { Badge } from "./Badge";

export function ErrorBanner({
  error,
  alReintentar,
}: {
  readonly error: ErrorApi;
  readonly alReintentar?: (() => void) | undefined;
}) {
  const ubi = error.ubicacion;
  const href = ubi
    ? vscodeHref(
        ubi.archivo,
        undefined,
        ubi.linea !== undefined && ubi.columna !== undefined ? { linea: ubi.linea, columna: ubi.columna } : undefined,
      )
    : null;

  return (
    <div className="error-banner" role="alert">
      <div className="error-banner__top">
        <Badge variante="danger" conPunto>
          {error.codigo}
        </Badge>
        {alReintentar ? (
          <button type="button" className="btn btn--secondary" onClick={alReintentar}>
            Reintentar
          </button>
        ) : null}
      </div>
      <p className="error-banner__msg">{error.mensaje}</p>
      {ubi ? (
        <p className="error-banner__hint mono">
          {href ? <a href={href}>{ubi.archivo}</a> : ubi.archivo}
        </p>
      ) : null}
      {error.pista ? <p className="error-banner__hint">Sugerencia: {error.pista}</p> : null}
    </div>
  );
}
