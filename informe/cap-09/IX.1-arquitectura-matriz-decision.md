## IX.1 · Arquitectura adoptada y matriz de decisión ponderada

### IX.1.1 · Arquitectura adoptada

RIGE consolida en la versión 2.0.0 un monolito modular con núcleo puro, organizado en tres paquetes de espacio de trabajo por frontera de ejecución y un único punto de ensamblado en arranque. El paquete de contratos comparte esquemas y tipos JSON entre cliente y servidor. El paquete principal reúne seis capas internas y ejecuta la lógica, la CLI y el servidor web local en un solo proceso. El paquete de interfaz aloja la aplicación web compilada sin conexión. La Figura 7 muestra esta estructura.

![](../figuras/cap-09/figura-arquitectura-v4.png)

*Figura 7. Arquitectura de RIGE en la versión 2.0.0: tres paquetes por frontera de ejecución y seis capas internas en el paquete principal. Las flechas discontinuas indican dependencias de compilación permitidas. Fuente: elaboración propia.*

Los conceptos sobre los que opera el núcleo coinciden con el modelo del dominio (III.2, Figura 4). La Tabla 42 distribuye los tres paquetes y las seis capas internas del paquete principal según la decisión que toman o la restricción que protegen.

| **Parte** | **Paquete** | **Qué decide o protege en RIGE** |
|---|---|---|
| Contratos | `@rige/contratos` | Fija los tipos y esquemas JSON compartidos para salidas CLI, API local, detección de credenciales y formatos. |
| Dominio | `@rige/rige` | Ejecuta la resolución genérica, fija la decisión de permiso con su regla determinante y su rastro y representa los hallazgos como datos puros. Ignora OpenCode y el disco (RNF-03). |
| Adaptador de OpenCode | `@rige/rige` | Declara el orden y la estrategia de cada etapa de carga de OpenCode 1.18.25, ubica y lee las entradas mediante puerto e identifica la versión instalada sin ejecutar OpenCode (RF-05). Aloja la copia atribuida del evaluador en su carpeta de terceros. |
| Aplicación | `@rige/rige` | Coordina los casos de uso comunes a ambas interfaces para sostener la paridad funcional (I.2.4) y gestiona el caché en memoria de lecturas guardadas. |
| Infraestructura | `@rige/rige` | Administra el almacén SQLite, la lectura explícita de `rige.env`, el reloj, el observador de archivos y el puerto de entorno del dominio. |
| Interfaz de línea de comandos | `@rige/rige` | Presenta respuestas en texto o JSON versionado para el desarrollador y los agentes externos. |
| Servidor web local | `@rige/rige` | Expone la API `/api/v1/*`, la especificación OpenAPI 3.1, las notificaciones locales de cambios y los activos embebidos de la interfaz. |
| Interfaz web local | `@rige/ui` | Renderiza la aplicación React 19.3.1 compilada sin conexión con vistas de resolución, simulación interactiva, historial y enmascarado de posibles credenciales. |

*Tabla 42. Partes de la arquitectura consolidada y lo que decide o protege cada una. Fuente: elaboración propia.*

El aislamiento del dominio (RNF-03) combina controles de compilación y de prueba dentro del paquete principal. Una configuración estricta del compilador deja la capa `dominio` sin definiciones globales del entorno de ejecución y rechaza cualquier módulo de sistema. Los controles léxicos estáticos sobre el código fuente verifican la ausencia de importaciones hacia el adaptador, la infraestructura o las interfaces y comprueban la ausencia de accesos a disco o red (RNF-05). La ejecución de aceptación con un adaptador ficticio confirma que el dominio opera aislado de OpenCode (RNF-03).

### IX.1.2 · Matriz de decisión ponderada

La formalización de las matrices es posterior a la construcción inicial: criterios y puntajes pueden heredar el análisis cualitativo previo y por eso se informan sus fuentes y sensibilidad (Anexo III, A.III.3). La escala favorable va de 1 a 5; gana el índice mayor y un 1 en fidelidad (C1) veta la alternativa de entorno o estilo. El índice suma los productos de pesos y puntajes y divide por 100. Salvo el costo en horas (C5), los criterios de la Tabla 43 corresponden a características de calidad de la norma vigente (International Organization for Standardization e International Electrotechnical Commission, 2023).

