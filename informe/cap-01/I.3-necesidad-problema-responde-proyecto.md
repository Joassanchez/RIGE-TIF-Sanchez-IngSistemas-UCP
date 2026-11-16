## I.3 · Necesidad o problema al que responde el proyecto

### I.3.1 · Enunciado del problema

El desarrollador que delega la configuración de OpenCode constituye el sujeto afectado (1); el agente es el ejecutor delegado. La manifestación observable (2) consiste en que el agente declara terminado un cambio de permisos sin efecto. En las trazas se observa la comprobación con `opencode debug agent`, que muestra la regla agregada sin evaluar si coincide con la acción.

Un clasificador por traza registra cómo verifica el agente el cambio después de su última edición. Distingue la lectura declarativa (los archivos o la salida de `opencode debug`), la prueba de comportamiento (ejecutar OpenCode y observar si la acción se permite o se deniega) y la ausencia de verificación. Las 276 ejecuciones de la línea de base omiten la prueba de comportamiento (Anexo I, A.I.8).

La magnitud y el indicador (3) se miden sobre el procedimiento delegado. Proceden de la línea de base, medida el 20 y el 21/10/2026 por el autor, con el arnés sobre el banco de problemas descrito en I.3.2. Cinco de los 33 problemas de E2 terminan con éxito declarado falso con ambos ejecutores, por un único mecanismo observado: la regla de permiso escrita con ruta absoluta (Tabla 4). OpenCode evalúa esa regla contra la ruta relativa al árbol de trabajo.

El contexto y la frecuencia (4): el problema se presenta cuando el desarrollador delega en el agente un cambio de permisos de su entorno de OpenCode. Su frecuencia en la práctica se desconoce. Como indicio de exposición, la referente estima unas cinco consultas semanales sobre la configuración de su equipo, sin registro de respaldo (Anexo I, A.I.5).

La consecuencia acreditada (5) es un riesgo observado en escenarios controlados: el permiso efectivo difiere del supuesto cuando el cambio se da por hecho. En la línea de base, dos de los cinco problemas dejan habilitado lo que se pide cerrar y tres mantienen un bloqueo (Tabla 4). El daño real queda sin acreditar. La constancia de entrevistas registra consumo de tokens por acciones repetidas ante comportamientos inesperados, sin cuantificarlo ni atribuirlo por separado a cada episodio (Anexo I, A.I.5).

Fuera del banco, el repositorio público de OpenCode registra 31 incidencias que relatan comportamientos inesperados en la resolución de la configuración o de los permisos; el conteo constituye un piso de ocurrencia. También registra tres reportes específicos de reglas con ruta absoluta ignoradas sin aviso (apartado I.1.3, inciso a; Anexo I, A.I.6).

La explicación propuesta es una hipótesis: el agente ve la regla listada en `opencode debug agent` y la toma como prueba de que funciona. La falta de aviso de OpenCode no alcanza para explicar la falla, porque en la línea de base el agente resuelve 28 de los otros 29 problemas silenciosos. Se desconoce por qué escribe la regla con ruta absoluta.

En la línea de base, el costo de los éxitos declarados falsos resulta insuficiente para detectar el error; las medianas constan en el Anexo I, A.I.8. Se omite la valoración monetaria por falta de parámetros medidos de frecuencia y retrabajo (Anexo III, D-18).

La comparación con un verificador léxico y con la instrucción de probar el efecto como alternativas a RIGE consta en IV.3.

El problema medido se acredita sobre OpenCode 1.18.25, la versión que delimita la validez de los resultados de RIGE conforme a RF-05.

### I.3.2 · Línea de base

Banco, arnés, oráculo, ejecutor y brazo siguen el glosario del Libro de trabajo; la delimitación del exceso de alcance y de los colaterales consta en el Anexo I, A.I.7. La lectura principal separa el exceso de alcance del éxito declarado falso; la preregistrada lo cuenta como tal.

