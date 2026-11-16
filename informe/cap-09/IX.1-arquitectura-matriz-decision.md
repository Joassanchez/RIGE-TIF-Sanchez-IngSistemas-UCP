## IX.1 · Arquitectura adoptada y matriz de decisión ponderada

### IX.1.1 · Arquitectura adoptada

RIGE v1.0.0 adopta puertos y adaptadores en tres paquetes aislados: `nucleo`, `opencode` y `rige`. El núcleo carece de entrada y salida y de dependencias declaradas. Un único punto de ensamblado conecta las implementaciones con sus puertos. La Figura 7 muestra esta estructura.

![](../figuras/cap-09/figura-arquitectura-v3.png)

*Figura 7. Arquitectura de RIGE: puertos y adaptadores en tres paquetes aislados. Las flechas discontinuas son dependencias de compilación permitidas. Fuente: elaboración propia.*

Los conceptos sobre los que opera el núcleo corresponden al modelo del dominio (III.2, Figura 4). Cada parte cumple las siguientes funciones:

- Núcleo: ejecuta la resolución genérica, con fusión, representación de sustituciones, proyección por Agente y rastro de valor. Obtiene la decisión de permiso, su regla determinante y su rastro; detecta hallazgos como datos puros. Define el contrato del adaptador y el puerto de lectura del entorno, conforme a RNF-03.

- Adaptador de OpenCode: declara la secuencia de aplicaciones y sus estrategias, ubica y lee Entradas a través del puerto y detecta la versión instalada sin ejecutarla. Aporta la política de permisos de OpenCode 1.18.25. El evaluador, los objetos nativos y las descripciones se extraen con aviso MIT y SHA-256 en `vendor/`; los metadatos se transcriben en `valores-implicitos.ts`.

- Aplicación: coordina análisis, consultas de valores, permisos, reglas, agentes, entradas y hallazgos. Gestiona preparación y estado del almacén, guardado y recuperación de Resoluciones, comparación y proyectos recientes. Las interfaces comparten estos casos de uso para sostener la paridad exigida por los objetivos (I.2.4).

- Adaptador del almacén (SQLite): implementa la persistencia propia.

- Adaptadores de sistema: implementan lectura del entorno, configuración propia y reloj.

- Interfaces y presentación: la CLI y la web transforman las respuestas de aplicación para sus canales. La web genera HTML en el servidor; sus controles y despliegue constan en IX.3.

La CLI entrega texto con tablas en consola y JSON con esquema 2 por tubería o con `--json`; `--texto` fuerza texto. Las consultas de proyecto son `valores`, `permiso`, `reglas`, `agentes`, `entradas` y `hallazgos`. Se completan con `comparar`, `recientes`, `estado`, `esquema` y `servir`, además de ayuda y versión. Los códigos de salida son 0 (respuesta válida), 1 (error de uso), 2 (argumentos inválidos), 3 (hallazgos con `--estricto`) y 70 (falla interna).

El puerto del entorno ofrece operaciones de lectura sobre las Entradas. La representación de una Sustitución expone tipo, origen, condición de definido y posición, sin propiedad de contenido. Las dependencias prohibidas entre paquetes fallan en compilación; las guardas comprueban las dependencias restantes y la ausencia de clientes de red. Las pruebas de restricciones se complementan con el adaptador ficticio que comprueba la frontera de RNF-03. La frontera corresponde a I.6.4. El alcance funcional se delimita en I.6.5 y se precisa en III.3 y III.4. La decisión de solo lectura y sin red se fundamenta en el Anexo III, A.III.3.

### IX.1.2 · Matriz de decisión ponderada

Las matrices formalizan posteriormente las elecciones del entorno de ejecución y de arquitectura. La escala favorable va de 1 a 5; gana el índice mayor y un 1 en fidelidad veta la alternativa. El índice suma los productos de pesos y puntajes y divide por 100. Los criterios de la Tabla 39 se corresponden con las características de calidad de la edición 2023 (International Organization for Standardization e International Electrotechnical Commission, 2023).

| **Criterio** | **Peso (%)** | **Qué se evalúa** | **Origen** | **Característica (ISO/IEC 25010:2023)** |
|---|---|---|---|---|
| C1 Fidelidad a OpenCode 1.18.25 | 30 | Coincidencia con la herramienta sin reimplementar su semántica | OE-1; riesgo principal (I.3.5) | Adecuación funcional (corrección funcional) |
| C2 Aislamiento del núcleo | 20 | Independencia del núcleo respecto del adaptador y de la infraestructura, con detección automática de la violación por compilación o pruebas | RNF-03 | Mantenibilidad (modularidad y modificabilidad) |
| C3 Ejecutabilidad en una máquina ajena | 20 | Prerrequisitos para instalar, construir y ejecutar | Guía de comprobación | Flexibilidad (instalabilidad) |
| C4 Solo lectura y sin red por construcción | 15 | Garantía por la forma del código y pruebas | RNF-01, RNF-04, RNF-05 | Seguridad (confidencialidad e integridad) |
| C5 Costo en horas | 10 | Esfuerzo relativo de construcción y mantenimiento | Comparación ordinal | Sin característica propia |
| C6 Madurez del ecosistema | 5 | Riesgo de fallas o comportamiento mal documentado | Conocimiento general | Fiabilidad (ausencia de defectos) |

