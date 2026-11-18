## I.2 · Misión, visión y objetivos del proyecto

### I.2.1 · Misión del proyecto

El proyecto desarrolla RIGE, una plataforma local de solo lectura para consultar el valor efectivo de la configuración de OpenCode 1.18.25 y su procedencia. Se dirige al desarrollador que utiliza herramientas de programación basadas en agentes y configura su propio entorno de trabajo, y al agente en el que delega esa tarea. Ante un cambio de configuración, el desarrollador o el agente verifican mediante RIGE la decisión resultante y los defectos de configuración antes de dar el cambio por hecho, dentro del alcance declarado (apartado I.6.5).

### I.2.2 · Visión del proyecto

En un horizonte de dos años desde su puesta en marcha, se aspira a que los cambios de configuración delegados en agentes se verifiquen antes de darlos por hechos. RIGE se proyecta como punto habitual de consulta del estado efectivo del ecosistema de configuración de la programación agéntica, con cobertura de las herramientas de mayor adopción. La ampliación comprende las capacidades diferidas, entre ellas la representación de las relaciones entre los elementos del ecosistema (apartado III.4).

### I.2.3 · Objetivo general

Desarrollar RIGE para resolver el estado efectivo de la configuración de OpenCode 1.18.25, explicar la decisión de permiso y detectar declaraciones sin efecto, sin fallas sobre el conjunto de aceptación de `v1.0.0`. Alcanzar antes de la defensa el veredicto «Criterio cumplido» de la medición final, con la conformidad de la referente (apartado I.3.4).

### I.2.4 · Objetivos específicos

El objetivo general se descompone en cuatro objetivos específicos, identificados mediante los códigos OE-1 a OE-4 que utiliza el resto del informe. Los tres primeros se verifican mediante conjuntos de prueba propios. El OE-4 mide el resultado conjunto sobre la versión que cumple OE-1 a OE-3; cada objetivo se evalúa por separado. Los tres primeros se verifican por ambas interfaces.

La aceptación de OE-1 a OE-3 exige cero fallas y cobertura completa sobre el conjunto de aceptación de la versión final `v1.0.0`. Este conjunto versionado de escenarios y defectos sembrados rechaza retiros y modificaciones que reduzcan sus comprobaciones sin causa documentada (Anexo III, D-64).

| **Cód.** | **Objetivo específico** | **Indicador de verificación** | **Plazo** | **Componente del problema y sustento** |
|----------|-------------------------|-------------------------------|-----------|---------------------------------------|
| OE-1 | **Resolver.** Determinar el valor efectivo de cada clave de configuración de cada agente sobre las entradas ejercitables, tanto si lo declara el usuario como si lo incorpora la herramienta. Informar su procedencia, las declaraciones desplazadas o la indicación de valor implícito y la localización de la declaración determinante en su archivo de origen. | Sobre los escenarios del conjunto de aceptación, el valor efectivo por agente coincide en el 100 % de los casos con `opencode debug agent`, que resuelve por agente (Anexo III, D-02). La procedencia y las declaraciones desplazadas se verifican contra la referencia esperada de cada escenario. Cada valor informa su procedencia o su carácter implícito. La localización identifica el archivo y la línea de la declaración o la variable de entorno o la sustitución de archivo, según corresponda. Ambas interfaces informan el mismo resultado. La cobertura comprende los criterios de aceptación de RF-01 (Anexo III, A.III.6). | 14/11/2026, versión final `v1.0.0` | Consulta del valor efectivo y su procedencia (I.3.5, RF-01). |
| OE-2 | **Explicar.** Determinar la decisión de permiso para un agente y una acción, junto con la cadena de reglas aplicada y la regla determinante. | En los escenarios del conjunto de aceptación, la decisión coincide con la que toma OpenCode 1.18.25 en el 100 % de los casos dentro del alcance declarado en III.4. Se identifica la regla determinante, con su entrada, archivo y línea cuando es una declaración o con su carácter nativo, y la cadena de reglas aplicada. Ambas interfaces informan el mismo resultado. La cobertura comprende los criterios de aceptación de RF-02 (Anexo III, A.III.6). | 14/11/2026, versión final `v1.0.0` | Decisión de permiso y diferencia entre el permiso efectivo y el supuesto (I.3.1). Sustento: RF-02. |
| OE-3 | **Verificar.** Detectar referencias no resueltas, reglas de permiso sin efecto, elementos sin uso, sustituciones sin valor, entradas ilegibles y entradas descartadas sin error visible, con cero falsos positivos. | Sobre el entorno del conjunto de aceptación, con defectos sembrados de los seis tipos de RF-07 y controles correctos, se detecta la totalidad de los defectos con cero falsos positivos, por ambas interfaces. La cobertura comprende los criterios de aceptación de RF-07 (Anexo III, A.III.6). | 14/11/2026, versión final `v1.0.0` | Declaraciones sin efecto que quedan sin aviso (I.3.1). Sustento: RF-07. |
| OE-4 | **Validar.** Comprobar el resultado conjunto de RIGE mediante la medición final con agentes sobre el mismo banco, modelo y versión de OpenCode que la línea de base. Utilizar `build` como ejecutor que decide el veredicto y Charles como réplica. Alcanzar el veredicto «Criterio cumplido» del apartado I.3.4 y obtener la constancia de conformidad de la referente sobre la versión final `v1.0.0` y el resultado de la medición. | El OE-4 se alcanza solo con el veredicto «Criterio cumplido» de I.3.4 y la constancia de conformidad de la referente sobre `v1.0.0` y el resultado. Ambos se informan por separado. | Fase de cierre, antes de la defensa | Magnitud del éxito declarado falso (I.3.1). Criterio de éxito derivado de la línea de base (I.3.4). |

*Tabla 1. Objetivos específicos del proyecto, con indicador de verificación, plazo planificado y correspondencia con el problema y su sustento. Fuente: elaboración propia.*

El grado de cumplimiento efectivo de cada objetivo se informa en VI.5 y en las Conclusiones.
