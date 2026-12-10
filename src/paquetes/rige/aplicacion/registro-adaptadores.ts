import type { Adaptador, ContextoConsulta, Identidad } from "@rige/nucleo/contrato/adaptador";

export interface DescriptorPresentacionAdaptador {
  readonly advertidas: readonly string[];
  readonly limitesGenerales: readonly string[];
  readonly agentePorDefecto?: string;
  readonly etiquetaHerramienta?: string;
}

export interface EntradaAdaptadorRegistrado<C extends ContextoConsulta = ContextoConsulta> {
  readonly adaptador: Adaptador<C>;
  readonly presentacion: DescriptorPresentacionAdaptador;
}

export function claveIdentidad(identidad: Identidad): string {
  return `${identidad.herramienta}@${identidad.version}`;
}

export class RegistroAdaptadores {
  private readonly porClave = new Map<string, EntradaAdaptadorRegistrado<ContextoConsulta>>();
  private principalClave?: string;

  registrar<C extends ContextoConsulta>(
    adaptador: Adaptador<C>,
    presentacion: DescriptorPresentacionAdaptador,
    principal = false,
  ): this {
    const clave = claveIdentidad(adaptador.identidad);
    this.porClave.set(clave, {
      adaptador: adaptador as Adaptador<ContextoConsulta>,
      presentacion,
    });
    if (principal || this.principalClave === undefined) {
      this.principalClave = clave;
    }
    return this;
  }

  obtener(identidad: Identidad): EntradaAdaptadorRegistrado<ContextoConsulta> | undefined {
    return this.porClave.get(claveIdentidad(identidad));
  }

  principal(): EntradaAdaptadorRegistrado<ContextoConsulta> {
    const entrada = this.principalClave ? this.porClave.get(this.principalClave) : undefined;
    if (!entrada) throw new Error("No hay ningún adaptador registrado.");
    return entrada;
  }

  listar(): readonly EntradaAdaptadorRegistrado<ContextoConsulta>[] {
    return [...this.porClave.values()];
  }
}
