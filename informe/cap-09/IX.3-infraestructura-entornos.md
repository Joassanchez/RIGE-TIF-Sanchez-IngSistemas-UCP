## IX.3 · Infraestructura y entornos de trabajo

RIGE se ejecuta con Bun en el equipo del desarrollador y usa un almacén propio. La frontera de operación corresponde a I.6.4. La instalación ejecuta `bun install --frozen-lockfile` y `bun link` registra el comando `rige` para usarlo desde otras carpetas (VIII.2). La configuración sigue la prelación entorno → `rige.env` → valor por defecto; la elección de `rige.env` se fundamenta en el Anexo III, Tabla A.III.44. `rige.env` se ubica en la raíz de la instalación (`src/rige.env`), con independencia del proyecto analizado. El archivo es opcional y admite solo `RIGE_PUERTO` y `RIGE_ALMACEN`.

El puerto predeterminado es 4747. Por defecto, el almacén ocupa el subdirectorio `rige/` bajo `LOCALAPPDATA` en Windows y bajo `XDG_DATA_HOME` o `HOME/.local/share` en Ubuntu. Los recursos físicos y sus alternativas constan en X.2; los tecnológicos, en X.4.

La Tabla 45 distingue los entornos y su reproducción.

| **Entorno** | **Propósito** | **Plataforma** | **Cómo se reproduce** |
|---|---|---|---|
| Desarrollo | Construcción y pruebas | Windows 11, equipo de X.2 | Bun 1.3.14 y `bun install --frozen-lockfile` |
| Integración continua | Verificación automatizada y referencia nativa | `ubuntu-26.04` y `windows-latest` | Canal versionado, trabajos `verificar` y `referencia-nativa` |
| Contenedor del oráculo | Oráculo y línea de base | Ubuntu 26.04, Docker Desktop sobre WSL 2 | Dockerfile versionado, base fijada por resumen y OpenCode 1.18.25 verificado por SHA-256; sin Bun |
| Contenedor de RNF-07 | Medición de consultas | Ubuntu 26.04.1 LTS, Docker Desktop sobre WSL 2 | Imagen distinta con Bun 1.3.14; límite de reproducción descrito debajo |
| Comprobación | Ejecución por un tercero | Instalación nativa | Manual con requisitos y comandos; para Ubuntu se asume un equipo propio del tercero |
| Uso | Consultas humanas y de agentes externos | Ubuntu 26.04 o Windows 11 | Procedimiento de comprobación |

*Tabla 45. Entornos de trabajo de RIGE, con su propósito y su forma de reproducirlos. Fuente: elaboración propia (registro de la evidencia, Anexo I, A.I.10).*

El informe de RNF-07 identifica la imagen como `sha256:0088bbb1962b…`, sobre la base fijada en su criterio de aceptación. La referencia está abreviada y falta una receta versionada para reconstruirla, deuda de reproducibilidad pendiente frente al contenedor del oráculo (registro de la evidencia, Anexo I, A.I.10).

En la CI, `verificar` instala Bun y las dependencias bloqueadas y ejecuta tipos, construcción y pruebas; `referencia-nativa` instala OpenCode 1.18.25 publicado, ejecuta los escenarios y contrasta sus salidas con las referencias (VI.4; XIII.2). Ambos trabajos corren en Ubuntu y Windows; las corridas constan en el Anexo III, A.III.9.

Desde Redes de Datos, el servidor vincula la escucha a la interfaz *loopback* `127.0.0.1` frente a `0.0.0.0` para excluir las interfaces físicas de red. Para mitigar *DNS rebinding* y CSRF hacia localhost, admite solo GET tras validar `Host` con el puerto configurado, rechazar `Sec-Fetch-Site` `cross-site` o `same-site` y emitir CSP local sin CORS (RNF-09). La verificación de `RNF-05` comprueba la ausencia de sockets salientes. Desde Sistemas Operativos Distribuidos, se descarta una arquitectura distribuida para evitar estado compartido, latencia de red y exposición de archivos o variables del host. RIGE opera como proceso local único sin *daemon* ni subprocesos del binario en consulta, y mantiene consistencia frente a escrituras externas mediante huella SHA-256 y modo WAL. Para reproducir el oráculo, los *namespaces* de contenedor con imagen fijada por SHA-256 sustituyen la sobrecarga de una máquina virtual (X.2).

Las pruebas de aceptación usan subprocesos, entornos construidos desde cero y escenarios temporales. Se adopta comprobación nativa para evitar exigir contenedores al tercero (Anexo III, D-27). Windows Server en la CI mantiene separada la comprobación manual en Windows 11 sin privilegios administrativos, acreditada por un tercero el 17/11/2026 (VI.2; VI.5). El estado del canal se acredita en XIII.2 y en la evidencia de integración continua del Anexo III, A.III.9.
