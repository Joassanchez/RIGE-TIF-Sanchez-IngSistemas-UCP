import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import type { RespuestaHallazgos, RespuestaPermiso, RespuestaValores } from "@rige/contratos/salidas";
import type { RespuestaCredenciales } from "../api/cliente";
import { DrawerProcedencia } from "../componentes/DrawerProcedencia";
import { TEXTO_AVISO_CREDENCIAL } from "../componentes/AvisoCredencial";
import { AvisosValores, FilaValor } from "./Agentes";
import { VistaEntradas } from "./Entradas";
import { VistaHallazgos } from "./Hallazgos";
import { CeldaDiff } from "./Historial";
import { DetalleVeredicto } from "./Permisos";

type ItemValor = RespuestaValores["valores"][number];
type Declaracion = ItemValor["rastro"]["determinante"];

const TOKEN = "ghp_PruebaUnidadNoReal1234567890";
const PROYECTO = "/tmp/proyecto";

function declaracion(valor: unknown, archivo: string, linea: number): Declaracion {
  return {
    origen: { tipo: "declarado", orden: 1, posicion: { linea, columna: 5 } },
    via: "proyecto",
    referencia: `${PROYECTO}/${archivo}`,
    valor,
    regla: "prevalece-posterior",
    localizacion: `${PROYECTO}/${archivo}:${linea}:5`,
  } as Declaracion;
}

function item(clave: string, valor: unknown, desplazadas: readonly Declaracion[] = []): ItemValor {
  return {
    clave,
    rastro: {
      ruta: clave.split("."),
      indiceFusion: 0,
      valor,
      determinante: declaracion(valor, "opencode.jsonc", 9),
      motivo: "prevalece-posterior",
      desplazadas,
    },
  } as ItemValor;
}

const fila = (props: Parameters<typeof FilaValor>[0]) =>
  renderToStaticMarkup(<table><tbody><FilaValor {...props} /></tbody></table>);

const sinAccion = () => {};

describe("U-1 valor literal visible con aviso", () => {
  test("Agentes: la fila muestra la credencial completa, el aviso con role y sin Revelar", () => {
    const html = fila({ item: item("options.token", TOKEN), proyecto: PROYECTO, rutaCompleta: false, alAbrir: sinAccion });
    expect(html).toContain(TOKEN);
    expect(html).toContain(TEXTO_AVISO_CREDENCIAL);
    expect(html).toContain('role="note"');
    expect(html).not.toContain("Revelar");
    expect(html).not.toContain("••••");
  });

  test("Agentes: un valor sustituido {env:…} no lleva aviso", () => {
    const html = fila({ item: item("options.apiKey", "{env:OPENAI_API_KEY}"), proyecto: PROYECTO, rutaCompleta: false, alAbrir: sinAccion });
    expect(html).toContain("{env:OPENAI_API_KEY}");
    expect(html).not.toContain(TEXTO_AVISO_CREDENCIAL);
  });

  test("Drawer: valor completo con aviso y sin Revelar/Ocultar", () => {
    const html = renderToStaticMarkup(
      <DrawerProcedencia item={item("options.token", TOKEN)} proyecto={PROYECTO} agente="build" motivoReglas={{}} alCerrar={sinAccion} />,
    );
    expect(html).toContain(TOKEN);
    expect(html).toContain(TEXTO_AVISO_CREDENCIAL);
    expect(html).not.toContain("Revelar");
  });

  test("Historial: la celda de comparación muestra el valor completo con aviso", () => {
    const estado = { valor: TOKEN, determinante: declaracion(TOKEN, "opencode.jsonc", 9) } as Parameters<typeof CeldaDiff>[0]["estado"];
    const html = renderToStaticMarkup(<CeldaDiff estado={estado} clave="token" proyecto={PROYECTO} claseValor="x" />);
    expect(html).toContain(TOKEN);
    expect(html).toContain(TEXTO_AVISO_CREDENCIAL);
    expect(html).not.toContain("Revelar");
  });

  test("Hallazgos: cada posible credencial lleva el aviso accesible", () => {
    const credenciales = {
      esquema: 2,
      proyecto: PROYECTO,
      advertencia: "heurística",
      credenciales: [{
        patron: "github-token", etiqueta: "Token de GitHub", clave: "agent.build.options.token", via: "proyecto",
        referencia: `${PROYECTO}/opencode.jsonc`, localizacion: `${PROYECTO}/opencode.jsonc:9:5`, vistaPrevia: "ghp_••••7890",
      }],
    } as RespuestaCredenciales;
    const html = renderToStaticMarkup(
      <VistaHallazgos analisisId={3} proyecto={PROYECTO} hallazgos={null} credenciales={credenciales} error={null} errorCredenciales={null} cargando={false} alNotificar={sinAccion} />,
    );
    expect(html).toContain(TEXTO_AVISO_CREDENCIAL);
    expect(html).toContain('role="note"');
  });
});

