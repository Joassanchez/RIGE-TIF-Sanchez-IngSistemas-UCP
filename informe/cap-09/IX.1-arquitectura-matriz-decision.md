## IX.1 · Arquitectura adoptada y matriz de decisión ponderada

### IX.1.1 · Arquitectura adoptada

RIGE v1.0.0 adopta puertos y adaptadores en tres paquetes aislados: `nucleo`, `opencode` y `rige`. El núcleo carece de entrada y salida y de dependencias declaradas. Un único punto de ensamblado conecta las implementaciones con sus puertos. La Figura 7 muestra esta estructura.

![](../figuras/cap-09/figura-arquitectura-v3.png)

*Figura 7. Arquitectura de RIGE: puertos y adaptadores en tres paquetes aislados. Las flechas discontinuas son dependencias de compilación permitidas. Fuente: elaboración propia.*

Los conceptos sobre los que opera el núcleo corresponden al modelo del dominio (III.2, Figura 4). Las partes se distribuyen según la decisión que toman o la restricción que protegen.

| **Parte** | **Paquete** | **Qué decide o protege en RIGE** |
|---|---|---|
| Núcleo | `nucleo` | Ejecuta la resolución genérica y obtiene la decisión de permiso con su regla determinante y su rastro; representa los hallazgos como datos. Ignora OpenCode y el disco (RNF-03). |
| Adaptador de OpenCode | `opencode` | Declara el orden y la estrategia de cada aplicación de OpenCode 1.18.25, ubica y lee las entradas y detecta la versión sin ejecutar OpenCode (RF-05). Contiene la copia atribuida del evaluador en `vendor/`. |
| Aplicación | `rige` | Coordina los casos de uso comunes a la CLI y a la web, que sostienen la paridad entre interfaces (I.2.4). |
| Adaptadores de sistema y del almacén | `rige` | Leen el entorno y `rige.env`, consultan el reloj y gestionan SQLite. |
| Interfaces | `rige` | La CLI y la web presentan las respuestas de aplicación. |

*Tabla 51. Partes de la arquitectura y lo que decide o protege cada una. Fuente: elaboración propia.*

La Sustitución se representa mediante tipo, origen, condición de definido y posición, sin contenido. Las dependencias prohibidas entre paquetes no compilan. Las guardas controlan las importaciones de módulos de archivos y de base del entorno de ejecución dentro del núcleo y la ausencia de clientes de red. El adaptador ficticio comprueba la frontera de RNF-03.

### IX.1.2 · Matriz de decisión ponderada

La formalización es posterior: el ganador se conoce al fijar los pesos, criterios y puntajes se registran el mismo día y los puntajes pueden heredar el análisis cualitativo previo; por eso se informan fuentes y sensibilidad (Anexo III, A.III.3). La escala favorable va de 1 a 5; gana el índice mayor y un 1 en fidelidad veta la alternativa. El índice suma los productos de pesos y puntajes y divide por 100. Los criterios de la Tabla 52 se corresponden con las características de calidad de la edición 2023 (International Organization for Standardization e International Electrotechnical Commission, 2023).

| **Criterio** | **Peso (%)** | **Qué se evalúa** | **Origen** | **Característica (ISO/IEC 25010:2023)** |
|---|---|---|---|---|
| C1 Fidelidad a OpenCode 1.18.25 | 30 | El evaluador de permisos se usa sin portarlo ni adaptarlo; la fusión y la precedencia, reimplementadas, se verifican contra el oráculo | OE-1; riesgo principal (I.3.5) | Adecuación funcional (corrección funcional) |
| C2 Aislamiento del núcleo | 20 | Independencia del núcleo respecto del adaptador y de la infraestructura, con detección automática de la violación por compilación o pruebas | RNF-03 | Mantenibilidad (modularidad y modificabilidad) |
| C3 Ejecutabilidad en una máquina ajena | 20 | Prerrequisitos para instalar, construir y ejecutar | Guía de comprobación | Flexibilidad (instalabilidad) |
| C4 Solo lectura y sin red por construcción | 15 | Garantía por la forma del código y pruebas | RNF-01, RNF-04, RNF-05 | Seguridad (confidencialidad e integridad) |
| C5 Costo en horas | 10 | Esfuerzo relativo de construcción y mantenimiento | Comparación ordinal | Sin característica propia |
| C6 Madurez del ecosistema | 5 | Riesgo de fallas o comportamiento mal documentado | Superficie mínima del entorno: archivos, SQLite integrado y servidor HTTP local, con una sola dependencia de ejecución externa | Fiabilidad (ausencia de defectos) |

