## IX.1 · Arquitectura adoptada y matriz de decisión ponderada

### IX.1.1 · Arquitectura adoptada

RIGE `v1.0.0` adopta puertos y adaptadores en tres paquetes aislados: `nucleo`, `opencode` y `rige`. El núcleo carece de entrada y salida y de dependencias declaradas. Un único punto de ensamblado conecta las implementaciones con sus puertos. La Figura 7 muestra esta estructura.

![](../figuras/cap-09/figura-arquitectura-v3.png)

*Figura 7. Arquitectura de RIGE: puertos y adaptadores en tres paquetes aislados. Las flechas discontinuas son dependencias de compilación permitidas. Fuente: elaboración propia.*

Los conceptos sobre los que opera el núcleo corresponden al modelo del dominio (III.2, Figura 4). La Tabla 42 distribuye las partes según la decisión que toman o la restricción que protegen.

| **Parte** | **Paquete** | **Qué decide o protege en RIGE** |
|---|---|---|
| Núcleo | `nucleo` | Ejecuta la resolución genérica y obtiene la decisión de permiso con su regla determinante y su rastro; representa los hallazgos como datos. Ignora OpenCode y el disco (RNF-03). |
| Adaptador de OpenCode | `opencode` | Declara el orden y la estrategia de cada aplicación de OpenCode 1.18.25, ubica y lee las entradas y detecta la versión sin ejecutar OpenCode (RF-05). Contiene la copia atribuida del evaluador en `vendor/`. |
| Aplicación | `rige` | Coordina los casos de uso comunes a la CLI y a la web, que sostienen la paridad entre interfaces (I.2.4). |
| Adaptadores de sistema y del almacén | `rige` | Leen el entorno y `rige.env`, consultan el reloj y gestionan SQLite. |
| Interfaces | `rige` | La CLI y la web presentan las respuestas de aplicación. |

*Tabla 42. Partes de la arquitectura y lo que decide o protege cada una. Fuente: elaboración propia.*

La Sustitución se representa mediante tipo, origen, condición de definición y posición, sin contenido. El compilador rechaza las dependencias prohibidas entre paquetes. Las guardas controlan las importaciones de módulos de archivos y de base del entorno de ejecución dentro del núcleo y la ausencia de clientes de red. El adaptador ficticio comprueba la frontera de RNF-03.

### IX.1.2 · Matriz de decisión ponderada

La formalización es posterior: el ganador se conoce al fijar los pesos, criterios y puntajes se registran el mismo día y los puntajes pueden heredar el análisis cualitativo previo; por eso se informan fuentes y sensibilidad (Anexo III, A.III.3). La escala favorable va de 1 a 5; gana el índice mayor y un 1 en fidelidad veta la alternativa. El índice suma los productos de pesos y puntajes y divide por 100. Los criterios de la Tabla 43 se corresponden con las características de calidad de la edición 2023 (International Organization for Standardization e International Electrotechnical Commission, 2023).

| **Criterio** | **Peso (%)** | **Qué se evalúa** | **Origen** | **Característica (ISO/IEC 25010:2023)** |
|---|---|---|---|---|
| C1 Fidelidad a OpenCode 1.18.25 | 30 | El evaluador de permisos se usa sin portarlo ni adaptarlo; la fusión y la precedencia, reimplementadas, se verifican contra el oráculo | OE-1; riesgo principal (I.3.5) | Adecuación funcional (corrección funcional) |
| C2 Aislamiento del núcleo | 20 | Independencia del núcleo respecto del adaptador y de la infraestructura, con detección automática de la violación por compilación o pruebas | RNF-03 | Mantenibilidad (modularidad y modificabilidad) |
| C3 Ejecutabilidad en una máquina ajena | 20 | Prerrequisitos para instalar, construir y ejecutar | Guía de comprobación | Flexibilidad (instalabilidad) |
| C4 Solo lectura y sin red por construcción | 15 | Garantía por la forma del código y pruebas | RNF-01, RNF-04, RNF-05 | Seguridad (confidencialidad e integridad) |
| C5 Costo en horas | 10 | Esfuerzo relativo de construcción y mantenimiento | Comparación ordinal | Sin característica propia |
| C6 Madurez del ecosistema | 5 | Riesgo de fallas o comportamiento mal documentado | Superficie mínima del entorno: archivos, SQLite integrado y servidor HTTP local, con una sola dependencia de ejecución externa | Fiabilidad (ausencia de defectos) |

