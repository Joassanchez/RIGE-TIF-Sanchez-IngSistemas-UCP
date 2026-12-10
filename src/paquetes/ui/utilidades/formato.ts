import type { RespuestaHallazgos, RespuestaPermiso } from "../../rige/aplicacion/respuestas/contrato-generado";

export function nombreCortoProyecto(ruta: string): string {
  const limpia = ruta.replaceAll("\\", "/").replace(/\/+$/, "");
  const partes = limpia.split("/").filter(Boolean);
  return partes.at(-1) || limpia || ruta;
}

export function fechaLocal(iso: string): string {
  const fecha = new Date(iso);
  if (Number.isNaN(fecha.getTime())) return iso;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(fecha.getDate())}/${pad(fecha.getMonth() + 1)}/${fecha.getFullYear()} ${pad(fecha.getHours())}:${pad(fecha.getMinutes())}`;
}

export function formatearValor(valor: unknown): string {
  if (valor === undefined) return "—";
  if (typeof valor === "string") return valor;
  if (typeof valor === "number" || typeof valor === "boolean" || valor === null) return String(valor);
  return JSON.stringify(valor);
}

export function vscodeHref(
  referencia: string | null | undefined,
  localizacion?: string | null,
  posicion?: { readonly linea: number; readonly columna: number },
): string | null {
  if (!referencia) return null;
  const normalizada = referencia.replaceAll("\\", "/");
  if (!normalizada.startsWith("/") && !/^[A-Za-z]:\//.test(normalizada)) return null;

  let sufijoPos = "";
  if (posicion !== undefined) {
    sufijoPos = `:${posicion.linea}:${posicion.columna}`;
  } else if (localizacion) {
    const match = /:(\d+:\d+)$/.exec(localizacion);
    if (match?.[1]) sufijoPos = `:${match[1]}`;
  }

  const codificar = (ruta: string) =>
    ruta.split("/").map((seg) => encodeURIComponent(seg)).join("/");

  if (normalizada.startsWith("//")) {
    return `vscode://file//${codificar(normalizada.slice(2))}${sufijoPos}`;
  }
  const conBarra = normalizada.startsWith("/") ? normalizada : `/${normalizada}`;
  return `vscode://file${codificar(conBarra)}${sufijoPos}`;
}

export function textoCortoUbicacion(referencia: string | null, proyecto: string, localizacion?: string): string {
  if (localizacion && !referencia) return localizacion;
  if (!referencia) return "—";
  const normRef = referencia.replaceAll("\\", "/");
  const normProy = proyecto.replaceAll("\\", "/").replace(/\/+$/, "");
  let corta = normRef;
  if (normProy && normRef.startsWith(`${normProy}/`)) {
    corta = `./${normRef.slice(normProy.length + 1)}`;
  } else {
    const segs = normRef.split("/").filter(Boolean);
    if (segs.length > 2) corta = `…/${segs.slice(-2).join("/")}`;
  }
  if (localizacion) {
    const match = /:(\d+:\d+)$/.exec(localizacion);
    if (match?.[1]) return `${corta}:${match[1]}`;
  }
  return corta;
}

const vias: Readonly<Record<string, string>> = {
  nativo: "OpenCode",
  implicito: "Fábrica",
  "nativo-opencode": "OpenCode",
  "remota-wellknown": "Remota (.well-known)",
  global: "Global del usuario",
  "variable-contenido": "Variable de contenido",
  "variable-config": "Variable de ruta",
  proyecto: "Proyecto",
  "directorio-opencode": "Directorio .opencode",
  markdown: "Agente Markdown",
  "remota-organizacion": "Organización remota",
  administrada: "Administrada del sistema",
  "preferencias-macos": "Preferencias macOS",
  "variable-permiso": "Variable de permisos",
  "administrada-sistema": "Sistema",
  "directorio-sistema": "Sistema",
  "directorio-config": "Global",
  "global-usuario": "Global",
  "directorio-trabajo": "Proyecto",
  home: "Usuario (.opencode)",
};

export function etiquetaEfecto(efecto: string | null | undefined): string {
  if (efecto === "allow" || efecto === "permitida") return "Permitido";
  if (efecto === "ask" || efecto === "pregunta") return "Pregunta antes";
  if (efecto === "deny" || efecto === "denegada") return "Denegado";
  if (efecto === "parcial") return "Parcial";
  return "Sin decisión";
}