*Tabla 52. Criterios y pesos de las matrices de decisión, registrados antes de puntuar según el registro de decisión. Fuente: elaboración propia.*

En RIGE, el aislamiento (C2) concentra la readaptación a una nueva versión de OpenCode en el adaptador, el costo que cede primero del lado del negocio (XI.1.3).

| **Criterio (peso)** | **Bun 1.3.14** | **Node.js 24.21.0** |
|---|---|---|
| C1 Fidelidad a OpenCode 1.18.25 (30) | 5 | 4 |
| C2 Aislamiento del núcleo (20) | 5 | 5 |
| C3 Ejecutabilidad en una máquina ajena (20) | 5 | 5 |
| C4 Solo lectura y sin red por construcción (15) | 4 | 4 |
| C5 Costo en horas (10) | 5 | 5 |
| C6 Madurez del ecosistema (5) | 2 | 4 |
| Índice | 4,70 | 4,50 |

*Tabla 53. Matriz de decisión del entorno de ejecución. Fuente: elaboración propia; detalle de cada puntaje en el Anexo III, A.III.3.*

En el entorno de ejecución solo distinguen C1 y C6. Bun gana por 0,20: OpenCode se compila con Bun 1.3.14 y usar ese motor para la copia del evaluador elimina una fuente de divergencia de Node.js (Node.js, s. f.-b; Node.js Release Working Group, s. f.), aunque carece de un caso demostrado. El peso 5 de la madurez responde a la superficie mínima que RIGE usa del entorno. Con un punto más de Node.js en fidelidad o con la madurez en 14, gana Node.js. Pasar 10 puntos de fidelidad a madurez también da ganador a Node.js; es una elección del equipo con margen estrecho (Anexo III, A.III.3).

| **Criterio (peso)** | **Capas con servicios compartidos, un paquete** | **Puertos y adaptadores, un paquete** | **Puertos y adaptadores, tres paquetes** |
|---|---|---|---|
| C1 Fidelidad a OpenCode 1.18.25 (30) | 5 | 5 | 5 |
| C2 Aislamiento del núcleo (20) | 2 | 3 | 5 |
| C3 Ejecutabilidad en una máquina ajena (20) | 5 | 5 | 5 |
| C4 Solo lectura y sin red por construcción (15) | 4 | 4 | 4 |
| C5 Costo en horas (10) | 5 | 5 | 4 |
| C6 Madurez del ecosistema (5) | 5 | 5 | 3 |
| Índice | 4,25 | 4,45 | 4,65 |

*Tabla 54. Matriz de decisión del estilo de arquitectura y del empaquetado, alternativas revisadas el 16/11/2026. Fuente: elaboración propia; detalle de cada puntaje en el Anexo III, A.III.3.*

C2 vale 2 cuando la dependencia hacia la infraestructura existe por diseño, 3 cuando está invertida y la controla una prueba, y 5 cuando la dependencia prohibida no compila. C4 vale 4 en todas porque el uso de los módulos de archivos, base y red del entorno se controla con pruebas; la compilación carece de ese control.

Otro lenguaje se veta porque obliga a portar el evaluador, y Deno comparte con Node.js el motor V8 (Anexo III, A.III.3).

En la arquitectura solo distinguen C2, C5 y C6. Puertos y adaptadores con un paquete domina a capas con servicios compartidos: iguala los demás criterios y gana en aislamiento. En capas, los servicios acceden directamente al almacén y al entorno; RNF-03 se cumple solo para OpenCode, con la infraestructura fuera de su cobertura. Ningún juego de pesos con aislamiento positivo invierte ese orden (Anexo III, A.III.3).

