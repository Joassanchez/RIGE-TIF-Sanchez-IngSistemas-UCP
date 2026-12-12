## IX.3 · Infraestructura y entornos de trabajo

### IX.3.1 · Ejecución local y entornos

RIGE se ejecuta con Bun en el equipo del desarrollador y mantiene un almacén propio (I.6.4). La instalación ejecuta `bun install --frozen-lockfile` y `bun link` registra el comando `rige` para usarlo desde otras carpetas (VIII.2). La configuración sigue la prelación entorno → `rige.env` → valor por defecto. El archivo `rige.env` es opcional, reside en la raíz de la instalación técnica con independencia del Proyecto analizado y admite solo `RIGE_PUERTO` y `RIGE_ALMACEN`.

El puerto predeterminado es 4747. Por defecto, el almacén ocupa el subdirectorio `rige/` bajo `LOCALAPPDATA` en Windows y bajo `XDG_DATA_HOME` o `HOME/.local/share` en Ubuntu. La Tabla 45 distingue los entornos y su reproducción; los recursos físicos constan en X.2 y los tecnológicos en X.4.

| **Entorno** | **Propósito** | **Plataforma** | **Cómo se reproduce** |
|---|---|---|---|
| Desarrollo | Construcción y pruebas | Windows 11, equipo de X.2 | Bun 1.3.14 y `bun install --frozen-lockfile` |
| Integración continua | Verificación automatizada y referencia nativa | `ubuntu-26.04` y `windows-latest` | Canal versionado, trabajos `verificar` y `referencia-nativa` |
| Contenedor del oráculo | Oráculo y línea de base | Ubuntu 26.04, Docker Desktop sobre WSL 2 | Dockerfile versionado, base fijada por resumen y OpenCode 1.18.25 verificado por SHA-256; sin Bun |
| Contenedor de medición de latencia (RNF-07) | Medición de consultas | Ubuntu 26.04.1 LTS, Docker Desktop sobre WSL 2 | Imagen distinta con Bun 1.3.14; límite de reproducción descrito debajo |
| Comprobación | Ejecución por un tercero | Instalación nativa | Manual con requisitos y comandos; para Ubuntu se asume un equipo propio del tercero |
| Uso | Consultas humanas y de agentes externos | Ubuntu 26.04 o Windows 11 | Procedimiento de comprobación |

*Tabla 45. Entornos de trabajo de RIGE, con su propósito y su forma de reproducirlos. Fuente: elaboración propia (registro de la evidencia, Anexo I, A.I.10).*

El informe de medición de latencia (RNF-07) identifica la imagen como `sha256:0088bbb1962b…`, sobre la base fijada en su criterio de aceptación. La referencia está abreviada y falta una receta versionada para reconstruirla, deuda de reproducibilidad pendiente frente al contenedor del oráculo (registro de la evidencia, Anexo I, A.I.10). Se adopta comprobación nativa para evitar exigir contenedores al tercero (Anexo III, D-27).

### IX.3.2 · Integración continua y comprobación

En la integración continua, el trabajo `verificar` instala Bun 1.3.14 con archivo de bloqueo, compila la interfaz web y valida las cinco configuraciones de tipos mediante la verificación unificada. En Ubuntu instala `strace` y en ambas plataformas corre las suites rápidas y la prueba lenta. El trabajo `referencia-nativa` instala OpenCode 1.18.25 y Bun 1.3.14, regenera referencias, ejecuta la comparación diferencial y comprueba una consulta sin advertencias (VI.4). Las pruebas de aceptación usan subprocesos, entornos desde cero y escenarios temporales, mientras las pruebas de extremo a extremo sobre navegador real sin cabeza completan el control local antes de integrar cambios.

La ejecución en Windows Server dentro de la integración continua es independiente de la comprobación manual en Windows 11 sin privilegios administrativos, acreditada por un tercero el 17/11/2026 sobre la versión medida 1.0.0 (VI.2; VI.5). El estado del canal para la línea medida 1.0.0 y su actualización posterior a la versión 2.0.0 constan en XIII.2 y en el Anexo III (A.III.9).

### IX.3.3 · Red local y aislamiento de procesos

Desde Redes de Datos, el servidor opera en la interfaz *loopback* `127.0.0.1` según la decisión de acceso local (IX.1.3). Para mitigar *DNS rebinding* y falsificación entre sitios (CSRF) hacia `localhost`, exige `Host` coincidente con el puerto configurado y rechaza `Sec-Fetch-Site` ajeno al mismo origen cuando el cliente envía esa cabecera. Las rutas de consulta usan `GET` y la única mutación admitida opera mediante `POST` acotado a `/api/v1/resoluciones`, con validación de `Origin` (cuando está presente) y `Content-Type: application/json`. El límite de 64 KiB corta la lectura cuando `Content-Length` numérico supera el tope, o tras leer el cuerpo si falta esa cabecera. Cualquier otro método HTTP o `POST` en otra ruta recibe `405`, y las rutas de API inexistentes devuelven `404` (RNF-09; Anexo III).

Todas las respuestas suprimen cabeceras de acceso cruzado (CORS) y emiten cabeceras de aislamiento al mismo origen (`nosniff`, `Referrer-Policy: no-referrer`, aislamiento de recursos y ventanas). La política CSP fija `'self'` para código, estilos y conexiones, admite `data:` solo en imágenes y bloquea marcos y base. Los recursos inmutables incorporan `ETag` para responder `304`. Un canal pasivo de eventos enviados por el servidor (SSE) notifica cambios de archivos en disco (solo nombre base e instante) con latidos periódicos, sin recibir comandos del navegador ni limitar conexiones concurrentes por uso individual. Estas defensas protegen frente a sitios externos en el navegador y prescinden de autenticar procesos locales del mismo usuario (I.6.4). En paralelo, el control dinámico `strace` de RNF-05 en Linux verifica cero destinos IPv4 o IPv6 externos sobre la CLI y complementa el control estático de IX.1.1.

Desde Sistemas Operativos Distribuidos, RIGE opera como proceso local único sin servicio en segundo plano ni subprocesos del binario de OpenCode en consulta (IX.1.2). Detecta cambios externos en la configuración mediante huella SHA-256 y resuelve la concurrencia interna del almacén con SQLite en modo WAL (IX.2.2). Para reproducir el oráculo, los *namespaces* de contenedor con imagen fijada por SHA-256 sustituyen la sobrecarga de una máquina virtual (X.2).
