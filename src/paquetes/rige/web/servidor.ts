import type {
  ConsultarAgentes,
  ConsultarResolucion,
  ResumenResolucionDetalle,
} from "../aplicacion/consultas";
import type { ConsultarCredenciales, ConsultarEntradas, ConsultarHallazgos } from "../aplicacion/diagnostico";
import { errorPuertoOcupado, type ErrorUso } from "../aplicacion/errores";
import type {
  CompararResoluciones,
  ConsultarEstado,
  ConsultarProyectosRecientes,
  ResolverProyecto,
} from "../aplicacion/historial";
import type {
  RespuestaAgentes,
  RespuestaHistorialProyecto,
  RespuestaPermiso,
  RespuestaProyectosRecientes,
  RespuestaReglas,
  Resultado,
} from "../aplicacion/respuestas";
import { maxBytesCuerpo } from "./api";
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
  readonly consultarResumenResolucion: (id: string) => Resultado<ResumenResolucionDetalle, ErrorUso>;
  readonly consultarPermiso: (id: string, solicitud: SolicitudPermisoWeb) => Resultado<RespuestaPermiso, ErrorUso>;
  readonly consultarAgentes: (id: string) => Resultado<RespuestaAgentes, ErrorUso>;
}

export interface PresentacionWeb {
  readonly versionHerramienta: string;
  readonly registrarError?: ((solicitud: Request, error: unknown) => void) | undefined;
  /** Obligatorio: lo crea iniciarServidor; las pruebas lo pasan explícito. */
  readonly gestorEventos: GestorEventos;
}

/** Lo que recibe iniciarServidor: el gestor de eventos lo crea el propio servidor. */
export type PresentacionServidor = Omit<PresentacionWeb, "gestorEventos">;

export function crearManejador(puerto: number, casos: CasosWeb, presentacion: PresentacionWeb): ManejadorHttp {
  const enrutar = crearEnrutador(casos, presentacion);
  return conErrores(conVerificacionDeOrigen(puerto, enrutar), presentacion.registrarError);
}

export interface ServidorIniciado {
  readonly direccion: string;
  detener(): void;
}

export function iniciarServidor(
  puerto: number,
  casos: CasosWeb,
  presentacion: PresentacionServidor,
): Resultado<ServidorIniciado, ErrorUso> {
  const gestorEventos = crearGestorEventos();
  const presentacionActiva: PresentacionWeb = { ...presentacion, gestorEventos };
  try {
    let manejador: ManejadorHttp | undefined;
    const servidor: ReturnType<typeof Bun.serve> = Bun.serve({
      hostname: "127.0.0.1",
      port: puerto,
      idleTimeout: 60,
      // Bun corta el cuerpo al superar el límite, también con Transfer-Encoding: chunked (X-05).
      maxRequestBodySize: maxBytesCuerpo,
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