| **Criterio** | **Peso (%)** | **Qué se evalúa** | **Origen** | **Característica (ISO/IEC 25010:2023)** |
|---|---|---|---|---|
| *Plataforma y estilo (suma 100 %)* | | | | |
| C1 Fidelidad a OpenCode 1.18.25 | 30 | El evaluador de permisos opera sin portarlo; la fusión y la precedencia se verifican contra el oráculo | OE-1; riesgo principal (I.3.5) | Adecuación funcional (corrección funcional) |
| C2 Aislamiento modular y del dominio | 20 | Independencia del dominio y separación entre interfaces, con detección automática por compilación o pruebas | RNF-03 | Mantenibilidad (modularidad y modificabilidad) |
| C3 Ejecutabilidad en una máquina ajena | 20 | Prerrequisitos para instalar, construir y ejecutar | Guía de comprobación | Flexibilidad (instalabilidad) |
| C4 Solo lectura y sin red por construcción | 15 | Garantía por estructura del código y pruebas automáticas | RNF-01, RNF-04, RNF-05 | Seguridad (confidencialidad e integridad) |
| C5 Costo en horas | 10 | Esfuerzo relativo de construcción y mantenimiento | Comparación ordinal | Sin característica propia |
| C6 Madurez y simplicidad operativa | 5 | Riesgo de fallas o complejidad adicional de despliegue | Superficie del entorno local y simplicidad operativa | Fiabilidad (ausencia de defectos) |
| *Interfaz web local (suma 100 %)* | | | | |
| W1 Capacidad interactiva y accesibilidad | 35 | Simulación en vivo sin recarga, filtros, actualizaciones locales y contraste con atajos de teclado | RF-02, RF-07; usabilidad web | Capacidad de interacción |
| W2 Seguridad HTTP y resguardo de credenciales | 25 | Separación entre lectura GET y mutación POST acotada, validación de origen y enmascarado reactivo | RNF-09; Anexo III | Seguridad (confidencialidad e integridad) |
| W3 Desacople y esfuerzo de mantenimiento | 25 | Separación entre API contractual y vistas reactivas frente al costo de compilación e interfaz manual | Mantenibilidad de interfaz | Mantenibilidad (modularidad y modificabilidad) |
| W4 Operación offline y huella de dependencias | 15 | Ejecución sin red externa y cantidad de paquetes de terceros en la interfaz | RNF-05; política de dependencias | Flexibilidad (instalabilidad) |

*Tabla 43. Criterios y pesos de las matrices de decisión ponderada: plataforma y estilo (C1 a C6) e interfaz web local (W1 a W4). Fuente: elaboración propia.*

La Tabla 44 pondera los tres ejes competitivos en dos bloques: entorno de ejecución y estilo arquitectónico con los criterios C1 a C6, e interfaz web local con W1 a W4.

| **Entorno o estilo** | **C1 (30)** | **C2 (20)** | **C3 (20)** | **C4 (15)** | **C5 (10)** | **C6 (5)** | **Índice** |
|---|---|---|---|---|---|---|---|
| *Entorno de ejecución* | | | | | | | |
| Bun 1.3.14 | 5 | 5 | 5 | 4 | 5 | 2 | 4,70 |
| Node.js 24.21.0 | 4 | 5 | 5 | 4 | 5 | 4 | 4,50 |
| Otro lenguaje (Python, Go o Rust) | 1 (vetada) | — | — | — | — | — | — |
| *Estilo arquitectónico* | | | | | | | |
| Capas acopladas | 5 | 2 | 5 | 4 | 5 | 5 | 4,25 |
| Procesos separados | 5 | 5 | 3 | 3 | 2 | 4 | 3,95 |
| Monolito modular con núcleo puro | 5 | 5 | 5 | 4 | 4 | 4 | 4,70 |

Segundo bloque de la Tabla 44 (criterios W1 a W4):

