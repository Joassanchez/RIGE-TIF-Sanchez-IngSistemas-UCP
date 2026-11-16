## IX.3 · Infraestructura y entornos de trabajo

RIGE se ejecuta con Bun en el equipo del desarrollador y usa un almacén propio. La frontera de operación corresponde a I.6.4. `bun link` registra el comando `rige` para usarlo desde otras carpetas. La configuración sigue la prelación entorno → `rige.env` → valor por defecto. El archivo es opcional, se ubica relativo al paquete instalado y admite solo `RIGE_PUERTO` y `RIGE_ALMACEN`.

El puerto predeterminado es 4747. Por defecto, el almacén ocupa el subdirectorio `rige/` bajo `LOCALAPPDATA` en Windows y bajo `XDG_DATA_HOME` o `HOME/.local/share` en Ubuntu. Los recursos físicos y sus alternativas constan en X.2; los tecnológicos, en X.4.

La Tabla 43 distingue los entornos y su reproducción.

| **Entorno** | **Propósito** | **Plataforma** | **Cómo se reproduce** |
|---|---|---|---|
| Desarrollo | Construcción y pruebas | Windows 11, equipo de X.2 | Bun 1.3.14 y `bun install --frozen-lockfile` |
| Integración continua | Verificación automatizada y referencia nativa | `ubuntu-26.04` y `windows-latest` | Canal versionado, trabajos `verificar` y `referencia-nativa` |
| Contenedor del oráculo | Oráculo y línea de base | Ubuntu 26.04, Docker Desktop sobre WSL 2 | Dockerfile versionado, base fijada por resumen y OpenCode 1.18.25 verificado por SHA-256; sin Bun |
| Contenedor de RNF-07 | Medición de consultas | Ubuntu 26.04.1 LTS, Docker Desktop sobre WSL 2 | Imagen distinta con Bun 1.3.14; límite de reproducción descrito debajo |
| Comprobación | Ejecución por un tercero | Instalación nativa | Manual con requisitos y comandos; para Ubuntu se asume un equipo propio del tercero |
| Uso | Consultas humanas y de agentes externos | Ubuntu 26.04 o Windows 11 | Procedimiento de comprobación |

*Tabla 43. Entornos de trabajo de RIGE, con su propósito y su forma de reproducirlos. Fuente: elaboración propia (registro de la evidencia, Anexo I, A.I.11).*

El informe de RNF-07 identifica la imagen como `sha256:0088bbb1962b…`, sobre la base fijada en su criterio de aceptación. La referencia está abreviada y falta una receta versionada para reconstruirla (registro de la evidencia, Anexo I, A.I.11).

`verificar` instala Bun y las dependencias bloqueadas; ejecuta comprobaciones de tipos y construcción, pruebas y la prueba lenta. En Ubuntu instala además `strace`. `referencia-nativa` instala Node.js 22 y OpenCode 1.18.25 mediante npm, Bun y las dependencias bloqueadas; contrasta referencias y comprueba la detección de versión sin advertencias. Ambos trabajos usan las dos plataformas.

Los controles HTTP aplican RNF-09 dentro de la frontera de I.6.4. El servidor escucha en `127.0.0.1`. Admite solo GET, acepta `Host` con `127.0.0.1` o `localhost` y el puerto configurado, y filtra `Sec-Fetch-Site`. Las respuestas eliminan encabezados CORS y aplican CSP con recursos locales, `X-Content-Type-Options: nosniff` y `Referrer-Policy: no-referrer`. CORP y COOP usan `same-origin`. La ruta `/tema` conserva la preferencia mediante una cookie `SameSite=Strict; HttpOnly`.

Las pruebas de aceptación usan subprocesos, entornos construidos desde cero y escenarios temporales. Se adopta comprobación nativa para evitar exigir contenedores al tercero (Anexo III). Windows Server en CI mantiene separada la comprobación manual pendiente en Windows 11 sin privilegios administrativos. El estado del canal se acredita en el Capítulo XIII y en la evidencia de integración continua del Anexo III.
