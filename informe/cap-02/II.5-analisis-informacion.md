## II.5 · Análisis de la información

### II.5.1 · Encuadre del sector donde vive el problema

El problema pertenece al subsector de desarrolladores y equipos que delegan tareas en herramientas de programación basadas en agentes, y de sus proveedores. El sector de los recursos es el de Software y Servicios Informáticos de Argentina y del Nordeste, que aporta desarrollo, implementación, mantenimiento, soporte y servicios asociados (II.5.5).

El crecimiento de la actividad agéntica sostiene verificar su configuración (Galster, Mohsenimofidi, Böhme et al., 2026). La heterogeneidad de mecanismos sostiene el núcleo con adaptadores, previsto por RNF-03 (Galster, Mohsenimofidi, Lulla et al., 2026).

El caso regional consta en II.3.3; los límites de cobertura, en II.2.4.

### II.5.2 · Análisis del entorno (PESTEL)

| **Dimensión** | **Factor y evidencia** | **Implicancia decisoria** |
|---|---|---|
| Tecnológica | Mecanismos heterogéneos (Galster, Mohsenimofidi, Lulla et al., 2026) | Limitar el alcance inicial a OpenCode y diferir otros adaptadores (I.6.5) |
| Tecnológica | Cadencia de versiones y cambios de configuración, permisos o agentes (II.3.4) | Fijar 1.18.25 y declarar la versión resuelta; impacto de readaptación por determinar |
| Social | Delegación y consulta programática declaradas (II.3.3) | Ofrecer línea de comandos con salida estructurada para agentes (I.6.2) |
| Económica | Consumo de tokens declarado, sin cuantificar (II.3.3) | Controlar el costo con la salvaguarda de I.3.4 |
| Legal | Ley N.º 25.326 aplicable a datos personales del relevamiento (I.1.4) | Conservar el consentimiento; solicitar autorización explícita de publicación de nombre y rol (II.6.2) |

*Tabla 14. Factores del entorno e implicancias. Fuente: elaboración propia.*

Las dimensiones política y ambiental quedan sin factores registrados que modifiquen una decisión del proyecto.

### II.5.3 · Cadena de valor

La pérdida se sitúa en la revisión del resultado del desarrollo asistido por agentes, dentro del entorno individual (I.3.2). Se descarta analizar la cadena de EMSA porque queda fuera del ámbito de implantación y su proceso es ajeno al problema (Anexo III, D-15).

| **Tipo** | **Actividad** | **Relación con el problema** | **Implicancia decisoria** |
|---|---|---|---|
| Primaria | Análisis y preparación del contexto | Requiere conocer las instrucciones vigentes | Incluir instrucciones como entradas (I.6.1) |
| Primaria | Instrucción al agente y selección del modelo | El modelo efectivo puede diferir del declarado | Consultar modelo efectivo y procedencia (RF-01) |
| Primaria | Ejecución supervisada y aprobación | Se decide con permisos supuestos (I.1.3) | Evaluar la acción con su regla determinante (RF-02) |
| Primaria | Revisión y verificación | Un cambio sin efecto se declara terminado | Priorizar decisión y hallazgos (RF-02 y RF-07) |
| Primaria | Integración y entrega | Hereda defectos sin detectar | Verificar antes; mantener integración y entrega fuera de RIGE (I.6.4) |
| De apoyo | Configuración y mantenimiento del entorno | Origina los cambios medidos | Consultar el resultado por línea de comandos (I.6.2) |
| De apoyo | Gestión de permisos y seguridad | Requiere decisiones y protecciones nativas | Distinguir reglas nativas y declaradas; advertir protecciones desactivadas (RF-02 y RF-09) |
| De apoyo | Documentación y convenciones | Aporta archivos de contexto | Incluir instrucciones; excluir evaluar su calidad (I.6.5) |

*Tabla 15. Cadena de valor del desarrollo asistido por agentes. Pérdidas en ejecución supervisada, revisión y configuración. Fuente: elaboración propia.*

RIGE interviene principalmente en la revisión, con la configuración como actividad de apoyo y el costo humano delimitado en II.2.4.

### II.5.4 · Matriz FODA