| **Interfaz web local** | **W1 (35)** | **W2 (25)** | **W3 (25)** | **W4 (15)** | **Índice** |
|---|---|---|---|---|---|
| HTML generado en servidor sin JS | 2 | 3 | 3 | 5 | 2,95 |
| API REST y SPA en DOM puro | 4 | 4 | 2 | 5 | 3,65 |
| API REST y SPA React offline | 5 | 5 | 4 | 4 | 4,60 |

*Tabla 44. Matrices de decisión ponderada del entorno de ejecución, el estilo arquitectónico y la interfaz web local. Fuente: elaboración propia; detalle de puntajes y sensibilidad en el Anexo III, A.III.3.*

En el entorno de ejecución solo distinguen la fidelidad (C1) y la madurez y simplicidad operativa (C6). Bun vence por 0,20 porque comparte motor con OpenCode y evita divergencias de expresiones regulares frente a Node.js (Node.js, s. f.-b; Node.js Release Working Group, s. f.). El margen se invierte si la madurez y simplicidad operativa (C6) sube nueve puntos porcentuales o si Node.js iguala en fidelidad (C1). Otro lenguaje queda vetado en fidelidad porque obliga a portar el evaluador; las versiones posteriores de Bun que cambian de motor quedan excluidas (Anexo III, D-56).

En el estilo arquitectónico, el monolito modular con núcleo puro alcanza 4,70 y supera por 0,45 a las capas acopladas y por 0,75 a los procesos separados. El ganador conserva el primer lugar ante cualquier variación individual (±10 puntos) o por pares (5 o 10 puntos) de los pesos. El aislamiento (C2) concentra el impacto de una nueva versión de OpenCode en su adaptador, el costo de mantenimiento más sensible del proyecto (XI.1.3). Las capas acopladas ceden en aislamiento al mezclar dominio e infraestructura, mientras los procesos separados exigen comunicación entre procesos y mayor esfuerzo en máquinas ajenas.

En la interfaz web local, la opción combinada de API REST con especificación OpenAPI 3.1 (OpenAPI Initiative, 2021) y aplicación React compilada sin conexión (Meta Platforms, s. f.) logra 4,60. Esta alternativa aventaja por 0,95 a una SPA manual sobre el DOM y por 1,65 al HTML en servidor sin JavaScript, y conserva el primer lugar ante cualquier desplazamiento de pesos o mejora individual de un puntaje. La elección cede un punto en huella de dependencias (W4) por sumar paquetes MIT y un punto en mantenimiento (W3) por exigir compilación previa. A cambio, la API REST separa las consultas `GET` de la mutación acotada `POST`. Por su parte, React sostiene de forma mantenible el estado reactivo para simular en vivo, enmascarar credenciales y ofrecer atajos de teclado verificados con contraste AA de WCAG 2.1 (World Wide Web Consortium, 2025).

### IX.1.3 · Decisiones sin matriz

Solo llevan matriz los ejes donde compiten alternativas viables. En las decisiones restantes del Anexo III (A.III.11, Tabla A.III.44), cada alternativa descartada incumple un requisito o una restricción del proyecto. Allí figuran la copia atribuida del evaluador frente a rutas internas o binario, la reimplementación verificada de la fusión y precedencia y el contrato por estrategias de carga. Ese grupo abarca la lectura explícita de `rige.env`, la observación pasiva de cambios y la detección heurística de credenciales solo en memoria.

Se adopta SQLite embebido frente a archivos sin esquema y a un motor cliente-servidor porque el almacén exige un esquema creado por guion sin servicio externo ni credenciales. El servidor web escucha en `127.0.0.1` y excluye las demás interfaces porque la operación es local y sin exposición externa (RNF-05, RNF-09). GitHub Actions se elige por alojar el repositorio; su licencia, costo y versión constan en X.4.

Se separan tres categorías de falla para aislar los defectos de la configuración analizada respecto de los errores operativos o de infraestructura. Los defectos de configuración constituyen hallazgos del dominio; los errores de uso reúnen fallas corregibles de argumentos o de variables previas a operar (`RIGE_PUERTO` o `RIGE_ALMACEN`), y las fallas de infraestructura generan excepciones capturadas y formateadas por cada interfaz.
