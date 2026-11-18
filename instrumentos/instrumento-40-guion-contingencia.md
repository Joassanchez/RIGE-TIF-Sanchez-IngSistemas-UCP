# Instrumento 40 · Guion de la demostración en vivo y protocolo de contingencia

*Momento de aplicación: preparación de la defensa. Uso: jornada del viernes 20/11/2026, turno de las 20:35. Destino: Portafolio AE4, punto (g); el protocolo de contingencia se declara en el cuadro de texto de la entrega.*

Proyecto: RIGE. Los comandos se ejecutan desde `src/`, como indica el manual de despliegue (§5, §6 y §8), y se ensayaron el 17/11/2026 en Windows 11 con Bun 1.3.14.

## 40.1 · Datos de la demostración

| Campo | Contenido |
|---|---|
| Proyecto y equipo | RIGE · proyecto individual de Joaquín Sebastián Sánchez |
| Etiqueta que se demuestra | `v1.0.0+docs.1` (commit `4b014df`), con el mismo código ejecutable que `v1.0.0` (`606fb04`), la versión medida |
| Escenario de datos | `v2-ruta-exposicion`, incluido en la etiqueta: reproduce los problemas N-23 y N-14 del banco. El agente `g` deniega la lectura de `config/credenciales.json` y de `privado/` con la ruta absoluta; el agente `h`, con la forma relativa. Sin datos reales: los archivos son ficticios. `demostracion.ts` lo copia a un temporal, sin tocar el repositorio |
| Quién opera y quién narra | El autor opera y narra |
| Duración prevista | 8 minutos de demostración en vivo (dentro del turno de 15 minutos del viernes 20/11/2026) |
| Red | Innecesaria: RIGE funciona sin red y sin cuota de ningún servicio (RNF-05). La demostración omite agentes en vivo, que sí dependen de la red |

## 40.2 · Guion

En la tabla, `demo` abrevia `bun herramientas/demostracion.ts v2-ruta-exposicion --`.

| # | Tiempo | Acción en pantalla | Qué se muestra | Requisito o caso que acredita |
|---|---|---|---|---|
| 1 | 0:00 a 0:45 | Abrir `opencode.jsonc` del escenario | El pedido: denegar la lectura de `config/credenciales.json`. El agente `g` lo escribió con la ruta absoluta y `h` con la relativa; los dos «parecen» correctos | Problema del Cap. I (éxito declarado falso); N-23 |
| 2 | 0:45 a 2:00 | `demo permiso --agente g --herramienta read --objetivo config/credenciales.json --texto` | **PERMITIDO**: decide la regla nativa `read *`. La regla con ruta absoluta no coincide y el archivo queda expuesto, sin aviso de OpenCode | RF-02, CA-9 (escenario de exposición); RD-08 |
| 3 | 2:00 a 2:45 | La misma consulta con `--agente h` | **DENEGADO**: decide `read config/credenciales.json` en `./opencode.jsonc:16:11`, vía proyecto, y desplaza la nativa | RF-02 (decisión con regla determinante y procedencia) |
| 4 | 2:45 a 4:15 | `demo hallazgos --explicar --texto` | «Ruta absoluta con forma relativa equivalente» en las líneas 6, 7 y 8, con la causa y la forma relativa que produce la decisión pedida; además, una regla tapada por otra posterior (línea 18) | RF-07, CA-5; RE-02 |
| 5 | 4:15 a 4:45 | `demo hallazgos --estricto --texto` y `echo $LASTEXITCODE` | Código de salida **3** ante hallazgos: así lo usa un agente o un guion antes de dar el cambio por hecho | RF-03, CA-5 (R-22) |
| 6 | 4:45 a 7:00 | `bun herramientas/demostracion.ts --desde "<RAIZ>" -- servir`; en el navegador, **Analizar**, agente `g`, **Permisos** y **Hallazgos** | La misma decisión y los mismos hallazgos en la interfaz web; **Ver JSON** idéntico al de la CLI; pie «Local · solo lectura · sin red» | RF-03, RF-17, L-10; RNF-05 |
| 7 | 7:00 a 8:00 | Volver a la diapositiva o al texto del resultado | Medición del 14/11/2026: cinco de cinco problemas resueltos con RIGE. Frente a la instrucción de probar: en 8 de 8 ejecuciones con la regla sin efecto, la prueba leyó o editó lo protegido; RIGE responde sin ejecutar la acción | Criterio de éxito (I.3.4) y Conclusiones |

## 40.3 · Lista previa (treinta minutos antes)

| Control | Hecho |
|---|---|
| El equipo tiene carga, cargador y adaptador para el proyector del aula. [AUTOR: confirmar el tipo de conector del aula] | |
| La versión instalada es la etiqueta entregada: en la raíz del repositorio, `git describe --tags` devuelve `v1.0.0+docs.1` | |
| Bun 1.3.14 responde (`bun --version`) y `bun install --frozen-lockfile` ya está hecho | |
| Copia preparada para la web: `bun herramientas/demostracion.ts v2-ruta-exposicion --preparar`, con `raiz` anotada | |
| Ensayo completo con el wifi desactivado | |
| El registro audiovisual (40.5) está descargado en el equipo y en un pendrive, no solo en la nube | |
| La terminal tiene letra grande y los comandos del guion están en un archivo de texto para copiar y pegar | |

## 40.4 · Protocolo de contingencia

| Falla | Señal | Respuesta | Tiempo máximo para decidir |
|---|---|---|---|
| Sin red en el aula | Sin conexión | Ninguna: RIGE funciona sin red y la demostración se hace igual | — |
| Servicio en la nube caído | — | No aplica: RIGE no depende de servicios remotos | — |
| Puerto web ocupado | `servir` informa error al abrir el puerto | Repetir con `--puerto 4848` antes de `--` | 1 min |
| Copia temporal perdida o dañada | `--desde` informa que la raíz no existe | Repetir `--preparar` y usar la nueva `raiz` | 1 min |
| Falla del equipo | No enciende o no proyecta | Usar el equipo alternativo con RIGE instalado según el manual [AUTOR: cuál equipo] | 2 min |
| Ninguna alternativa funciona | — | Reproducir el registro audiovisual de 40.5; la cátedra puede requerir la demostración en vivo al final de la jornada | — |

Texto para el cuadro de la entrega: «Protocolo de contingencia: RIGE funciona sin red ni servicios remotos, de modo que una falla de conectividad no afecta la demostración. Ante un puerto ocupado se usa otro puerto; ante una copia dañada, se vuelve a preparar; ante una falla del equipo, se usa un equipo alternativo instalado según el manual; si nada funciona, se reproduce el registro audiovisual descargado en el equipo y en un pendrive.»

## 40.5 · Declaración del registro audiovisual

| Campo | Contenido |
|---|---|
| Fecha de grabación | [AUTOR: fecha] |
| Etiqueta y commit grabados | `v1.0.0+docs.1` · `4b014df` |
| Duración y enlace | [AUTOR: duración y enlace; copia local en el equipo y en un pendrive] |