*Tabla 43. Criterios y pesos de las matrices de decisión, registrados antes de puntuar según el registro de decisión. Fuente: elaboración propia.*

En RIGE, el aislamiento (C2) concentra la readaptación a una nueva versión de OpenCode en el adaptador, el costo que cede primero del lado del negocio (XI.1.3). La Tabla 44 pondera las alternativas de ambos ejes evaluados: entorno de ejecución (Bun 1.3.14 frente a Node.js 24.21.0) y estilo de arquitectura y empaquetado (capas con servicios compartidos en un paquete frente a puertos y adaptadores en uno o tres paquetes).

| **Criterio (peso)** | **Entorno: Bun 1.3.14** | **Entorno: Node.js 24.21.0** | **Estilo: Capas, 1 paq.** | **Estilo: Puertos y ad., 1 paq.** | **Estilo: Puertos y ad., 3 paq.** |
|---|---|---|---|---|---|
| C1 Fidelidad a OpenCode 1.18.25 (30) | 5 | 4 | 5 | 5 | 5 |
| C2 Aislamiento del núcleo (20) | 5 | 5 | 2 | 3 | 5 |
| C3 Ejecutabilidad en una máquina ajena (20) | 5 | 5 | 5 | 5 | 5 |
| C4 Solo lectura y sin red por construcción (15) | 4 | 4 | 4 | 4 | 4 |
| C5 Costo en horas (10) | 5 | 5 | 5 | 5 | 4 |
| C6 Madurez del ecosistema (5) | 2 | 4 | 5 | 5 | 3 |
| Índice | 4,70 | 4,50 | 4,25 | 4,45 | 4,65 |

*Tabla 44. Matriz de decisión del entorno de ejecución y del estilo de arquitectura y empaquetado (alternativas revisadas el 16/11/2026). Fuente: elaboración propia; detalle de cada puntaje en el Anexo III, A.III.3.*

En el entorno de ejecución solo distinguen C1 y C6. Bun gana por 0,20 porque comparte motor con OpenCode y evita divergencias de expresiones regulares frente a Node.js (Node.js, s. f.-b; Node.js Release Working Group, s. f.); el margen es estrecho frente al peso de madurez y el puntaje de fidelidad (Anexo III, A.III.3). En la arquitectura solo distinguen C2, C5 y C6; otro lenguaje queda vetado porque obliga a portar el evaluador (Anexo III, A.III.3). Puertos y adaptadores domina a capas con servicios compartidos porque estas acoplan la capa de servicios a la infraestructura. Tres paquetes superan a uno por 0,20 gracias al aislamiento verificado por el compilador, extendiendo al adaptador de OpenCode la misma barrera de RNF-03 CA-3; la sensibilidad detallada y el empate con dos paquetes constan en el Anexo III, A.III.3. Bun 1.4.2 queda fuera por cambio de motor (Anexo III, D-56).

### IX.1.3 · Decisiones sin matriz

Llevan matriz solo los dos ejes donde las alternativas compiten. En las seis decisiones del Anexo III, A.III.11 (Tabla A.III.44), la alternativa real contradice un requisito o una restricción y se descarta sin ponderar. Comprende la copia en `vendor/` frente a rutas internas o binario, la reimplementación verificada del resto y el contrato por estrategias. Abarca también errores por categorías, lectura explícita de `rige.env` e interfaz HTML en servidor sin JavaScript en cliente.

Se adopta SQLite embebido frente a archivos sin esquema y a un motor cliente-servidor porque la base requiere un esquema creado por guion sin servicio externo ni credenciales. El servidor web escucha en `127.0.0.1`, con las demás interfaces excluidas, porque la operación es local y sin exposición externa (RNF-05, RNF-09). GitHub Actions se elige frente a otro servicio por alojar el repositorio; licencia, costo y versión constan en X.4.

Los defectos de configuración son hallazgos; los errores de uso incluyen fallas corregibles de variables de entorno antes de operar (`RIGE_PUERTO` o `RIGE_ALMACEN`), sin elevarlas como defecto interno, y las fallas de infraestructura producen excepciones capturadas por interfaz.
