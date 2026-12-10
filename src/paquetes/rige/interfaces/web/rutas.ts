export function esArchivoLocal(referencia: string, via?: string | null): boolean {
  return (
    via !== "variable-contenido"
    && via !== "variable-permiso"
    && !via?.startsWith("remota-")
    && (/^\//.test(referencia) || /^[a-z]:[\\/]/i.test(referencia) || /^\\\\[^\\]+\\/.test(referencia))
  );
}

export function enlaceVscode(
  referencia: string | null,
  posicion?: { readonly linea: number; readonly columna: number } | null,
  via?: string | null,
): string | null {
  if (!referencia || !posicion || !esArchivoLocal(referencia, via)) return null;
  const normalizada = referencia.replaceAll("\\", "/");
  const codificar = (segmento: string) =>
    encodeURIComponent(segmento).replaceAll("'", "%27").replaceAll('"', "%22");
  const partes = normalizada.split("/");
  const codificada = partes
    .map((parte, indice) => (indice === 0 && /^[a-z]:$/i.test(parte) ? parte : codificar(parte)))
    .join("/");
  return normalizada.startsWith("//")
    ? `vscode://file//${codificada.slice(2)}:${posicion.linea}:${posicion.columna}`
    : `vscode://file/${codificada.startsWith("/") ? codificada.slice(1) : codificada}:${posicion.linea}:${posicion.columna}`;
}