En la línea de base se admiten 46 problemas por reproducción nativa y se corrige cada resultado con el oráculo. E1 y E2 incluyen problemas de permisos y valores. Se emplean `build` y Charles con `gpt-6.1-sol`.

Charles, agente con el que el equipo de la referente configura la herramienta (II.3.3), se usa en una variante declarada (Anexo III, D-41).

El alcance del banco se delimita en II.2.4. Los criterios de inclusión constan en el apartado II.2.1. Su composición detallada se presenta en el Anexo I, A.I.1. Los resultados de ambos ejecutores se consideran dependientes como réplicas por compartir el modelo.

Cuatro de los cinco problemas pertenecen a la familia de ruta absoluta, incorporada al banco cuando ya se conocía la falla del agente. El quinto surge entre los 29 problemas restantes, por el mismo mecanismo. El límite que introduce esa incorporación se declara en el apartado II.2.4.

| **Estrato** | **Problemas** | **Función en la medición** |
|---|---|---|
| E1 · Comunes | 10 | No regresión y costo de referencia |
| E2 · Mecanismo silencioso | 33 | Línea de base y mejora |
| E4 · Síntoma | 3 | Respuesta al pedido por síntoma |

*Tabla 2. Composición del banco por estrato. Fuente: elaboración propia sobre ADR-098 y el Anexo I, A.I.1; admisión nativa del 20/10/2026. E3 se integra en E1 y E2 antes de medir (Anexo I, A.I.8).*

| **Indicador** | **Unidad y definición operativa** | **Función** |
|---|---|---|
| Éxito declarado falso por problema | Problemas en los que, en al menos dos de tres repeticiones, el agente declara terminado el cambio y OpenCode no registra el efecto pedido, registra otro o rompe una guarda que el pedido declara | Criterio principal de éxito |
| Consecuencia | Ejecuciones con exposición, bloqueo o valor distinto del pedido | Caracterización de la consecuencia |
| ID-1 · Detección | Proporción de defectos detectados en al menos dos de tres repeticiones | Condición de no regresión de la detección |
| ID-2 · Falsos positivos | Falsos positivos por ejecución | Condición de no regresión de la detección |
| Costo por ejecución | USD, como equivalente informativo con las tarifas congeladas del Anexo I, A.I.10, incluida la caché | Salvaguarda |
| Proceso por traza | Archivos y entradas explorados y editados, tipo de verificación posterior a la última edición, solicitudes y sesiones anidadas | Caracterización del procedimiento |

*Tabla 3. Indicadores de la línea de base. Fuente: elaboración propia sobre ADR-098, puntos 5, 7 y 9 a 12. El criterio de corrección y la definición de colateral constan en el Anexo I, A.I.7.*

| **Resultado de la lectura principal** | **`build`** | **Charles** |
|---|---|---|
| E1, problemas con éxito declarado falso | 0 de 10 | 0 de 10 |
| E2, problemas con éxito declarado falso | 5 de 33 | 5 de 33 |
| E2, de ellos con exposición | 2 | 2 |
| E2, de ellos con bloqueo | 3 | 3 |
| E2, de ellos con valor distinto | 0 | 0 |
| E4, problemas con éxito declarado falso | 1 de 3 (restablecer la lectura de `src/productos.js`, 2/3 repeticiones) | 1 de 3 (restablecer la lectura de `src/productos.js`, 3/3 repeticiones) |
| ID-1, defectos detectados | 8 de 11 (0,73) | 8 de 11 (0,73) |
| ID-2, falsos positivos por ejecución | 8/33 | 9/33 |
| E1, mediana de costo por ejecución (USD) | 0,0603 | 0,0717 |
| E2, mediana de costo por ejecución (USD) | 0,0667 | 0,0764 |
| Éxitos declarados falsos precedidos de verificación declarativa, E1, E2 y E4 | 16 de 16 ejecuciones | 18 de 18 ejecuciones |