| **Elemento** | **Implicancia decisoria** |
|---|---|
| F1. Relevamiento técnico propio reproducible de OpenCode 1.18.25 (Anexo I, A.I.3) | Derivar casos y reglas de mecanismos acreditados; exigir admisión nativa (Anexo III, D-41) |
| F2. Referente accesible con episodios y prácticas del equipo (II.3.3) | El v0 está validado; se conserva el vínculo para confirmar el problema reformulado (II.6.2) |
| F3. Herramienta única en versión fija | Verificar OE-1 a OE-3 dentro del cronograma |
| D1. Frecuencia retrospectiva de una informante, sin registro | Descartar valoración monetaria; usar la línea de base para magnitud y la frecuencia como contexto (I.3.1) |
| D2. Banco construido, sin muestreo de la práctica (II.2.4) | Anclar el criterio de éxito problema por problema en la línea de base (I.3.4) |
| D3. Desarrollo individual, plazo acotado y administración de la medición concentrada (II.2.4) | Conservar exclusiones y diferir otros adaptadores (I.6.5) |
| O1. Combinación de decisión y procedencia por declaración vacante en soluciones sobre OpenCode (Anexo I, A.I.4) | Priorizar decisión y procedencia por declaración (Anexo III, D-59) |
| O2. Solicitud pública en otra herramienta (Winning, 2026) | Conservar núcleo independiente, RNF-03, y único adaptador inicial |
| O3. Consulta programática y delegación declaradas (II.3.3) | Mantener salida estructurada para agentes (I.6.2) |
| A1. Riesgo de obsolescencia por cambios de versión (Tabla 14) | Fijar versión, declararla y verificar casos antes de medir |
| A2. Corrección nativa, regla léxica o instrucción al agente (I.1.5) | Acotar la parte del diferencial ligada a la ruta absoluta |

*Tabla 16. FODA e implicancias. Fuente: elaboración propia.*

### II.5.5 · Encuadre del sector del cual provienen los recursos

Los recursos provienen del sector de Software y Servicios Informáticos de Argentina y del Nordeste. El Informe Grupal de Encuadre Común se actualiza individualmente el 04/11/2026 con los valores de RIGE (Anexo III, A.III.5).

| **Parámetro** | **Valor** | **Productor, método, universo y período** | **Implicancia decisoria** |
|---|---|---|---|
| Hora de desarrollo | $8.876 (USD 5,74); sueldos no dolarizados, edición 2026.01; cálculo en X.1 | Sysarmy (2026) y OpenQube (2026): encuesta en línea autoseleccionada, 4939 respuestas analizadas, sin recorte regional; diciembre de 2025 a febrero de 2026 | Valorizar el trabajo en X con referencia nacional como orden de magnitud |
| Perfiles disponibles en Posadas y el Nordeste | Sin recuento acreditado | Cobertura regional delimitada en II.2.4 | Cubrir el perfil único sin contratación; relevar disponibilidad antes de explotar |
| Formación regional | Más de 5.000 talentos formados en varias disciplinas; 410 inscriptos en Introducción a la Programación; 90 usuarios en Desarrollo Web Full Stack, nivel 2 | Silicon Misiones (2025): memoria institucional provincial de 2025, sin deduplicación ni seguimiento laboral | Conservar como actividad formativa, con disponibilidad laboral sin acreditar |
| Dificultades empresariales nacionales | Recursos calificados: tercer lugar | Encuesta empresarial nacional; expectativas de 2025. La fuente no informa el universo específico de esta opinión (Observatorio Permanente de la Industria del Software y Servicios Informáticos, 2025) | Relevar disponibilidad antes de una explotación; conservar el límite regional |
| Marco promocional | Ley N.º 27.506, modificada por Ley N.º 27.570 | Congreso de la Nación Argentina, normas nacionales; publicaciones: 10/06/2019 y 26/10/2020, respectivamente | Reservar su aplicación para una eventual explotación |
| Articulación | CESSI y su observatorio; Polo IT Corrientes; Polo IT Chaco; Silicon Misiones; Universidad de la Cuenca del Plata | Autodescripciones, consulta: 04/11/2026 (Observatorio Permanente de la Industria del Software y Servicios Informáticos, 2025; Polo IT Corrientes, s. f.; Polo IT Chaco, s. f.; Silicon Misiones, 2025; Universidad de la Cuenca del Plata, 2023) | Considerar información y vinculación para explotación; ejecutar el proyecto sin depender de esa articulación |

*Tabla 17. Parámetros del sector de los recursos. Fuente: elaboración propia sobre las fuentes citadas.*

### II.5.6 · Lectura preliminar de la rivalidad del sector

La rivalidad sobre OpenCode se concentra en funciones parciales; la combinación de decisión y procedencia queda vacante (Anexo I, A.I.4).
Los sustitutos son la revisión manual con comandos nativos y la instrucción al agente de probar el efecto.
La entrada o absorción funcional por proveedores de herramientas amenaza el diferencial.
OpenCode define el esquema y aporta el evaluador; el desarrollador elige entre alternativas libres.
Se conserva la combinación propuesta; las cinco fuerzas se consolidan en IV.3 (Porter, 1980).