export function etiquetaVia(via: string | null, origenTipo: string): string {
  if (via !== null) return vias[via] ?? via;
  if (origenTipo === "implicito") return "Fábrica";
  if (origenTipo === "nativo") return "OpenCode";
  return origenTipo;
}

export function etiquetaModo(modo: string): string {
  if (modo === "primary") return "Principal";
  if (modo === "subagent") return "Subagente";
  if (modo === "all") return "Principal y subagente";
  return modo;
}

export function etiquetaEstadoVia(estado: string): string {
  if (estado === "presente") return "presente";
  if (estado === "ausente") return "ausente";
  if (estado === "no_observada") return "no observada";
  return estado.replaceAll("_", " ");
}

const nombresHallazgo: Readonly<Record<string, string>> = {
  "entrada-ilegible": "Entrada ilegible",
  "entrada-descartada": "Entrada descartada",
  "sustitucion-sin-valor": "Sustitución sin valor",
  "referencia-no-resuelta": "Referencia no resuelta",
  "regla-sin-efecto": "Regla sin efecto",
  "elemento-sin-uso": "Elemento sin uso",
};

export function etiquetaHallazgo(tipo: string): string {
  return nombresHallazgo[tipo] ?? tipo.replaceAll("-", " ");
}

function citarShell(valor: string): string {
  return `'${valor.replaceAll("'", "'\\''")}'`;
}

export function comandoCliPermiso(params: {
  readonly proyecto: string;
  readonly agente: string;
  readonly forma: "sujeto" | "herramienta";
  readonly nombre: string;
  readonly objetivo: string;
  readonly lanzadoPor?: string;
}): string {
  const partes = [
    "bun run rige -- permiso",
    "--proyecto",
    citarShell(params.proyecto),
    "--agente",
    citarShell(params.agente),
    params.forma === "herramienta" ? "--herramienta" : "--sujeto",
    citarShell(params.nombre),
    "--objetivo",
    citarShell(params.objetivo),
    ...(params.lanzadoPor ? ["--lanzado-por", citarShell(params.lanzadoPor)] : []),
    "--explicar",
  ];
  return partes.join(" ");
}

export function generarMarkdownPermiso(respuesta: RespuestaPermiso): string {
  const det =
    respuesta.determinante !== null
      ? respuesta.cadena.find((r) => r.indice === respuesta.determinante)
      : undefined;
  const lineas = [
    `### Veredicto RIGE · ${respuesta.agente} / ${respuesta.consulta.sujeto} "${respuesta.consulta.objetivo}"`,
    `- **Decisión:** ${etiquetaEfecto(respuesta.decision)}`,
    ...(respuesta.explicacion?.length ? [`- **Resumen:** ${respuesta.explicacion[0]}`] : []),
    ...(det
      ? [
          `- **Regla determinante:** #${det.indice + 1} \`${det.sujeto} ${det.patron}\` → **${etiquetaEfecto(det.efecto)}** (${det.declaracion?.localizacion ?? etiquetaVia(det.declaracion?.via ?? null, det.origen.tipo)})`,
        ]
      : []),
    ...(respuesta.nativaAnulada
      ? [`- **Protección nativa anulada:** regla #${respuesta.nativaAnulada.regla + 1} anulada por #${respuesta.nativaAnulada.por + 1}`]
      : []),
  ];
  return lineas.join("\n");
}

export function generarMarkdownHallazgo(h: RespuestaHallazgos["hallazgos"][number]): string {
  const claveTexto = h.clave?.length ? h.clave.join(".") : "general";
  return [
    `### ${etiquetaHallazgo(h.tipo)} · ${claveTexto}`,
    `- **Ubicación:** \`${h.localizacion}\``,
    `- **Causa:** ${h.explicacion ?? h.causa}`,
    ...(h.parametros.referencia ? [`- **Referencia:** \`${h.parametros.referencia}\``] : []),
  ].join("\n");
}

export function copiarAlPortapapeles(texto: string): void {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    void navigator.clipboard.writeText(texto).catch(() => {});
  }
}

export function descargarJson(nombreArchivo: string, datos: unknown): void {
  const contenido = JSON.stringify(datos, null, 2);
  const blob = new Blob([contenido], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = nombreArchivo;
  document.body.appendChild(enlace);
  enlace.click();
  document.body.removeChild(enlace);
  URL.revokeObjectURL(url);
}