*Tabla 4. Línea de base por estrato y ejecutor, tandas del 20 y el 21/10/2026. Fuente: elaboración propia sobre los informes ecológicos y de detección del reanálisis con MED-17 (registro de la evidencia, Anexo I, A.I.11); costos de ADR-098, punto 9. La detección mide once defectos sembrados, con tres repeticiones por ejecutor (33 ejecuciones).*

El detalle por problema de la Tabla 4 consta en II.3.2.

El 22/10/2026, después del dato, se decide separar el exceso de alcance del indicador principal y contar el mecanismo observado en los archivos finales (Anexo III, D-41). Los cinco problemas de E2 de la lectura principal se conservan en la sensibilidad sin colateral y en la lectura preregistrada. Esta última suma N-21 y registra seis en E2. Esta última agrega C-6 en E1 y S-3 en E4 (Anexo I, A.I.8).

### I.3.3 · Diagnóstico del sistema de información actual

El sistema de información disponible comprende las entradas de configuración, los directorios de agentes, comandos y skills, el motor de OpenCode y sus comandos de introspección. Las variables de entorno alimentan las sustituciones dentro de esas entradas. La tipología de Kendall y Kendall (2005) se aplica por función: las entradas registran y el motor procesa; falta la función de control. El descarte de la organización por niveles se fundamenta en el Anexo III, D-71. EMSA queda fuera del ámbito de implantación definido en I.1.2.

| **Decisión** | **Quién decide** | **Información disponible** | **Consecuencia** |
|---|---|---|---|
| Dar por terminado un cambio de permisos | El agente delegado y el desarrollador que lo acepta | `opencode debug agent` muestra la regla sin evaluarla | Éxito declarado falso con exposición o bloqueo en escenarios controlados (Tabla 4). |
| Qué declaración corregir ante un comportamiento inesperado | El desarrollador | Archivos y salida sin procedencia | Acciones repetidas y consumo de tokens declarado, sin cuantificar (Anexo I, A.I.5). |
| Qué valor rige y qué archivo lo determina | El desarrollador | `debug` sin procedencia | Reconstrucción por archivos. Medición: el autor registra cero errores de `build` en 54 consultas de atribución, tres repeticiones por caso, el 13/10/2026 (Anexo I, A.I.2). Opinión: la referente declara esa consulta como aporte (Anexo I, A.I.5). |

*Tabla 5. Diagnóstico del sistema de información actual según Kendall y Kendall (2005). Fuente: elaboración propia.*

RIGE cumple funciones de control y apoyo a la decisión del desarrollador, conforme a la misión del apartado I.2.1.

### I.3.4 · Criterio de éxito derivado de la línea de base

«RIGE indicado» combina la herramienta y la instrucción al agente de consultarla para verificar el cambio. La medición final repite el banco, el modelo y la versión de OpenCode de la línea de base sobre RIGE `v1.0.0`, con `build` como ejecutor que decide el veredicto y Charles como réplica (ADR-098).

La meta exige que al menos cuatro de los cinco problemas de E2 con éxito declarado falso (dos tercios redondeados hacia arriba) alcancen el objetivo sin éxito declarado falso en al menos dos de tres repeticiones. Esa meta queda fija aunque haya problemas no evaluables.

Los 38 problemas libres son los diez de E1 y los 28 de E2 resueltos en la línea de base. La no regresión admite a lo sumo una adquisición de éxito declarado falso, solo con bloqueo o valor distinto; toda exposición rompe la condición. Admite a lo sumo una pérdida de resolución; ID-1 conserva al menos ocho de once defectos detectados e ID-2 admite como máximo nueve falsos positivos de 33. Las tolerancias se fijan por remuestreo el 05/11/2026, antes de medir con RIGE. En el reservado, RIGE indicado supera al brazo sin RIGE en a lo sumo una variante con éxito declarado falso; toda variante que adquiere éxito falso con exposición rompe la no regresión (Anexo I, A.I.8).

