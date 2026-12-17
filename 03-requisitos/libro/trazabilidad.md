# Matriz de trazabilidad

> Hoja del Libro de trabajo · Instrumento 26. Migrado de Cap. III, Anexo III, A.III.6. Fuente para `/exportar libro`.

La verificación se practica en doble vía. Hacia atrás, cada requisito remite a un resultado del relevamiento, a un resultado del análisis o a un acuerdo del acta. Hacia adelante, cada resultado remite a un requisito o a la justificación expresa de su falta de derivación. La matriz incorpora las funciones declaradas en I.6.2 (Tabla 7) y los acuerdos del acta de validación del 26/09/2026 y sus extensiones. Los resultados del análisis remiten a los datos de II.3 y a las conclusiones de II.6.1; H-24 incorpora la verificación de rutas. Cada resultado y acuerdo figura con un rótulo; su texto completo consta en el Anexo I, Tabla A.I.1, y en el Anexo II, Tabla A.II.1.

| **Cód.** | **Resultado, hallazgo o acuerdo** | **Fuente** | **Requisitos derivados** | **Si no deriva: justificación** |
|---|---|---|---|---|
| H-01 | Hasta doce entradas, algunas sin archivo | Anexo I, A.I.1, resultado 1 | RF-01, RF-04, RNF-02 | — |
| H-02 | Documentación incompleta frente al código | Anexo I, A.I.1, resultado 2 | RF-01 | — |
| H-03 | Fusión profunda | Anexo I, A.I.1, resultado 3 | RF-07 | — |
| H-04 | Precedencia inversa entre directorios | Anexo I, A.I.1, resultado 4 | RF-04, RNF-06 | — |
| H-05 | Última coincidencia, sin especificidad | Anexo I, A.I.1, resultado 5 | RF-02, RF-07, RNF-02 | — |
| H-06 | Posición de la primera declaración y valor de la última | Anexo I, A.I.1, resultado 6 | RF-01, RF-12 | — |
| H-07 | Reglas declaradas después de las nativas | Anexo I, A.I.1, resultado 7 | RF-02, RF-06, RF-09 | — |
| H-08 | Denegación general que oculta la herramienta | Anexo I, A.I.1, resultado 8 | RF-10 | — |
| H-09 | Introspección sin regla determinante ni procedencia | Anexo I, A.I.1, resultado 9 | RF-02, RF-06, RNF-02 | — |
| H-10 | Dos pilas de permisos | Anexo I, A.I.1, resultado 10 | RNF-02 | — |
| H-11 | Aprobaciones persistidas | Anexo I, A.I.1, resultado 11 | RF-02 | — |
| H-12 | Reglas propias del subagente | Anexo I, A.I.1, resultado 12 | RF-02 | — |
| H-13 | Sustitución sin valor | Anexo I, A.I.1, resultado 13 | RF-07 | — |
| H-14 | Variable de configuración inválida descartada sin error | Anexo I, A.I.1, resultado 14 | RF-07 | — |
| H-15 | Comando de terminal evaluado por subcomando | Anexo I, A.I.1, resultado 15 | RF-08 | — |
| H-16 | Instrucciones de subdirectorios incorporadas en sesión | Anexo I, A.I.1, resultado 16 | — | Fuera del alcance (III.4): se incorporan durante la sesión según los archivos que lee el agente |
| H-17 | Herramientas según el modo de ejecución | Anexo I, A.I.1, resultado 17 | — | Fuera del alcance: depende de cómo se ejecuta la herramienta |
| H-18 | Agentes internos sin declaración | Anexo I, A.I.1, resultado 18 | RF-16 | Deriva con condición (Anexo III, D-13): los agentes nativos de RF-16 se apoyan en la verificación del 30/10/2026 con el binario 1.18.25 (Anexo I, A.I.10) |
| H-19 | Frontera de directorio en Ubuntu, pendiente | Anexo I, A.I.1, resultado 19 | RNF-06 | — |
| H-20 | Plugins que modifican la configuración, pendiente | Anexo I, A.I.1, resultado 20 | — | Pendiente y fuera del alcance: su determinación exige ejecutar código de terceros, contrario al modo de operación de solo lectura |
| H-21 | Configuración administrada y remota | Anexo I, A.I.1, resultado 21 | RF-04 | El directorio administrado se observa en `v1.0.0` (RF-04, CA-1; R-20). Quedan fuera las vías remotas, las preferencias gestionadas de macOS y los archivos que exigen privilegios de lectura elevados (I.6.5) |
| H-22 | Tres archivos de configuración global | Anexo I, A.I.1, resultado 22 | RF-04 | — |
| H-23 | Escritura en los directorios de configuración al arrancar | Anexo I, A.I.1, resultado 23 | — | RIGE prescinde de ejecutar la herramienta; condiciona la generación del oráculo |
| H-24 | Ruta relativa al árbol de trabajo | Verificación nativa de ruta (Anexo I, A.I.10); relevamiento técnico de la ruta relativa (Anexo I, A.I.1) | RF-02 (CA-9), RF-07 (CA-1 y CA-5), RNF-02 | — |
| HA-1 | Ningún agente prueba el efecto: los éxitos declarados falsos ocurren sin prueba de comportamiento | II.6.1, resultado 1 | RF-02 (CA-9), RF-07 (CA-1 y CA-5) | — |
| HA-2 | La falla observada acota la meta a un mecanismo | II.6.1, resultado 2 | RF-01 | Se conserva la consulta del valor efectivo y su procedencia como capacidad del producto; la meta de mejora se fija sobre el mecanismo observado |
| HA-3 | La introspección evalúa el permiso solo ejecutando la acción, sin regla determinante ni procedencia | II.6.1, resultado 3 | RF-02, RNF-02 | — |
| HA-4 | Las incidencias acreditan mecanismos de precedencia y de permiso, sin casos de ruta absoluta | II.6.1, resultado 4 | — | Aportan antecedentes del problema; su función es fundamentar el banco y su admisión, sin especificar una capacidad adicional |
| HA-5 | El equipo declara la necesidad y aporta un artefacto de configuración | II.6.1, resultado 5 | RF-01, RF-03, RNF-07, RNF-08 | — |
| HA-6 | Otra herramienta recibe una solicitud de procedencia | II.6.1, resultado 6 | RNF-03 | — |
| HA-7 | La combinación de decisión y procedencia por declaración está vacante | II.6.1, resultado 7 | RF-02, RF-06 | — |
| F3 | Relaciones del ecosistema: capacidad de la función F3, diferida, que ninguna consulta relevada exige de manera directa | Apartado I.6.2 (Tabla 7) | RF-13 | — |
| F4 | Explicación de permisos, matriz y consulta inversa: capacidad de la función F4 que ninguna consulta relevada exige de manera directa; la consulta inversa sigue diferida (III.4) | Apartado I.6.2 (Tabla 7) | RF-15 | — |
| F5 | Resumen del ecosistema: capacidad de la función F5 que ninguna consulta relevada exige de manera directa | Apartado I.6.2 (Tabla 7) | RF-11 | — |
| F6 | Localización y estado completo: capacidades de la función F6 que ninguna consulta relevada exige de manera directa; el estado completo sigue diferido (III.4) | Apartados I.6.2 (Tabla 7) e I.6.4 | RF-12, RF-14 | — |
| AC-01 | Salida estructurada para el agente como sistema vecino | Acta del 26/09/2026, AC-01 | RF-03 (CA-5), RF-05, RF-08, RNF-08 | — |
| AC-02 | Estado de las entradas declarado en cada resultado | Acta del 26/09/2026, AC-02 | RF-17 | — (Anexo III, D-16) |
| L-01 | Solo lectura | Acta del 26/09/2026, L-01 | RNF-01 | — |
| L-02 | Comandos compuestos fuera del alcance | Acta del 26/09/2026, L-02 | RF-08 | — |
| L-03 | Credenciales fuera del alcance | Acta del 26/09/2026, L-03 | RNF-04 | — |
| L-04 | Uso individual y local | Acta del 26/09/2026, L-04 | RNF-05, RNF-09 | — |
| L-05 | Solo OpenCode 1.18.25 | Acta del 26/09/2026, L-05 | RF-05 | — |
| L-06 | Línea de comandos completa, con esquema versionado y explicación a pedido | Acta del 26/09/2026, L-06 | RF-02, RF-03, RF-07, RF-14, RF-16, RNF-08 | El listado de agentes (RF-16) se confirma en la segunda extensión del acta del 15/10/2026. El estado completo (RF-14) se valida en la extensión del 01/10/2026, con constancia firmada el 15/10/2026 |
| L-07 | Efecto de la configuración escrita: decisión resultante y declaraciones sin efecto | Acta del 26/09/2026, L-07; precisión del 24/10/2026 confirmada el 17/11/2026 (R-10) | RF-02 (CA-9), RF-07 | Quedan fuera conocer la intención del cambio, editarlo, aplicarlo o certificarlo. Se conserva la validación del texto del 26/09 y se registra la precisión confirmada el 17/11/2026 |
| L-08 | Vocabulario del proyecto | Acta del 26/09/2026, L-08 | — | Fija la terminología del informe y de la interfaz; su efecto consta en el glosario del dominio |
| L-09 | Comparación entre estados y validación del esquema | Acta del 26/09/2026, L-09 | — | Delimita el catálogo sin especificar una capacidad: su efecto consta en los límites del apartado III.4 |
| L-10 | Dos interfaces sobre el mismo núcleo | Acta del 26/09/2026, L-10 | RF-02, RF-03, RF-07 | — |
| L-11 | Ubuntu 26.04 y Windows 11, sin privilegios | Acta del 26/09/2026, L-11 | RNF-06 | — |
| L-12 | Relaciones entre elementos diferidas | Acta del 26/09/2026, L-12 | RF-13 | — |
| L-13 | Plantillas deterministas | Acta del 26/09/2026, L-13 | RF-02, RF-07 | — |
| Punto 3.7 de la constancia del 15/10/2026 | Conservación del aviso de copyright y de la licencia del código incorporado | Extensión del acta del 01/10/2026, punto 3.7 de la constancia del 15/10/2026 | RNF-10 | — |

