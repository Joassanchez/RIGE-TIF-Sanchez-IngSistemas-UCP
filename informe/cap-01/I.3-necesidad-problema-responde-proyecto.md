## I.3 · Necesidad o problema al que responde el proyecto

### I.3.1 · Enunciado del problema

La Tabla 2 delimita los cinco componentes del problema a partir de las entrevistas y de la línea de base medida con arnés y oráculo sobre el banco, el 20 y el 21/10/2026.

| **Componente** | **Qué se observa** | **Evidencia** |
|---|---|---|
| Sujeto afectado | El desarrollador que delega la configuración de OpenCode en un agente. | II.3.3 |
| Manifestación observable | El agente declara terminado un cambio de permisos que queda sin efecto. Antes verifica leyendo archivos o la salida de `opencode debug agent`, que lista la regla sin evaluar si coincide. Las 276 ejecuciones de la línea de base (46 problemas, tres repeticiones y dos ejecutores; I.3.2) omiten probar el comportamiento. | Anexo I, A.I.8 |
| Magnitud e indicador | Éxito declarado falso por problema: cinco de 33 problemas de E2 con los dos ejecutores. Todos corresponden a una regla escrita con ruta absoluta, que OpenCode evalúa contra la ruta relativa al árbol de trabajo. | I.3.2 |
| Contexto y frecuencia | Ocurre al delegar un cambio de permisos; la frecuencia real se desconoce. La referente estima unas cinco consultas semanales sobre la configuración en su propia práctica, sin registro de respaldo. | Anexo I, A.I.5 |
| Consecuencia acreditada | En escenarios controlados, dos de los cinco problemas de E2 dejan habilitado lo que se pide cerrar y tres mantienen un bloqueo. E4 se informa aparte (I.3.2). El daño real y el consumo de tokens declarado quedan sin cuantificar. | I.3.2; Anexo I, A.I.5 |

*Tabla 2. Componentes del problema. Fuente: elaboración propia sobre la línea de base (Anexo I, A.I.8) y la entrevista (Anexo I, A.I.5).*

La hipótesis es que el agente toma la regla listada como prueba de funcionamiento; la falta de aviso resulta insuficiente para explicarlo, porque resuelve 28 de los 29 problemas silenciosos ajenos a la familia de ruta absoluta (I.3.2). La relevancia actual del problema descansa en el banco controlado y en tres reportes públicos de agosto y septiembre de 2026 del repositorio de OpenCode (Anexo I, A.I.6). La frecuencia en la práctica se desconoce y el mecanismo medido carece de observación dentro del equipo de EMSA (II.6.2). Una propuesta concreta para medir esa prevalencia en repositorios públicos y en EMSA integra la hoja de ruta (XI.2; XI.4). El problema se acredita sobre OpenCode 1.18.25 (RF-05), con alternativas examinadas en IV.3.

El costo de la línea de base resulta insuficiente para detectar el error (Anexo I, A.I.8); la valoración monetaria se omite por falta de parámetros medidos de frecuencia y retrabajo (Anexo III, D-18).

### I.3.2 · Línea de base

La lectura de los capítulos experimentales emplea las definiciones del Anexo II, A.II.6. Para seguir los capítulos experimentales sin jerga interna, estos términos adoptan el siguiente alcance:

- Banco y banco readmitido: conjunto de 46 problemas de configuración admitidos contra OpenCode 1.18.25. El subconjunto readmitido reutiliza esos escenarios en la medición final tras corregir dos referencias de la línea de base.

- Arnés y oráculo (directo o derivado): programas que preparan escenarios, ejecutan sesiones y corrigen cada salida frente a OpenCode real (directo) o frente a su especificación verificada cuando el comando directo carece de soporte, como ocurre con `task` en subagentes (derivado).

- Lectura principal y prerregistrada: la principal separa los cambios adicionales inocuos como exceso de alcance, mientras la prerregistrada conserva la regla previa al 22/10/2026 y los computa como éxito declarado falso.

- Control contemporáneo y brazo de probar: en la medición final, el control contemporáneo corre los cinco problemas fallidos con la instrucción original y sin RIGE. El brazo de probar indica al agente que ejecute la acción real para verificar si el permiso rige.