Tres paquetes superan a uno por 0,20 porque la dependencia prohibida no compila. Con el aislamiento en 11 o la madurez en 14 gana un paquete. Un punto más de un paquete en aislamiento empata; pasar 10 puntos de aislamiento a costo o a madurez da ganador a un paquete. Dos paquetes empatan con tres en 4,65. Se prefieren tres porque extienden al adaptador de OpenCode la exigencia que RNF-03 CA-3 plantea para el adaptador de prueba: compilar solo contra el contrato del núcleo, sin acceso a la aplicación ni a la infraestructura. La prueba de RNF-03 no distingue dos de tres paquetes. Ese desempate se resuelve por extensión del alcance de RNF-03, al margen de la ponderación numérica (Anexo III, A.III.3).

La estructura inicial de capas sin capa de aplicación duplica el recorrido en cada interfaz y queda dominada por puertos y adaptadores con un paquete. Bun 1.4.2 se descarta sin ponderar porque cambia el motor respecto del oráculo (Anexo III, D-56).

### IX.1.3 · Decisiones sin matriz

Llevan matriz solo los dos ejes donde las alternativas compiten; en los de la Tabla 55, la alternativa contradice un requisito o una restricción y se descarta sin ponderar.

La Tabla 55 sintetiza las decisiones de diseño sin matriz, con su alternativa real; la licencia, el costo y la versión de cada tecnología constan en X.4.

| **Decisión** | **Adoptada** | **Alternativa real** | **Por qué se descarta** |
|---|---|---|---|
| Incorporación del evaluador | Copia atribuida de seis funciones en `vendor/` | Ejecutar el binario de OpenCode; paquete publicado | El binario convierte al producto y al oráculo en la misma ejecución; OpenCode escribe en las entradas y lanza instalaciones al leer la configuración. El paquete publicado no expone una interfaz interna estable para esos módulos. Por eso resulta frágil importar rutas internas. |
| Resto de la resolución (descubrimiento, fusión, precedencia, sustituciones) | Reimplementada y verificada contra el oráculo | Copiar el cargador de configuración y la definición de agentes de OpenCode | El cargador de configuración de OpenCode escribe en las entradas y lanza instalaciones al leerlas; ese comportamiento contradice RNF-01. La resolución de solicitudes vive dentro de un servicio que consulta la sesión de ejecución. La definición de agentes depende de más de 30 módulos. Por eso en `vendor/` se copian solo las funciones puras del evaluador y los objetos y descripciones de los agentes nativos. Sus metadatos implícitos se transcriben y el resto de la resolución se reimplementa y se verifica contra el oráculo. |
| Contrato del adaptador | Secuencia de aplicaciones con estrategias que el núcleo ejecuta | Descriptor declarativo | No expresa condiciones, derivaciones y eliminaciones sin convertirse en un lenguaje propio que solo entiende el adaptador. |
| Manejo de errores | Por categorías | Manejador global de excepciones | Confunde hallazgos con fallas y arriesga convertir una excepción en un valor plausible. |
| Configuración propia | `rige.env` leído en forma explícita | `.env` | Bun carga `.env` en el proceso, también en las pruebas, y RIGE lee las variables `OPENCODE_*` de su propio proceso como entradas. |
| Interfaz web | HTML generado en el servidor, sin JavaScript en el cliente, con escape automático de los valores en las plantillas del servidor | Página que pide JSON a una ruta interna | Agrega superficie expuesta y código de cliente que probar. |

*Tabla 55. Decisiones de diseño sin matriz ponderada, con la alternativa descartada y su criterio. Fuente: elaboración propia sobre los registros de decisión.*

Se adopta SQLite embebido frente a archivos sin esquema y a un motor cliente-servidor: la guía de comprobación exige un esquema creado por guion en un motor real, y un servidor de base agrega un servicio y credenciales. El servidor web escucha en `127.0.0.1`, con las demás interfaces excluidas, porque la operación es local y sin exposición externa (RNF-05, RNF-09). GitHub Actions se elige frente a otro servicio porque el repositorio ya está en GitHub; licencia, costo y versión constan en X.4.

Los defectos de configuración son hallazgos; los errores de uso son valores tipados, incluidos los del entorno corregibles mediante variables antes de operar; las fallas de infraestructura y los defectos internos producen excepciones capturadas por interfaz.

Los errores del entorno corregibles antes de operar (por ejemplo, `RIGE_PUERTO` o `RIGE_ALMACEN` inválidos) se informan como error de uso con el nombre de la variable. Se descarta tratarlos como falla interna porque un agente interpreta un defecto de RIGE donde corresponde un arreglo del usuario.