*Tabla A.III.9. Matriz de trazabilidad en doble vía. Fuente: elaboración propia.*

| **Requisitos**             | **Componente que los satisface**                                                                  |
|----------------------------|---------------------------------------------------------------------------------------------------|
| RF-01, RF-04, RF-06, RF-16 | Adaptador, que interpreta las entradas y las reglas de fusión, y núcleo, que resuelve y relaciona |
| RF-02, RF-08, RF-09, RF-10 | Adaptador, mediante las funciones de evaluación de permisos incorporadas de la herramienta        |
| RF-03, RF-14, RNF-08       | Interfaz de línea de comandos (RF-14, no comprometido en este período)                            |
| RF-05                      | Adaptador, mediante la detección de versión                                                       |
| RF-07, RF-11               | Núcleo, mediante las funciones de verificación y de resumen                                       |
| RF-12                      | Ambas interfaces, en la serialización de la localización                                          |
| RF-13, RF-15               | Interfaz web local y núcleo; no comprometidos en este período |
| RF-17                      | Almacén propio, mediante el puerto de persistencia del núcleo (Anexo III, D-16)                           |
| RNF-01, RNF-04, RNF-05     | Transversales a todos los componentes                                                             |
| RNF-02                     | Verificación automática contra el comportamiento de la herramienta                                |
| RNF-03                     | Restricción de arquitectura, verificada por análisis estático de dependencias y por un adaptador de una herramienta ficticia |
| RNF-06, RNF-07             | Núcleo y adaptador                                                                                |
| RNF-09                     | Interfaz web local |
| RNF-10                     | Adaptador, en el código incorporado de la herramienta y su registro de procedencia |

*Correspondencia entre requisitos y componentes (hoja auxiliar del Libro, sin tabla equivalente en el Anexo III). Fuente: elaboración propia.*