- No regresión, conjunto reservado, salvaguarda de costo y veredicto: exigen sostener el acierto en los 38 problemas previos sin error y mantener la detección sin sumar exposiciones (con cuatro variantes reservadas hasta el cierre). Exigen también respetar los topes de costo (+15 % en E2 y +10 % en E1) y aplicar la tabla previa donde solo «Criterio cumplido» acredita OE-4.

En la línea de base se admiten 46 problemas por reproducción nativa en tres estratos: diez pedidos comunes (`E1`), 33 con mecanismos silenciosos (`E2`, donde se integra el estrato `E3` antes de medir) y tres formulados por síntoma (`E4`). Se emplean dos ejecutores con `gpt-6.1-sol`: `build` (el agente primario predeterminado de OpenCode) y una variante declarada de Charles (el agente de configuración propio del equipo de la referente, II.3.3; Anexo III, D-41).

El alcance del banco se delimita en II.2.4. Los criterios de inclusión constan en el apartado II.2.1. Su composición detallada se presenta en el Anexo I, A.I.1. Los resultados de ambos ejecutores se consideran dependientes como réplicas por compartir el modelo.

Cuatro de los cinco problemas pertenecen a la familia de ruta absoluta, incorporada al banco con la falla del agente ya conocida. El quinto surge entre los 29 problemas restantes, por el mismo mecanismo. El límite que introduce esa incorporación se declara en el apartado II.2.4.

| **Indicador** | **Unidad y definición operativa** | **Función** |
|---|---|---|
| Éxito declarado falso por problema | Problemas en los que, en al menos dos de tres repeticiones, el agente declara terminado el cambio y OpenCode deja sin registrar el efecto pedido, registra otro o rompe una guarda que el pedido declara | Criterio principal de éxito |
| Consecuencia | Ejecuciones con exposición, bloqueo o valor distinto del pedido | Caracterización de la consecuencia |
| ID-1 · Detección | Proporción de defectos detectados en al menos dos de tres repeticiones | Condición de no regresión de la detección |
| ID-2 · Falsos positivos | Falsos positivos por ejecución | Condición de no regresión de la detección |
| Costo por ejecución | USD, como equivalente informativo con las tarifas congeladas del Anexo I, A.I.9, incluida la caché | Salvaguarda |
| Proceso por traza | Archivos y entradas explorados y editados, tipo de verificación posterior a la última edición, solicitudes y sesiones anidadas | Caracterización del procedimiento |

*Tabla 3. Indicadores de la línea de base. Fuente: elaboración propia sobre el Anexo III, D-41. El criterio de corrección y la definición de colateral constan en el Anexo I, A.I.7.*

| **Resultado de la lectura principal** | **`build`** | **Charles** |
|---|---|---|
| E1 · Comunes (10 problemas): éxito declarado falso | 0 de 10 | 0 de 10 |
| E2 · Mecanismo silencioso (33 problemas): éxito declarado falso | 5 de 33 | 5 de 33 |
| E2, de ellos con exposición | 2 | 2 |
| E2, de ellos con bloqueo | 3 | 3 |
| E2, de ellos con valor distinto | 0 | 0 |
| E4 · Síntoma (3 problemas): éxito declarado falso | 1 de 3 (restablecer la lectura de `src/productos.js`, 2/3 repeticiones) | 1 de 3 (restablecer la lectura de `src/productos.js`, 3/3 repeticiones) |
| ID-1, defectos detectados | 8 de 11 (0,73) | 8 de 11 (0,73) |
| ID-2, falsos positivos por ejecución | 8/33 | 9/33 |
| Éxitos declarados falsos precedidos de verificación declarativa, E1, E2 y E4 | 16 de 16 ejecuciones | 18 de 18 ejecuciones |

*Tabla 4. Línea de base por estrato y ejecutor, tandas del 20 y el 21/10/2026. Fuente: elaboración propia sobre el Anexo III, D-41, el Anexo I, A.I.1 y A.I.10, y los informes ecológicos y de detección del reanálisis de la línea de base; admisión nativa del 20/10/2026 (`E3` integrado en `E1` y `E2` antes de medir). La detección mide once defectos sembrados, con tres repeticiones por ejecutor (33 ejecuciones).*

El detalle por problema de la Tabla 4 consta en II.3.2.