describe("U-3 paridad de contenido con la CLI", () => {
  const permiso = {
    agente: "build",
    consulta: { sujeto: "bash", objetivo: "ls", objetivoEvaluado: "ls", forma: "herramienta", herramienta: "bash" },
    explicacion: ["Primera línea de la explicación.", "Segunda línea de la explicación."],
    declaraciones: ["reglas-agente-lanzador-excluidas"],
    advertencias: ["advertencia-de-prueba"],
    reglas: { "reglas-agente-lanzador-excluidas": "Se excluyen las reglas del lanzador.", "advertencia-de-prueba": "Texto de la advertencia." },
    herramienta: { nombre: "bash", ofrecida: false },
  } as unknown as RespuestaPermiso;

  test("Permisos: explicación completa, declaraciones, advertencias y herramienta ofrecida", () => {
    const html = renderToStaticMarkup(<DetalleVeredicto resultado={permiso} />);
    expect(html).toContain("Primera línea de la explicación.");
    expect(html).toContain("Segunda línea de la explicación.");
    expect(html).toContain("Se excluyen las reglas del lanzador.");
    expect(html).toContain("Texto de la advertencia.");
    expect(html).toContain("no se ofrece al agente");
    const ofrecida = renderToStaticMarkup(
      <DetalleVeredicto resultado={{ ...permiso, herramienta: { nombre: "bash", ofrecida: true } }} />,
    );
    expect(ofrecida).toContain("se ofrece al agente");
    expect(ofrecida).not.toContain("no se ofrece");
  });

  test("Agentes: muestra las advertencias (declaraciones) de la respuesta de valores", () => {
    const respuesta = {
      declaraciones: ["version-no-determinada"],
      reglas: { "version-no-determinada": "No se pudo determinar la versión de OpenCode." },
    } as unknown as RespuestaValores;
    const html = renderToStaticMarkup(<AvisosValores respuesta={respuesta} />);
    expect(html).toContain("No se pudo determinar la versión de OpenCode.");
    expect(renderToStaticMarkup(<AvisosValores respuesta={{ ...respuesta, declaraciones: [] }} />)).toBe("");
  });

  test("Hallazgos: muestra los motivos de parcialidad", () => {
    const hallazgos = {
      proyecto: PROYECTO,
      hallazgos: [],
      incompleta: true,
      motivos: ["entrada-ilegible"],
      reglas: { "entrada-ilegible": "Una entrada no se pudo leer." },
      declaraciones: [],
    } as unknown as RespuestaHallazgos;
    const html = renderToStaticMarkup(
      <VistaHallazgos analisisId={3} proyecto={PROYECTO} hallazgos={hallazgos} credenciales={null} error={null} errorCredenciales={null} cargando={false} alNotificar={sinAccion} />,
    );
    expect(html).toContain("Análisis parcial");
    expect(html).toContain("Una entrada no se pudo leer.");
  });
});

describe("U-4 localización ruta:línea:columna absoluta", () => {
  const desplazadas = [declaracion("0.1", "opencode.json", 2), declaracion("0.2", "opencode.json", 4)];

  test("Agentes: con ruta completa la tabla muestra ruta absoluta y cada desplazada con su ubicación", () => {
    const corta = fila({ item: item("temperature", 0.3, desplazadas), proyecto: PROYECTO, rutaCompleta: false, alAbrir: sinAccion });
    expect(corta).toContain("./opencode.jsonc:9:5");
    expect(corta).toContain("./opencode.json:2:5");
    expect(corta).toContain("./opencode.json:4:5");
    const completa = fila({ item: item("temperature", 0.3, desplazadas), proyecto: PROYECTO, rutaCompleta: true, alAbrir: sinAccion });
    expect(completa).toContain(`${PROYECTO}/opencode.jsonc:9:5`);
    expect(completa).toContain(`${PROYECTO}/opencode.json:2:5`);
    expect(completa).toContain(`${PROYECTO}/opencode.json:4:5`);
  });

  test("Drawer: cada declaración muestra su ruta absoluta con línea y columna", () => {
    const html = renderToStaticMarkup(
      <DrawerProcedencia item={item("temperature", 0.3, desplazadas)} proyecto={PROYECTO} agente="build" motivoReglas={{}} alCerrar={sinAccion} />,
    );
    expect(html).toContain(`${PROYECTO}/opencode.jsonc:9:5`);
    expect(html).toContain(`${PROYECTO}/opencode.json:2:5`);
    expect(html).toContain(`${PROYECTO}/opencode.json:4:5`);
  });
});

describe("U-5 aviso de lectura en vivo dentro de /analisis/:id", () => {
  test("Hallazgos (y sus credenciales) aclaran que no son la foto del análisis", () => {
    const html = renderToStaticMarkup(
      <VistaHallazgos analisisId={7} proyecto={PROYECTO} hallazgos={null} credenciales={null} error={null} errorCredenciales={null} cargando={false} alNotificar={sinAccion} />,
    );
    expect(html).toContain("estado actual del disco");
    expect(html).toContain("análisis #7");
  });

  test("Entradas aclara que no es la foto del análisis", () => {
    const html = renderToStaticMarkup(
      <VistaEntradas analisisId={7} proyecto={PROYECTO} entradas={null} error={null} cargando={false} alNotificar={sinAccion} />,
    );
    expect(html).toContain("estado actual del disco");
    expect(html).toContain("análisis #7");
  });
});
