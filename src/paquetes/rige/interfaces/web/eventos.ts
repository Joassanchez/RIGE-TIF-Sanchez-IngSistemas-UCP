import type {
  CambioObservado,
  ObservarProyecto,
  SuscripcionProyecto,
} from "../../aplicacion/casos-uso/observar-proyecto";
import { errorSolicitudInvalida } from "../../aplicacion/errores";
import { versionEsquemaSalida } from "../../aplicacion/respuestas/contrato-generado";
import { respuestaErrorApi } from "./intermedios/errores";
import { cabecerasSeguras } from "./respuesta";

export type ObservarProyectoWeb = ObservarProyecto;

export interface GestorEventos {
  responderEventosSse(
    solicitud: Request,
    proyecto: string,
    observar: ObservarProyectoWeb,
  ): Response;
  cerrarTodos(): void;
}

const codificador = new TextEncoder();

function mensajeSse(evento: string, datos: unknown): Uint8Array {
  return codificador.encode(`event: ${evento}\ndata: ${JSON.stringify(datos)}\n\n`);
}

export function crearGestorEventos(intervaloPingMs = 20_000): GestorEventos {
  const cierresActivos = new Set<() => void>();

  return {
    responderEventosSse(solicitud, proyecto, observar) {
      if (!proyecto.trim()) {
        return respuestaErrorApi(errorSolicitudInvalida("indique un proyecto para observar"));
      }

      let suscripcion: SuscripcionProyecto | undefined;
      let enviarCambio: ((cambio: CambioObservado) => void) | undefined;

      const observacion = observar(proyecto, (cambio) => {
        enviarCambio?.(cambio);
      });
      if (!observacion.exito) {
        return respuestaErrorApi(observacion.error);
      }
      suscripcion = observacion.valor;

      let limpiado = false;
      let timerPing: ReturnType<typeof setInterval> | undefined;
      let controladorStream: ReadableStreamDefaultController<Uint8Array> | undefined;

      const limpiar = () => {
        if (limpiado) return;
        limpiado = true;
        enviarCambio = undefined;
        cierresActivos.delete(limpiar);
        solicitud.signal.removeEventListener("abort", limpiar);
        if (timerPing !== undefined) {
          clearInterval(timerPing);
          timerPing = undefined;
        }
        try {
          suscripcion?.cerrar();
        } catch {
          // Cierre idempotente del observador.
        }
        try {
          controladorStream?.close();
        } catch {
          // El stream ya puede estar cerrado o cancelado por el cliente.
        }
      };

      const stream = new ReadableStream<Uint8Array>({
        start(controller) {
          controladorStream = controller;
          if (solicitud.signal.aborted) {
            limpiar();
            return;
          }
          cierresActivos.add(limpiar);
          solicitud.signal.addEventListener("abort", limpiar, { once: true });

          const emitir = (bytes: Uint8Array) => {
            if (limpiado) return;
            try {
              controller.enqueue(bytes);
            } catch {
              limpiar();
            }
          };

          enviarCambio = (cambio) => {
            emitir(
              mensajeSse("cambio", {
                esquema: versionEsquemaSalida,
                proyecto,
                archivo: cambio.archivo,
                instante: cambio.instante,
              }),
            );
          };

          emitir(mensajeSse("conectado", { esquema: versionEsquemaSalida, proyecto }));

          if (intervaloPingMs > 0) {
            timerPing = setInterval(() => {
              emitir(codificador.encode(": ping\n\n"));
            }, intervaloPingMs);
          }
        },
        cancel() {
          limpiar();
        },
      });

      return new Response(stream, {
        status: 200,
        headers: cabecerasSeguras("text/event-stream; charset=utf-8", "no-store", {
          Connection: "keep-alive",
          "X-Accel-Buffering": "no",
        }),
      });
    },

    cerrarTodos() {
      for (const cerrar of [...cierresActivos]) {
        cerrar();
      }
      cierresActivos.clear();
    },
  };
}