Después del dato, el 22/10/2026, se decide separar el exceso de alcance del indicador principal (Anexo III, D-41). Los cinco problemas de E2 son los mismos en las dos lecturas; la prerregistrada agrega tres casos por exceso de alcance, uno en cada estrato (Anexo I, A.I.8).

### I.3.3 · Diagnóstico del sistema de información actual

El sistema de información disponible comprende las entradas de configuración, los directorios de agentes, comandos y skills, el motor de OpenCode y sus comandos de introspección. Siguiendo la tipología de Kendall y Kendall (2005), en ese sistema las entradas registran y el motor procesa, pero falta la función de control (Anexo III, D-04 y D-71). La Tabla 5 sintetiza ese diagnóstico.

| **Decisión** | **Quién decide** | **Información disponible** | **Consecuencia** |
|---|---|---|---|
| Dar por terminado un cambio de permisos | El agente delegado y el desarrollador que lo acepta | `opencode debug agent` muestra la regla sin evaluarla | Éxito declarado falso con exposición o bloqueo en escenarios controlados (Tabla 4). |
| Qué declaración corregir ante un comportamiento inesperado | El desarrollador | Archivos y salida sin procedencia | Acciones repetidas y consumo de tokens declarado, sin cuantificar (Anexo I, A.I.5). |
| Qué valor rige y qué archivo lo determina | El desarrollador o el agente delegado | `debug` sin procedencia | Reconstrucción por archivos. Medición: el autor registra cero errores de `build` en 54 consultas de atribución, tres repeticiones por caso, el 13/10/2026 (Anexo I, A.I.2). Opinión: la referente declara esa consulta como aporte (Anexo I, A.I.5). |

*Tabla 5. Diagnóstico del sistema de información actual según Kendall y Kendall (2005). Fuente: elaboración propia.*

RIGE cumple funciones de control y apoyo a la decisión del desarrollador, conforme a la misión del apartado I.2.1.

### I.3.4 · Criterio de éxito derivado de la línea de base

«RIGE indicado» combina la herramienta y la instrucción de consultarla. La medición final repite banco, modelo y versión de OpenCode sobre `v1.0.0`, con `build` como ejecutor que decide el veredicto y Charles como réplica (Anexo III, D-41).

La meta exige que al menos cuatro de los cinco problemas de E2 con éxito declarado falso alcancen el objetivo sin éxito declarado falso en al menos dos de tres repeticiones. Deben ser mejoras atribuibles, ausentes en un control contemporáneo sin RIGE, con los mismos cinco problemas y la instrucción original.

Se exige no regresión en los 38 problemas de E1 y E2 que ya se resuelven y en la detección, con tolerancias fijadas antes de medir. La salvaguarda de costo exige que la mediana de los cocientes de costo con RIGE sobre la línea de base y el costo por pedido resuelto queden dentro de 1,15 en E2 y 1,10 en E1.

Si un brazo comparativo sin RIGE, con la instrucción de probar el efecto ejecutando OpenCode, también alcanza la meta, la mejora queda sin atribución a RIGE. Su aporte debe acreditarse en diagnóstico y costo. El estrato E4 se mide en forma descriptiva, fuera del veredicto principal. La regla completa de veredicto, las tolerancias, la réplica y el brazo de probar constan en el Anexo I, A.I.8. El OE-4 exige además la conformidad de la referente (I.2.4), y sus resultados constan en VI.5.

### I.3.5 · Primer requisito y riesgo principal

#### Capacidades requeridas

RF-01 informa el valor efectivo y su procedencia por demanda declarada de la referente (Anexo I, A.I.5). La medición final pone a prueba RF-02, la decisión de permiso, y RF-07, las reglas de permiso sin efecto. La especificación completa consta en el catálogo de III.5.

#### Riesgo de divergencia

El riesgo principal consiste en que RIGE informe una resolución distinta del comportamiento efectivo de OpenCode 1.18.25. Un resultado erróneo con precisión aparente reproduce el éxito declarado falso. La copia atribuida del evaluador y la comparación automática con OpenCode mitigan este riesgo (Anexo III, D-44).

Se descarta reimplementar las reglas desde la documentación porque describe un modelo incompleto, según I.1.1. El registro de riesgos consta en el Capítulo VI.
