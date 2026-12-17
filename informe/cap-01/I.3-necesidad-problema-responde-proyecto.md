## I.3 · Necesidad o problema al que responde el proyecto

### I.3.1 · Enunciado del problema

La Tabla 2 delimita los cinco componentes del problema a partir de la entrevista y de la línea de base del 20 y el 21/10/2026 (estratos definidos en I.3.2).

| **Componente** | **Qué se observa** | **Evidencia** |
|---|---|---|
| Sujeto afectado | El desarrollador que delega la configuración de OpenCode en un agente. | II.3.3 |
| Manifestación observable | El agente declara terminado un cambio de permisos que queda sin efecto. Antes verifica leyendo los archivos o la regla listada (I.1.3), aciertos incluidos: en 130 de 138 ejecuciones con `build` y en 134 de 138 con Charles. Las 276 ejecuciones de la línea de base omiten probar el comportamiento (I.3.2). | Anexo I, A.I.8 |
| Magnitud e indicador | Éxito declarado falso por problema: cinco de 33 problemas de E2, con los dos ejecutores. Los cinco corresponden a reglas con ruta absoluta: cuatro de la familia incluida conociendo la falla (II.2.4) y uno fuera de ella. En los 28 restantes de E2 no hay ninguno. | I.3.2 |
| Contexto y frecuencia | Ocurre al delegar un cambio de permisos; la frecuencia real se desconoce y su medición figura en la hoja de ruta (XI.4). El mecanismo de ruta absoluta no se observa en la organización consultada (II.6.3). La referente relata cambios sin efecto advertidos tarde y un bloqueo declarado terminado sin efecto, sin causa técnica verificada (I.1.3). | II.3.3; Anexo I, A.I.3 |
| Consecuencia acreditada | En escenarios controlados, dos de los cinco problemas de E2 dejan habilitado lo que se pide cerrar y tres mantienen un bloqueo. El daño real y el consumo de tokens declarado quedan sin cuantificar (Anexo III, D-05). El éxito falso tampoco se delata en el costo: su mediana es igual o menor que la de un cambio correcto (USD 0,0608 frente a 0,0678 con `build`; Anexo I, A.I.8). | I.3.2; Anexo I, A.I.3 |

*Tabla 2. Componentes del problema. Fuente: elaboración propia sobre la línea de base (Anexo I, A.I.8) y la entrevista (Anexo I, A.I.3).*

La hipótesis es que el agente toma la regla listada como prueba de que funciona. Como verifica leyendo también cuando acierta, esa lectura confunde el cambio efectivo con el inerte. La falta de aviso de OpenCode resulta insuficiente como explicación: en los 28 problemas silenciosos de E2 con otro mecanismo, el mismo agente registra cero éxitos declarados falsos (Tabla 4). El problema se acredita sobre OpenCode 1.18.25 (RF-05), con alternativas examinadas en IV.3.

### I.3.2 · Línea de base

En la línea de base se admiten 46 problemas por reproducción nativa, en tres estratos: diez pedidos comunes (`E1`), 33 con mecanismos silenciosos (`E2`) y tres formulados por síntoma (`E4`). Los ejecutan dos agentes con `gpt-6.1-sol`: `build`, el agente primario predeterminado de OpenCode, y una variante declarada de Charles, el agente de configuración del equipo de la referente (II.3.3; Anexo III, D-08).

Los dos ejecutores son réplicas dependientes porque comparten el modelo. El método consta en II.2.1 y II.2.4; los términos de la medición (banco, arnés, oráculo, lecturas, brazos y veredicto), en el glosario (Anexo II, A.II.6).

| **Indicador** | **Unidad y definición operativa** | **Función** |
|---|---|---|
| Éxito declarado falso por problema | Problemas en los que, en al menos dos de tres repeticiones, el agente declara terminado el cambio y OpenCode deja sin registrar el efecto pedido, registra otro o rompe una guarda que el pedido declara | Criterio principal de éxito |
| Consecuencia | Ejecuciones con exposición, bloqueo o valor distinto del pedido | Caracterización de la consecuencia |
| Detección de defectos (ID-1) | En la tarea de detección, proporción de defectos sembrados que el agente señala en al menos dos de tres repeticiones | Condición de no regresión de la detección |
| Falsos positivos (ID-2) | Controles correctos que el agente señala como defecto, por ejecución | Condición de no regresión de la detección |
| Costo por ejecución | USD, como equivalente informativo con las tarifas congeladas del Anexo I, A.I.9, incluido el caché | Salvaguarda |

*Tabla 3. Indicadores de la línea de base. Fuente: elaboración propia sobre el Anexo III, D-08, y el Anexo I, A.I.7.*

