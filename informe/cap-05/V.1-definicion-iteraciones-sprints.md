## V.1 · Definición de iteraciones o sprints

La planificación adopta un enfoque iterativo e incremental, con el incremento, la definición de terminado y el corte por fecha de Scrum (Schwaber y Sutherland, 2020). Se incorporan el esqueleto arquitectónico ejecutable de Crystal Clear (Cockburn, 2004) y la estimación por tarea de la planificación ágil (Cohn, 2005). Se descartan los roles y las ceremonias de Scrum por la autoría individual, y las iteraciones fijas de dos semanas porque sus cierres difieren de los hitos de la cátedra (Anexo III).

El período técnico comprende del 21/09 al 14/11/2026: ocho semanas, cuatro iteraciones variables y cierres v1, v2, v3 y versión final en las semanas 8, 11, 13 y 14. El cierre posterior se presupuesta aparte (apartado V.4).

| **Iteración** | **Fechas**     | **Objetivo verificable**                                                                                                                                                                                                                                                                                                                                        | **Requisitos comprometidos (ID)**                                                                | **Entregable de cierre** |
|---------------|----------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------|--------------------------|
| 1             | 21/09 al 01/10 | Sobre una clave en tres entradas de distinta precedencia, informa valor efectivo, archivo, línea y dos declaraciones desplazadas. Persiste la resolución y la devuelve a la interfaz. Coincide con el comando nativo por agente; el núcleo tiene cero dependencias hacia el adaptador | RF-01, RF-17, RNF-01, RNF-03, RNF-09; fijación de los valores de RNF-07                                 | Etiqueta v1              |
| 2             | 02/10 al 24/10 | Para un agente y comando simple, informa decisión, cadena, regla determinante y explicación. Expone valores y permisos por línea de comandos, con salida estructurada, determinista y conforme al esquema. La web presenta igual decisión, cadena y regla. Coincide con la decisión de OpenCode 1.18.25, comprobada con el oráculo sobre los escenarios de la iteración. Rutas y protección nativa de confirmación corresponden a la iteración 3 | RF-02, RF-03, RF-06, RF-08, RF-09, RF-16, RNF-10; verificación de H-18      | Etiqueta v2              |
| 3             | 26/10 al 07/11 | Descubre las ocho vías de configuración, advierte ante otra versión y detecta seis tipos de hallazgo sin falsos positivos, iguales en ambas interfaces. Se aceptan rutas de RF-02, CA-9, y forma que coincide de RF-07, CA-5, con escenarios y defecto sembrado en el manifiesto | RF-04, RF-05, RF-07, RF-09 (CA-3), RNF-02, RNF-04, RNF-05. Condicionados: RF-10, RF-11, RF-12, RNF-08 | Etiqueta v3              |
| 4             | 09/11 al 14/11 | La versión final satisface los criterios de aceptación de los dieciocho requisitos Must. La iteración estabiliza sin incorporar funcionalidad | Ninguno nuevo; acreditación de RNF-06 y RNF-07 dentro de la estabilización                                                                                    | Versión final       |

*Tabla 30. Iteraciones del período técnico, con su objetivo verificable, sus requisitos comprometidos y su entregable de cierre. Fuente: elaboración propia sobre el catálogo del apartado III.5.*

El orden técnico sitúa primero el esqueleto ejecutable; después, evaluador, cadena de reglas y línea de comandos. La consulta de permisos abre la segunda iteración y concentra el diferencial (apartado IV.3). La prioridad de permisos y hallazgos responde al problema definido en I.3.

Se aplican contenidos de gestión de proyectos en el corte por fecha y la definición de terminado. El corte es por fecha: el trabajo incompleto vuelve a pendientes. Se replanifica según el catálogo y la contingencia; la fecha se conserva como línea de base (apartado V.4).

La definición de terminado (Schwaber y Sutherland, 2020), común a todas las iteraciones, exige cuatro condiciones verificables por un tercero:

- (a) Código integrado en la rama principal, con integración continua exitosa en Ubuntu y Windows, regresión contra las referencias de OpenCode 1.18.25 y análisis de dependencias que comprueba que el núcleo no depende de adaptadores ni interfaces.

- (b) Criterio de aceptación ejecutado mediante prueba automatizada o procedimiento manual, como RNF-05. El conjunto de aceptación reside en `src/pruebas/escenarios/`; el resultado consta en el manifiesto y la corrida de integración continua.

- (c) El catálogo describe el comportamiento integrado y sus criterios de aceptación; el modelo del dominio refleja las entidades y reglas implementadas. El archivo de lectura contiene las instrucciones con las que un tercero instala, ejecuta y verifica esa revisión.

- (d) La bitácora registra la decisión y su fundamento.

«Terminado» exige que el criterio se cumpla en la prueba propia y se satisfagan las demás condiciones; «validado» exige que la referente confirme la redacción. Para R-11, R-14 y R-16, ante la respuesta «No sé» de la referente, el estado se apoya en la autorización del 15/10/2026 para decidir los cambios e informarlos después (Anexo II, A.II.1). La referente confirma los cambios y mantiene el umbral de 2 s por correo del 17/11/2026 (Anexo I, A.I.10). El estado de confirmación consta en II.6.2.

Al cierre se regeneran los resultados de referencia con OpenCode 1.18.25 y se comprueba que coinciden con los registrados (Anexo III).

La ejecución efectiva y sus desvíos constan en el Capítulo VI.
