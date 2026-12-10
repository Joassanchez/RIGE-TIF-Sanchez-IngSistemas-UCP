import type { ConsultarEstado } from "../../aplicacion/casos-uso/consultar-estado";
import type { ResolverProyecto, DependenciasResolver } from "../../aplicacion/casos-uso/resolver-proyecto";
import type { ConsultarResolucion } from "../../aplicacion/casos-uso/consultar-resolucion";
import type { CompararResoluciones } from "../../aplicacion/casos-uso/comparar-resoluciones";
import type { ConsultarCredenciales } from "../../aplicacion/casos-uso/consultar-credenciales";
import type { ConsultarHallazgos } from "../../aplicacion/casos-uso/consultar-hallazgos";
import type { ConsultarEntradas } from "../../aplicacion/casos-uso/consultar-entradas";
import type {
  RespuestaAgentes,
  RespuestaHistorialProyecto,
  RespuestaPermiso,
  RespuestaProyectosRecientes,
  RespuestaReglas,
} from "../../aplicacion/respuestas/contrato-generado";
import type { Resultado } from "../../aplicacion/respuestas/resultado";
import { errorPuertoOcupado, type ErrorUso } from "../../aplicacion/errores";
import { crearGestorEventos, type GestorEventos, type ObservarProyectoWeb } from "./eventos";
import { conErrores, type ManejadorHttp } from "./intermedios/errores";
import { conVerificacionDeOrigen } from "./intermedios/origen";
import { crearEnrutador } from "./rutas-web";

export type SolicitudPermisoWeb = (
  | { readonly sujeto: string; readonly herramienta?: never }
  | { readonly herramienta: string; readonly sujeto?: never }
) & {
  readonly agente: string;
  readonly objetivo: string;
  readonly lanzadoPor?: string | undefined;
};

export interface SolicitudReglasWeb {
  readonly agente: string;
  readonly lanzadoPor?: string | undefined;
}

export interface CasosWeb {
  readonly compararResoluciones: CompararResoluciones;
  readonly consultarProyectosRecientes: (proyecto?: string) => Resultado<RespuestaProyectosRecientes | RespuestaHistorialProyecto, ErrorUso>;
  readonly consultarReglas: (id: string, solicitud: SolicitudReglasWeb) => Resultado<RespuestaReglas, ErrorUso>;
  readonly consultarEntradas: ConsultarEntradas;
  readonly consultarHallazgos: ConsultarHallazgos;
  readonly consultarCredenciales?: ConsultarCredenciales | undefined;
  readonly observarProyecto?: ObservarProyectoWeb | undefined;
  readonly consultarEstado: ConsultarEstado;
  readonly resolverProyecto: ResolverProyecto;
  readonly consultarResolucion: ConsultarResolucion;
  readonly consultarPermiso: (id: string, solicitud: SolicitudPermisoWeb) => Resultado<RespuestaPermiso, ErrorUso>;
  readonly consultarAgentes: (id: string) => Resultado<RespuestaAgentes, ErrorUso>;
}

export interface PresentacionWeb {
  readonly versionHerramienta: string;
  readonly reloj: DependenciasResolver["reloj"];
  readonly hogar?: string | undefined;
  readonly registrarError?: ((solicitud: Request, error: unknown) => void) | undefined;
  readonly gestorEventos?: GestorEventos | undefined;
}

export function crearManejador(puerto: number, casos: CasosWeb, presentacion: PresentacionWeb): ManejadorHttp {
  const enrutar = crearEnrutador(casos, presentacion);
  return conErrores(conVerificacionDeOrigen(puerto, enrutar), presentacion.registrarError);
}

export interface ServidorIniciado {
  readonly direccion: string;
  detener(): void;
}

export function iniciarServidor(puerto: number, casos: CasosWeb, presentacion: PresentacionWeb): Resultado<ServidorIniciado, ErrorUso> {
  const gestorEventos = presentacion.gestorEventos ?? crearGestorEventos();
  const presentacionActiva: PresentacionWeb = { ...presentacion, gestorEventos };
  try {
    let manejador: ManejadorHttp | undefined;
    const servidor: ReturnType<typeof Bun.serve> = Bun.serve({
      hostname: "127.0.0.1",
      port: puerto,
      idleTimeout: 60,
      fetch: (solicitud) => (manejador ??= crearManejador(servidor.port ?? puerto, casos, presentacionActiva))(solicitud),
    });
    const puertoReal = servidor.port ?? puerto;
    return {
      exito: true,
      valor: {
        direccion: `http://127.0.0.1:${puertoReal}`,
        detener: () => {
          gestorEventos.cerrarTodos();
          servidor.stop(true);
        },
      },
    };
  } catch (falla) {
    if (typeof falla === "object" && falla !== null && "code" in falla && falla.code === "EADDRINUSE") {
      return { exito: false, error: errorPuertoOcupado(puerto) };
    }
    throw falla;
  }
}
