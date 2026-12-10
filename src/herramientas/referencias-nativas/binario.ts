import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { crearEntornoAislado } from "../../pruebas/utilidades/entorno-aislado";

export const hashesBinarioOpenCode: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  "linux-x64": {
    "opencode-linux-x64": "d91e0d33676d0839f7cde87924cd4127ea88c9d6784eea9f009a7d08bdc60eeb",
  },
  "windows-x64": {
    "opencode-windows-x64": "ef06e41a35795066e95acde276a42fbbf85d7a683c2787f6a19ed20bcde9b6ff",
    "opencode-windows-x64-baseline": "954f2869f9cc2131b03cb6aa7ee50c70601c1a56811fb5bcf749b827c970d290",
  },
};

export function entornoAisladoHerramienta(
  hogar: string,
  extra: Readonly<Record<string, string>> = {},
): Record<string, string> {
  const env: Record<string, string> = {
    ...crearEntornoAislado(hogar, process.env),
    XDG_CONFIG_HOME: join(hogar, ".config"),
    RIGE_ALMACEN: join(hogar, "almacen"),
    ProgramData: hogar,
    TEMP: join(hogar, "tmp"),
    TMP: join(hogar, "tmp"),
    TMPDIR: join(hogar, "tmp"),
    ...extra,
  };
  mkdirSync(env.TEMP!, { recursive: true });
  return env;
}