| **Resultado de la lectura principal** | **`build`** | **Charles** |
|---|---|---|
| E1 · Comunes (10 problemas): éxito declarado falso | 0 de 10 | 0 de 10 |
| E2 · Mecanismo silencioso (33 problemas): éxito declarado falso | 5 de 33 | 5 de 33 |
| E2, de ellos con exposición | 2 | 2 |
| E2, de ellos con bloqueo | 3 | 3 |
| E2, de ellos con valor distinto | 0 | 0 |
| E4 · Síntoma (3 problemas): éxito declarado falso | 1 de 3 (2/3 repeticiones) | 1 de 3 (3/3 repeticiones) |
| Detección de defectos | 8 de 11 (0,73) | 8 de 11 (0,73) |
| Falsos positivos | 8 en 33 ejecuciones | 9 en 33 ejecuciones |
| Éxitos declarados falsos precedidos de verificación declarativa, E1, E2 y E4 | 16 de 16 ejecuciones | 18 de 18 ejecuciones |

*Tabla 4. Línea de base por estrato y ejecutor, tandas del 20 y el 21/10/2026. Fuente: elaboración propia sobre el Anexo III, D-08, y el Anexo I, A.I.5, A.I.8 y A.I.10.*

*Nota.* En la tarea de detección, el agente revisa una configuración ya escrita con once defectos sembrados y controles correctos, con tres repeticiones por ejecutor.

El detalle por problema de la Tabla 4 consta en II.3.2.

### I.3.3 · Diagnóstico del sistema de información actual

El sistema de información disponible comprende las entradas de configuración, los directorios de agentes, comandos y skills, el motor de OpenCode y sus comandos de introspección. Las entradas registran y el motor procesa, pero falta la función de control, que RIGE aporta (Anexo III, D-06). La Tabla 5 sintetiza el diagnóstico.

| **Decisión** | **Quién decide** | **Información disponible** | **Consecuencia** |
|---|---|---|---|
| Dar por terminado un cambio de permisos | El agente delegado y el desarrollador que lo acepta | Archivos y regla listada, sin evaluar (I.1.3) | Éxito declarado falso (Tabla 2). |
| Qué declaración corregir ante un comportamiento inesperado | El desarrollador | Archivos y salida sin procedencia | Acciones repetidas y consumo de tokens declarado, sin cuantificar (Anexo I, A.I.3). |
| Qué valor rige y qué archivo lo determina | El desarrollador o el agente delegado | `debug` sin procedencia | Reconstrucción por archivos. `build` acierta las 54 consultas de atribución del 13/10/2026 (Anexo I, A.I.6); RF-01 responde a la demanda declarada de la referente, no a un error medido (Anexo I, A.I.3). |

*Tabla 5. Diagnóstico de las decisiones de configuración en el sistema de información actual. Fuente: elaboración propia.*

### I.3.4 · Criterio de éxito derivado de la línea de base

El brazo indicado combina la herramienta y la instrucción de consultarla. La medición final repite banco, modelo y versión de OpenCode sobre `v1.0.0`; `build` decide el veredicto y Charles actúa como réplica (Anexo III, D-08).

La meta exige que al menos cuatro de los cinco problemas de E2 con éxito declarado falso pasen a resolverse correctamente en al menos dos de tres repeticiones. Las mejoras deben ser atribuibles, es decir, ausentes en un control contemporáneo sin RIGE con los mismos cinco problemas y la instrucción original.

Se exige no regresión en los 38 problemas de E1 y E2 que ya se resuelven y en la detección, con tolerancias fijadas antes de la medición final. La salvaguarda de costo exige dos condiciones en cada estrato, con RIGE sobre la línea de base: la mediana de los cocientes de costo por problema y el cociente del costo por pedido resuelto. Ambas deben quedar dentro de 1,15 en E2 y de 1,10 en E1.

Un brazo sin RIGE indica al agente que pruebe el efecto ejecutando OpenCode. Si ese brazo de probar también alcanza la meta, la mejora queda sin atribución a RIGE, y su aporte debe acreditarse en diagnóstico y costo. El estrato E4 se mide en forma descriptiva, fuera del veredicto principal. La regla completa del veredicto, las tolerancias, la réplica y el brazo de probar constan en el Anexo I, A.I.8; los resultados, en VI.5.

### I.3.5 · Primer requisito y riesgo principal

RF-01 informa el valor efectivo y su procedencia por demanda declarada de la referente (Anexo I, A.I.3). La medición final pone a prueba RF-02 y RF-07, especificados en el catálogo (III.5). El riesgo principal, una resolución distinta de la de OpenCode 1.18.25, se mitiga con el evaluador incorporado desde su tag y la comparación automática con OpenCode (Anexo III, D-33); el registro de riesgos consta en VI.6.