*Tabla 39. Criterios y pesos de las matrices de decisión, registrados antes de puntuar según el registro de decisión. Fuente: elaboración propia.*

| **Criterio (peso)** | **Bun 1.3.14** | **Node.js 24.21.0** |
|---|---|---|
| C1 Fidelidad a OpenCode 1.18.25 (30) | 5 | 4 |
| C2 Aislamiento del núcleo (20) | 5 | 5 |
| C3 Ejecutabilidad en una máquina ajena (20) | 5 | 5 |
| C4 Solo lectura y sin red por construcción (15) | 4 | 4 |
| C5 Costo en horas (10) | 5 | 5 |
| C6 Madurez del ecosistema (5) | 2 | 4 |
| Índice | 4,70 | 4,50 |

*Tabla 40. Matriz de decisión del entorno de ejecución. Fuente: elaboración propia; detalle de cada puntaje en el Anexo III, A.III.3.*

| **Criterio (peso)** | **Capas sin capa de aplicación, un paquete** | **Puertos y adaptadores, un paquete** | **Puertos y adaptadores, dos paquetes** | **Puertos y adaptadores, tres paquetes** |
|---|---|---|---|---|
| C1 Fidelidad a OpenCode 1.18.25 (30) | 5 | 5 | 5 | 5 |
| C2 Aislamiento del núcleo (20) | 3 | 3 | 5 | 5 |
| C3 Ejecutabilidad en una máquina ajena (20) | 5 | 5 | 5 | 5 |
| C4 Solo lectura y sin red por construcción (15) | 4 | 4 | 4 | 4 |
| C5 Costo en horas (10) | 3 | 5 | 4 | 4 |
| C6 Madurez del ecosistema (5) | 5 | 5 | 3 | 3 |
| Índice | 4,25 | 4,45 | 4,65 | 4,65 |

*Tabla 41. Matriz de decisión del estilo de arquitectura y del empaquetado. Fuente: elaboración propia; detalle de cada puntaje en el Anexo III, A.III.3.*

Bun supera a Node.js por 0,20: se prefiere compartir el motor de la herramienta frente a la mayor madurez del ecosistema alternativo. La divergencia del evaluador en Node.js constituye un riesgo sin caso demostrado; con un punto adicional en fidelidad o con el peso de madurez en 14, Node.js gana. Es una preferencia de diseño con margen estrecho (Anexo III, A.III.3).

Puertos y adaptadores supera o iguala a las capas evaluadas en todos los criterios. Tres paquetes superan a uno por 0,20 y empatan con dos, que agrupan el núcleo por separado y el resto junto. El desempate usa un criterio externo a la ponderación: aislar el adaptador para que compile solo contra el contrato del núcleo. El aislamiento vale 5 cuando la dependencia prohibida no compila; solo lectura vale 4 porque también depende de pruebas. Con el peso de aislamiento en 11 o el de madurez en 14 gana un paquete. La fuente de los puntajes, el orden de registro, las correcciones y la sensibilidad constan en la deliberación (Anexo III, A.III.3).

Las capas con servicios compartidos quedan fuera de la evaluación; igualan el costo y se distinguen por la dependencia hacia la infraestructura. Bun 1.4.2 se descarta sin ponderar porque cambia el motor respecto del oráculo. Estas alternativas delimitan el alcance de las matrices.

### IX.1.3 · Decisiones sin matriz

La Tabla 42 sintetiza las decisiones de diseño interno y sus alternativas. La selección de SQLite, la incorporación del evaluador, GitHub Actions y la web local se fundamentan en X.4.

| **Decisión** | **Adoptada** | **Descartada** | **Criterio de descarte** |
|---|---|---|---|
| Política de OpenCode | En el adaptador | En el núcleo | El orden de reglas y la herencia de denegaciones son semántica de la herramienta; incorporarlos al núcleo contradice RNF-03. |
| Manejo de errores | Por categorías | Excepciones con un manejador global | El manejador global confunde hallazgos con fallas y arriesga convertir una excepción en un valor plausible del dominio. |

*Tabla 42. Decisiones de diseño sin matriz ponderada, con la alternativa descartada y su criterio. Fuente: elaboración propia sobre los registros de decisión.*

Los defectos de configuración se representan como hallazgos y los errores de uso, como valores tipados. Las fallas de infraestructura y los defectos internos producen excepciones capturadas en el borde de cada interfaz. Los errores del entorno corregibles mediante una variable y detectables antes de operar se clasifican como errores de uso (Anexo III, A.III.3).

Las explicaciones de permisos y hallazgos se obtienen de plantillas deterministas del adaptador sobre datos y rastros. La incorporación de otra herramienta se concentra en un adaptador escrito contra el contrato del núcleo. Esta separación concentra también la readaptación a otras versiones de OpenCode; las medidas de evolución corresponden al Capítulo XI.
