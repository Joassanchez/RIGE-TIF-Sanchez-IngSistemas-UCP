import { watch } from "node:fs";
import { basename, dirname, resolve } from "node:path";
import type {
  CambioDisco,
  PuertoObservador,
  SuscripcionObservador,
} from "../../aplicacion/puertos";

type VigilanteArchivo = ReturnType<typeof watch>;

const CODIGOS_TOLERADOS = new Set(["ENOENT", "ENOTDIR", "EACCES", "EPERM", "EMFILE"]);

function codigoErrno(error: unknown): string | undefined {
  return error instanceof Error && "code" in error && typeof error.code === "string"
    ? error.code
    : undefined;
}

export class ObservadorEntradasSistema implements PuertoObservador {
  private readonly reloj: { ahora(): string };
  private readonly debounceMs: number;
  private readonly insensible: boolean;

  constructor(opciones: {
    readonly reloj: { ahora(): string };
    readonly debounceMs?: number;
    readonly plataforma?: string;
  }) {
    this.reloj = opciones.reloj;
    this.debounceMs = opciones.debounceMs ?? 300;
    this.insensible = (opciones.plataforma ?? "linux") === "win32";
  }

  private claveNombre(nombre: string): string {
    return this.insensible ? nombre.toLowerCase() : nombre;
  }

  observar(
    rutas: readonly string[],
    alCambiar: (cambio: CambioDisco) => void,
  ): SuscripcionObservador {
    const porDirectorio = new Map<string, { readonly dir: string; readonly objetivos: Map<string, string> }>();
    for (const rutaCruda of rutas) {
      if (!rutaCruda.trim()) continue;
      const rutaAbs = resolve(rutaCruda);
      const dir = dirname(rutaAbs);
      const archivo = basename(rutaAbs);
      if (!archivo) continue;
      const claveDir = this.claveNombre(dir);
      let entrada = porDirectorio.get(claveDir);
      if (!entrada) {
        entrada = { dir, objetivos: new Map<string, string>() };
        porDirectorio.set(claveDir, entrada);
      }
      entrada.objetivos.set(this.claveNombre(archivo), rutaAbs.replaceAll("\\", "/"));
    }

    const watchers: VigilanteArchivo[] = [];
    const temporizadores = new Map<string, ReturnType<typeof setTimeout>>();
    let cerrado = false;

    const cerrar = () => {
      if (cerrado) return;
      cerrado = true;
      for (const timer of temporizadores.values()) clearTimeout(timer);
      temporizadores.clear();
      for (const watcher of watchers) {
        try {
          watcher.close();
        } catch {
          // Cierre idempotente si el descriptor ya fue liberado.
        }
      }
      watchers.length = 0;
    };

    const emitir = (rutaNormalizada: string) => {
      if (cerrado) return;
      const cambio: CambioDisco = {
        ruta: rutaNormalizada,
        archivo: basename(rutaNormalizada),
        instante: this.reloj.ahora(),
      };
      if (this.debounceMs <= 0) {
        alCambiar(cambio);
        return;
      }
      const previo = temporizadores.get(rutaNormalizada);
      if (previo !== undefined) clearTimeout(previo);
      const timer = setTimeout(() => {
        temporizadores.delete(rutaNormalizada);
        if (!cerrado) alCambiar(cambio);
      }, this.debounceMs);
      temporizadores.set(rutaNormalizada, timer);
    };

    for (const { dir, objetivos } of porDirectorio.values()) {
      try {
        const vigilante = watch(dir, { persistent: false }, (_evento, nombreArchivo) => {
          if (cerrado) return;
          if (nombreArchivo === null || nombreArchivo === undefined) {
            const primera = objetivos.values().next().value;
            if (primera) emitir(primera);
            return;
          }
          const nombre = basename(String(nombreArchivo));
          const rutaCoincidente = objetivos.get(this.claveNombre(nombre));
          if (rutaCoincidente) {
            emitir(rutaCoincidente);
          }
        });
        vigilante.on("error", () => {
          // Errores transitorios al eliminarse o moverse un archivo no derriban el servidor.
        });
        watchers.push(vigilante);
      } catch (error) {
        const code = codigoErrno(error);
        if (code !== undefined && CODIGOS_TOLERADOS.has(code)) continue;
        cerrar();
        throw error;
      }
    }

    return { cerrar };
  }
}
