## II.5 · Análisis de la información

### II.5.1 · Encuadre del sector donde vive el problema

El sector pertenece a desarrolladores y equipos que delegan cambios de configuración en herramientas agénticas, mientras los recursos provienen de Software y Servicios Informáticos de Argentina y del Nordeste (II.5.5). El crecimiento agéntico documentado y la heterogeneidad entre herramientas justifican el núcleo con adaptadores de RNF-03 (Galster, Mohsenimofidi, Böhme, et al., 2026; Galster, Mohsenimofidi, Lulla, et al., 2026). El caso contextual consta en II.3.3, y su alcance, en II.2.4.

### II.5.2 · Análisis del entorno (PESTEL)

La Tabla 11 resume los factores PESTEL con impacto decisorio; política y ambiente permanecen sin factores modificadores.

| **Dimensión** | **Factor y evidencia** | **Implicancia decisoria** |
|---|---|---|
| Tecnológica | Mecanismos heterogéneos (Galster, Mohsenimofidi, Lulla, et al., 2026) | Limitar el alcance inicial a OpenCode y diferir otros adaptadores (I.6.5) |
| Tecnológica | Cadencia de versiones y cambios de configuración, permisos o agentes (II.3.4), y dos pilas de permisos activas en 1.18.25 (I.6.4) | Ante el riesgo de obsolescencia, fijar 1.18.25, modelar la pila v1, rechazar otra versión (RF-05) y agrupar la readaptación en cortes trimestrales presupuestados en X.3 (verificación en E-04) |
| Social | Delegación y consulta programática declaradas (II.3.3) | Ofrecer línea de comandos con salida estructurada para agentes (I.6.2) |
| Económica | Consumo de tokens declarado, sin cuantificar (II.3.3) | Controlar el costo con la salvaguarda de I.3.4 |
| Legal | Datos personales del relevamiento (Ley N.º 25.326, 2000; Anexo II, A.II.4) y licencia MIT de OpenCode (Anexo II, A.II.5) | Identificar a la informante solo con su consentimiento (II.6.2; Anexo II, A.II.4), excluir recolección de datos personales en el producto y conservar el aviso y la licencia MIT del código incorporado (RNF-10) |

*Tabla 11. Factores del entorno e implicancias. Fuente: elaboración propia.*

### II.5.3 · Cadena de valor

La Tabla 12 sitúa la pérdida en la revisión del resultado del desarrollo asistido por agentes, dentro del entorno individual (I.3.3; I.6.5). Se analiza la cadena genérica del desarrollo asistido por agentes, de la que el equipo de EMSA es una instancia. EMSA queda fuera del ámbito de implantación (I.1.2). Por eso se descarta analizar su cadena organizacional (Anexo III, D-06).

| **Tipo** | **Actividad** | **Relación con el problema** | **Implicancia decisoria** |
|---|---|---|---|
| Primaria | Análisis y preparación del contexto | Requiere conocer las instrucciones vigentes | Incluir instrucciones como entradas (I.6.1) |
| Primaria | Instrucción al agente y selección del modelo | El modelo efectivo puede diferir del declarado | Consultar modelo efectivo y procedencia (RF-01) |
| Primaria | Ejecución supervisada y aprobación | Se decide con permisos supuestos (I.1.3) | Evaluar la acción con su regla determinante (RF-02) |
| Primaria | Revisión y verificación | Un cambio sin efecto se declara terminado | Priorizar decisión y hallazgos (RF-02 y RF-07) |
| Primaria | Integración y entrega | Hereda defectos sin detectar | Verificar antes; mantener integración y entrega fuera de RIGE (I.6.4) |
| De apoyo | Configuración y mantenimiento del entorno | Origina los cambios medidos | Consultar el resultado por línea de comandos (I.6.2) |
| De apoyo | Gestión de permisos y seguridad | Requiere decisiones y protecciones nativas | Distinguir reglas nativas y declaradas; advertir protecciones desactivadas (RF-02 y RF-09) |
| De apoyo | Documentación y convenciones | Aporta archivos de contexto | Incluir instrucciones; excluir evaluar su calidad (III.4) |

*Tabla 12. Cadena de valor del desarrollo asistido por agentes. Pérdidas en ejecución supervisada, revisión y configuración. Fuente: elaboración propia.*

### II.5.4 · Matriz FODA

La Tabla 13 reúne las fortalezas, debilidades, oportunidades y amenazas del proyecto con su implicancia decisoria.

