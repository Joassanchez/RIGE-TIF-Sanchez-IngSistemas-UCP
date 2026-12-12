## I.2 · Misión, visión y objetivos del proyecto

### I.2.1 · Misión del proyecto

El proyecto desarrolla RIGE, una plataforma local de solo lectura para consultar el valor efectivo de la configuración de OpenCode 1.18.25 y su procedencia. Se dirige al desarrollador que utiliza herramientas de programación basadas en agentes y configura su propio entorno de trabajo, y al agente en el que delega esa tarea. Ante un cambio de configuración, el desarrollador o el agente verifican mediante RIGE la decisión resultante y los defectos de configuración antes de dar el cambio por hecho, dentro del alcance declarado (apartado I.6.5).

### I.2.2 · Visión del proyecto

En un horizonte de dos años desde su puesta en marcha, se aspira a que los cambios de configuración delegados en agentes se verifiquen antes de darlos por hechos. RIGE se proyecta como punto habitual de consulta del estado efectivo del ecosistema de configuración de la programación agéntica, con cobertura de las herramientas de mayor adopción. La ampliación comprende las capacidades diferidas, entre ellas la representación de las relaciones entre los elementos del ecosistema (apartado III.4).

### I.2.3 · Objetivo general

Desarrollar RIGE para resolver el estado efectivo de la configuración de OpenCode 1.18.25, explicar la decisión de permiso y detectar declaraciones sin efecto, sin fallas sobre el conjunto de aceptación de `v1.0.0`. Alcanzar antes de la defensa el veredicto «Criterio cumplido» de la medición final, con la conformidad de la referente (apartado I.3.4).

### I.2.4 · Objetivos específicos

El objetivo general se descompone en cuatro objetivos específicos, identificados mediante los códigos OE-1 a OE-4 que utiliza el resto del informe. Los tres primeros se verifican mediante conjuntos de prueba propios. El OE-4 mide el resultado conjunto sobre la versión que cumple OE-1 a OE-3; cada objetivo se evalúa por separado. Los tres primeros se verifican por ambas interfaces.

La aceptación de OE-1 a OE-3 exige cero fallas y cobertura completa sobre el conjunto de aceptación de la versión medida `v1.0.0`. Este conjunto versionado de escenarios y defectos sembrados rechaza retiros y modificaciones que reduzcan sus comprobaciones sin causa documentada (Anexo III, D-64). La Tabla 1 detalla cada objetivo con su indicador, plazo y sustento.

| **Cód.** | **Objetivo específico** | **Indicador de verificación** | **Plazo** | **Sustento** |
|----------|-------------------------|-------------------------------|-----------|--------------|
| OE-1 | Resolver: determinar valor efectivo por agente, procedencia, desplazadas, implícitos y localización | Coincidencia de 100 % con `opencode debug agent` (D-02) y con la referencia por escenario; ambas interfaces; RF-01 (A.III.6) | 14/11/2026 (`v1.0.0`) | Consulta del valor efectivo y su procedencia (I.3.5; RF-01) |
| OE-2 | Explicar: determinar decisión de permiso por agente y acción, cadena aplicada y regla determinante | Coincidencia de 100 % con OpenCode 1.18.25 dentro de III.4, regla determinante y cadena por ambas interfaces; RF-02 (A.III.6) | 14/11/2026 (`v1.0.0`) | Decisión efectiva frente a supuesta (I.3.1; RF-02) |
| OE-3 | Verificar: detectar seis tipos de hallazgo con cero falsos positivos | Detección total de los defectos sembrados de RF-07 sin falsos positivos, por ambas interfaces (A.III.6) | 14/11/2026 (`v1.0.0`) | Declaraciones sin efecto y sin aviso (I.3.1; RF-07) |
| OE-4 | Validar: medir el efecto con agentes (`build` decide; Charles como réplica) y recoger conformidad | Veredicto «Criterio cumplido» (I.3.4) y conformidad de la referente sobre `v1.0.0` y resultados, informados por separado | Cierre, antes de la defensa | Éxito declarado falso (I.3.1) y criterio de línea de base (I.3.4) |

*Tabla 1. Objetivos específicos del proyecto, con indicador de verificación, plazo planificado y correspondencia con el problema y su sustento. Fuente: elaboración propia.*

El grado de cumplimiento efectivo de cada objetivo se informa en VI.5.