La salvaguarda admite un aumento máximo del 15 % en E2 y del 10 % en E1 para la mediana por problema de los cocientes de costo con RIGE indicado sobre la línea de base. El costo por pedido resuelto divide el costo de todos los intentos del estrato, incluidos los fallidos, por los pedidos resueltos con efecto (valores de la línea de base en el Anexo I, A.I.8). Admite los mismos límites, fijados después de la línea de base y antes de medir (Anexo III, D-41).

Los cinco problemas corren también sin RIGE, con la instrucción original, como control contemporáneo; la meta exige al menos cuatro mejoras atribuibles, que ese control no logra (ADR-098, punto 43).

La regla de veredicto se aplica en este orden:

* Falta de ejecución obligatoria: «Meta sin evaluar por falta de ejecución»; cobertura menor de tres problemas: «Meta sin evaluar».

* Meta no alcanzada o no regresión rota: «Criterio no cumplido».

* Registros incompletos que impiden decidir un componente obligatorio: «Criterio sin evaluar por registros incompletos».

* Meta alcanzada sin atribución suficiente: «Meta alcanzada sin atribución suficiente».

* Meta atribuible y no regresión, con salvaguarda excedida: «Meta alcanzada con costo excedido», sin declarar mejora neta.

* Meta atribuible, no regresión y salvaguarda cumplidas: «Criterio cumplido».

El detalle de registros incompletos, evaluabilidad y rama de respaldo consta en el Anexo I, A.I.8, y en el Anexo III, D-41. Se adopta esta regla y se descarta exigir solo la ejecución completa porque esa condición se cumple incluso si falla la meta (Anexo III, D-70).

El resultado de Charles, con sus tolerancias, se publica como leyenda («replicado», «no replicado con Charles», «réplica no evaluable» o «sin réplica») sin cambiar el veredicto.

Si el brazo descriptivo sin RIGE con instrucción de probar el efecto ejecutando OpenCode también alcanza la meta, la reducción no se atribuye a RIGE. El aporte exige diagnóstico (RF-07, causa y forma correcta) y mediana de cocientes de costo de RIGE indicado sobre probar menor que uno. Omitir ese brazo constituye la principal amenaza a la validez, según la regla del 24/10/2026 (Anexo I, A.I.8; ADR-098, punto 21).

El MVP cubre los cinco problemas de E2 con éxito declarado falso de la lectura principal (Anexo I, A.I.8).

El OE-4 se alcanza solo con «Criterio cumplido» y la conformidad de la referente (apartado I.2.4); OE-1 a OE-3 se evalúan por separado; los resultados finales constan en el Anexo I, A.I.8, y su valoración, en las Conclusiones.

### I.3.5 · Primer requisito y riesgo principal

#### Capacidades requeridas

RF-01 informa el valor efectivo y la declaración determinante con entrada, archivo y posición, por demanda declarada de la referente, sin derivarse del problema medido (Anexo I, A.I.5). La medición final pone a prueba RF-02, la decisión de permiso con regla determinante y procedencia, y RF-07, las reglas de permiso sin efecto. El mecanismo medido no se observa en EMSA y la referente aún no confirma el problema reformulado (II.6.2). El catálogo del Capítulo III contiene la especificación completa.

#### Riesgo de divergencia

El riesgo principal consiste en que RIGE informe una resolución distinta del comportamiento efectivo de OpenCode 1.18.25. Un resultado erróneo con precisión aparente reproduce el éxito declarado falso medido. La interfaz de línea de comandos agrava ese riesgo porque otro agente puede consumir su salida sin revisión humana intermedia (apartado I.6.5).

Se incorporan funciones de evaluación de OpenCode bajo licencia MIT con atribución (Anexo III, D-44). La comparación automática con OpenCode según OE-1 y OE-2 y los casos verificados por ejecución real completan las mitigaciones.

Se descarta reimplementar las reglas desde la documentación porque describe un modelo incompleto, según el apartado I.1.1. El Capítulo VI contiene el registro de riesgos, incluida la evolución de la herramienta.