| **Elemento** | **Implicancia decisoria** |
|---|---|
| F1. Relevamiento técnico propio reproducible de OpenCode 1.18.25 (Anexo I, A.I.1) | Derivar casos y reglas de mecanismos acreditados; exigir admisión nativa (Anexo III, D-08) |
| F2. Referente accesible con episodios y prácticas del equipo (II.3.3) | Validar con la referente el alcance, el v0 y las fronteras (III.4), excluir EMSA de la implantación (I.1.2) y mantener los episodios sin causa fuera de la línea de base (II.6.2) |
| F3. Código abierto MIT y versión fija de OpenCode 1.18.25 | Incorporar el evaluador por copia atribuida y contrastar contra el binario (Anexo III, D-33) |
| D1. Frecuencia retrospectiva de una informante, sin registro | Descartar valoración monetaria; usar la línea de base para magnitud y la frecuencia como contexto (I.3.1) |
| D2. Banco construido, sin muestreo de la práctica (II.2.4) | Anclar el criterio de éxito problema por problema en la línea de base (I.3.4) |
| D3. Desarrollo individual, plazo acotado y administración de la medición concentrada (II.2.4) | Conservar exclusiones y diferir otros adaptadores (I.6.5) |
| O1. Combinación de decisión y procedencia por declaración vacante en soluciones sobre OpenCode (Anexo I, A.I.2) | Priorizar decisión y procedencia por declaración (Anexo III, D-23) |
| O2. Solicitud pública en otra herramienta (Winning, 2026) | Conservar núcleo independiente, RNF-03, y único adaptador inicial |
| O3. Consulta programática y delegación declaradas (II.3.3) | Mantener salida estructurada para agentes (I.6.2) |
| A1. Riesgo de obsolescencia por cambios de versión (Tabla 11) | Fijar OpenCode 1.18.25, rechazar otra versión (RF-05) y planificar la readaptación en cortes trimestrales (X.3; XI.4) |
| A2. Corrección nativa, regla léxica o instrucción al agente (I.1.5). La regla léxica es una comprobación sintáctica que señala las reglas con ruta absoluta sin evaluar el permiso | Incorporar el brazo comparativo de instrucción de probar en la medición final (I.3.4). Frente a la regla léxica, RIGE suma la evaluación de la cadena efectiva con procedencia y la forma relativa verificada; la eficacia comparada queda sin medir (IV.3) |

*Tabla 13. FODA e implicancias. Fuente: elaboración propia.*

### II.5.5 · Encuadre del sector del cual provienen los recursos

Los recursos provienen del sector de Software y Servicios Informáticos de Argentina y del Nordeste. El apartado y la Tabla 14 parten del Informe Grupal de Encuadre Común y se actualizan individualmente el 04/11/2026 con los valores de RIGE (Anexo III, A.III.4).

| **Parámetro** | **Valor** | **Productor, método, universo y período** | **Implicancia decisoria** |
|---|---|---|---|
| Hora de desarrollo | $ 8876 (USD 5,74); mediana bruta del rol Developer junior, sueldos no dolarizados, edición 2026.01; cálculo en X.1 | Sysarmy (2026) y OpenQube (2026): encuesta comunitaria abierta de remuneraciones del sector IT, en línea y autoseleccionada; 4939 respuestas analizadas, sin recorte regional; tamaño del recorte junior sin informar; diciembre de 2025 a febrero de 2026 | Valorizar el trabajo en X con referencia nacional como orden de magnitud |
| Perfiles disponibles en Posadas y el Nordeste | Sin recuento acreditado | Cobertura regional delimitada en II.2.4 | Cubrir el perfil único sin contratación; relevar disponibilidad antes de explotar |
| Formación regional | Más de 5000 talentos formados en varias disciplinas; 410 inscritos en Introducción a la Programación; 90 usuarios en Desarrollo Web Full Stack, nivel 2 | Silicon Misiones (2025): memoria institucional provincial de 2025, balance de su propia gestión, sin deduplicación ni seguimiento laboral | Conservar como actividad formativa, con disponibilidad laboral sin acreditar |
| Dificultades empresariales nacionales | Recursos calificados: tercer lugar | OPSSI de CESSI, perspectiva empresarial: encuesta empresarial nacional; expectativas de 2025. La fuente omite el universo específico de esta opinión (Observatorio Permanente de la Industria del Software y Servicios Informáticos, 2025). | Relevar disponibilidad antes de una explotación; conservar el límite regional |
| Marco promocional | Ley N.º 27.506 (2019), modificada por Ley N.º 27.570 (2020) | Congreso de la Nación Argentina, normas nacionales; publicaciones: 10/06/2019 y 26/10/2020, respectivamente | Reservar su aplicación para una eventual explotación |
| Articulación | CESSI y su observatorio; Polo IT Corrientes; Polo IT Chaco; Silicon Misiones | Autodescripciones, consulta: 04/11/2026 (Observatorio Permanente de la Industria del Software y Servicios Informáticos, 2025; Polo IT Chaco, s. f.; Polo IT Corrientes, s. f.; Silicon Misiones, 2025) | Considerar información y vinculación para explotación; ejecutar el proyecto sin depender de esa articulación |

*Tabla 14. Parámetros del sector de los recursos. Fuente: elaboración propia sobre las fuentes citadas.*

### II.5.6 · Lectura preliminar de la rivalidad del sector

La rivalidad sobre OpenCode se concentra en funciones parciales; la combinación de decisión y procedencia queda vacante (Anexo I, A.I.2). Los sustitutos son la revisión manual con comandos nativos y la instrucción al agente de probar el efecto. La entrada o absorción funcional por proveedores de herramientas amenaza el diferencial. OpenCode define el esquema y aporta el evaluador; el desarrollador elige entre alternativas libres. Se conserva la combinación propuesta; las cinco fuerzas se consolidan en IV.3 (Porter, 1980).
