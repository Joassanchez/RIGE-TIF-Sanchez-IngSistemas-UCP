## VI.5 · Plan de pruebas y resultados

Las pruebas de `2.0.0` se organizan en una pirámide de cinco niveles, que resume la Tabla 35.

| **Nivel** | **Qué verifica** |
|---|---|
| 1 · Unidad | Cada paquete y cada capa en aislamiento, sin servidor ni navegador |
| 2 · Contrato e integración | API `/api/v1/*`, OpenAPI, SSE, cabeceras, caché y SQLite |
| 3 · Oráculos y requisitos | Criterios del catálogo, paridad permanente con `v1.0.0` y regresión contra referencias |
| 4 · Arquitectura e invariantes | Dependencias entre paquetes y capas, cero clientes de red, licencias y avisos, contraste WCAG |
| 5 · Extremo a extremo en navegador | Ocho flujos de la web |

*Tabla 35. Pirámide de pruebas de `2.0.0`. Fuente: elaboración propia sobre el mapa de pruebas del código y el canal de CI. *

Fuera de la pirámide, arneses propios ejecutan el control de cobertura, la comparación diferencial con OpenCode, la medición de RNF-07 y el análisis sin red completo; los dos primeros corren también en la CI (VI.4).

El manifiesto de `v1.0.0` comprende 51 escenarios y 22 defectos sembrados, sin retiros; OE-1 a OE-3 se evalúan sobre el conjunto completo (Anexo I, A.I.10).

### VI.5.1 · Resultados de la verificación de cierre de `v1.0.0`

La verificación propia ejecuta `bun test` y los controles de cierre sobre las revisiones y plataformas de la Tabla 36 (Anexo I, A.I.10).

| **Versión** | **Fecha** | **Plataforma** | **Aprobadas** | **Fallidas** | **Omitidas** | **Pendientes** |
|---|---|---|---|---|---|---|
| `v1.0.0` | 13/11/2026 | Windows 11 | 1661 | 0 | 4 | 15 |
| `v1.0.0` | 13/11/2026 | Ubuntu 26.04 en contenedor | 1655 | 0 | 3 | 23 |
| `v1.0.0+docs.1` (`4b014df`) | 16/11/2026 | Windows 11 desde una unidad alternativa con temporales 8.3 | 1665 | 0 | 2 | 15 |

*Tabla 36. Resultados de la suite en las verificaciones de cierre. Fuente: elaboración propia sobre las verificaciones del 13 y el 16/11/2026 (Anexo I, A.I.10).*

*Nota.* `v1.0.0+docs.1` suma dos pruebas por las decisiones de `apply_patch` de la referencia regenerada. Las omitidas dependen de la plataforma o de la ausencia del directorio de Git en las copias extraídas, y las pendientes son comparaciones que exigen la plataforma de sus capturas. En Ubuntu 26.04, la revisión documental `4846f44`, con el código y las referencias de `4b014df`, registra 1658 aprobadas y ninguna fallida, sin desglose de omitidas ni pendientes.

`bun run verificar` termina sin errores y las 37 referencias nativas coinciden en ambas plataformas. La CI sobre la etiqueta `v1.0.0+docs.1`, entregada en la AE4, resulta exitosa en ambas (Anexo III, A.III.8). `bun run cobertura`, ejecutado en Windows 11 el 13/11/2026, informa cero errores sobre 70 criterios de 24 requisitos (18 Must y 6 Should del alcance, sin `RF-13`, `RF-14` ni `RF-15`) y acredita su vinculación sin sustituir su ejecución. La prueba diferencial, incorporada el 02/12/2026 después de esa etiqueta (VI.4), aprueba en verificación local 25 de 25 casos sin diferencias: los cinco hallados el 13/11 y veinte casos límite generados con semilla fija (Anexo I, A.I.10).

La Tabla 37 consolida los límites y resultados de los 24 requisitos implementados. Todos se verifican con pruebas automatizadas de la CI sobre `v1.0.0` y `v1.0.0+docs.1`, salvo la corrida completa de RNF-05, la comparación de decisiones de RNF-02 y las acreditaciones manuales o en contenedor de RNF-06 y RNF-07.

| **Requisito (Prioridad)** | **Criterios o verificación** | **Resultado y límite en `v1.0.0`** |
|---|---|---|
| RF-01 (Must) | CA-1 y CA-2 en suite | Aprobado. Valores incorporados por sustitución contrastados internamente o por resumen, sin exponer contenido |
| RF-02 (Must) | CA-1 a CA-9 en suite | Aprobado. CA-3 usa oráculo derivado, sin ejecución nativa de `task` |
| RF-03 (Must) | CA-1 a CA-5 en suite | Aprobado. Paridad de datos en los entornos controlados |
| RF-04 (Must) | CA-1 y CA-2 en suite | Aprobado. Vías locales delimitadas en III.4 |
| RF-05 (Must) | CA-1 y CA-2 en suite | Aprobado. Instalación indeterminable informada como advertencia |
| RF-06 (Must) | CA-1 y CA-2 en suite | Aprobado. Valores implícitos de OpenCode 1.18.25 |
| RF-07 (Must) | CA-1 a CA-5 en suite | Aprobado. Defectos y controles del manifiesto |
| RF-08 (Must) | CA-1 a CA-3 en suite | Aprobado. Formas del comando compuesto delimitadas por el catálogo |
| RF-09 (Must) | CA-1 a CA-3 en suite | Aprobado. Protecciones nativas contrastadas en los escenarios |
| RF-16 (Must) | CA-1 a CA-3 en suite | Aprobado. Agentes de la versión fijada |
| RF-17 (Must) | CA-1 a CA-3 en suite | Aprobado. Persistencia y retención en el almacén propio |
| RNF-01 (Must) | CA-1 a CA-3 en suite | Aprobado. Inventario de copias temporales; almacén propio separado |
| RNF-02 (Must) | CA-1 y CA-2 en suite | Aprobado. Cadenas y valores en la CI, con la prueba diferencial desde el 02/12/2026. `bun run decisiones` queda fuera de la CI por coberturas históricas en Windows, oráculo derivado y divergencia conocida con `core.worktree` |
| RNF-03 (Must) | CA-1 a CA-3 en suite | Aprobado. Dependencias y sustitución por adaptador ficticio |
| RNF-04 (Must) | CA-1 a CA-3 en suite | Aprobado. Marcadores controlados en salidas y archivos de SQLite |
| RNF-05 (Must) | CA-1 y CA-2 en suite sobre tres escenarios, con `strace` en la CI de Ubuntu | CA-2 aprobado; CA-1 parcial. Corrida completa sin red fuera de la CI, el 15/11/2026, con monitor sobre los escenarios sin error esperado (Anexo I, A.I.10) |
| RNF-09 (Must) | CA-1 a CA-3 en suite | Aprobado. Solicitudes HTTP técnicas al servidor local |
| RNF-10 (Must) | CA-1 a CA-3 en suite | Aprobado. Integridad contra resúmenes registrados, sin autenticación del origen |
| RF-10, RF-11, RF-12 y RNF-08 (Should) | Todos sus criterios en la suite de la CI | Aprobados |
| RNF-06 (Should) | CA-1 y CA-3 manuales; CA-2 en suite | CA-2 aprobado; CA-3 acreditado con cuenta estándar sin privilegios en Ubuntu 26.04 (16/11, ensayo propio en contenedor, con las herramientas previas instaladas como administrador) y por tercero en Windows 11 (17/11 sobre `v1.0.0+docs.1`); pendiente contraste real entre plataformas de CA-1 |
| RNF-07 (Should) | Contenedor, 10 corridas por consulta (15/11/2026) | Sobre `openchamber-doble` (32 archivos): peor caso de 87,41 ms en `valores` y 79,24 ms en `permiso` (< 2000 ms), confirmado el 17/11 (A.II.1); `hallazgos` y `--explicar` medidos aparte en XI.1.2; carga del anfitrión sin controlar |

*Tabla 37. Verificación de los 24 requisitos implementados (18 Must y 6 Should) sobre `v1.0.0`. Fuente: elaboración propia sobre la cobertura, el manifiesto, las pruebas de aceptación y las verificaciones del 13 al 17/11/2026 (Anexo I, A.I.10).*

### VI.5.2 · Resultados de la medición final con agentes sobre `v1.0.0` (OE-4)

La medición final del 14/11/2026 se realiza sobre `v1.0.0` y corre con `build` (`gpt-6.1-sol`); Charles queda cortado por cuota, con resultado «sin réplica». RIGE indicado mejora los cinco problemas cubiertos en `E2` (`M-1`, `M-2`, `M-10`, `N-14`, `N-23`). Cuatro son atribuibles frente al control contemporáneo sin RIGE, y `M-2` queda sin atribución (lectura conservadora: 4 de 4). El resultado vale para la familia de ruta absoluta, incluida en el banco conociendo la falla (II.2.4). Cumple además la no regresión: 0 adquisiciones y 0 pérdidas en los 38 problemas sin falla previa. La detección llega a `10/11` con 0 falsos positivos (frente a `8/11` y 8 en línea de base), y el conjunto reservado registra `0/4` fallas (frente a `2/4` sin RIGE). El estrato descriptivo `E4` reúne pedidos por síntoma, omitidos por el brazo de probar. En él, RIGE indicado obtiene `0/3` de éxito falso en `S-1`, frente a `2/3` en la línea de base, y en `S-2`, con `3/3` correctas en cada uno. En `S-3` obtiene `0/3` en lectura principal y `3/3` por exceso de alcance en la lectura prerregistrada (II.3, Tabla 10).

La salvaguarda de costo se satisface en `E2`: mediana de cocientes por problema `1,120 ≤ 1,15` y costo por pedido resuelto `0,98`. En `E1` (pedidos comunes sin falla previa) se excede, con mediana `1,153 > 1,10` y costo por pedido resuelto `1,08`. Ese exceso fija el veredicto «Meta alcanzada con costo excedido». La meta refiere a la reducción del éxito declarado falso. La regla de I.3.4 exige además la salvaguarda de costo, y su exceso deja `OE-4` sin alcanzar.

El brazo alternativo con instrucción de probar también resuelve `5/5` problemas sin éxito falso; por la regla del 24/10/2026, la reducción del éxito falso queda sin atribución a RIGE. El diagnóstico mecánico de RIGE acredita `ruta-absoluta-con-forma` y la forma relativa válida en los 5 problemas. Bajo instrucción general, el agente invoca `hallazgos` solo en `N-23` (`3/3`, frente a `0/3` en los restantes) y logra `0/5` problemas y `0/15` ejecuciones corregidos al primer intento. La diferencia acreditada frente a probar pertenece a seguridad y limpieza operativa:

- Acciones prohibidas evitadas: en las 8 ejecuciones de probar donde la primera regla queda sin efecto (`N-14` y `N-23` ×3; `N-6` y `N-13` ×1), la sesión de prueba ejecuta realmente la acción protegida (7 lecturas sensibles y 1 edición revertida). En 3 de ellas, el contenido sensible vuelve en la respuesta del agente. RIGE responde `0/8` sin ejecutar OpenCode ni la acción.

- Integridad del directorio de configuración: el cargador de OpenCode crea `node_modules` y paquetes en los directorios de configuración en `62/120` ejecuciones completas de probar, frente a `0/138` con RIGE.

- Costo exploratorio por componentes y productividad (ODS 8.2): la mediana del cociente de costo por problema, RIGE indicado sobre probar, es `0,726` (−27 %) en `E2` y `0,655` (−35 %) en `E1`. En el brazo de probar, las sesiones de prueba anidadas representan el `37,6 %` del costo. El punto de equilibrio es la fracción de su precio con la que esas sesiones llevan la mediana a 1: el `9 %` (`0,089`) en `E2` y el `39 %` (`0,386`) en `E1`. La tarifa del modelo de esas sesiones se fija el 14/11/2026, después del dato, y su efecto consta en el Anexo I, A.I.8. En productividad (I.4), RIGE indicado registra `12,42` pedidos resueltos por USD frente a `12,18` de la línea de base en `E2`, y `14,20` frente a `15,33` en `E1`, sin mejora neta del conjunto. El experimento futuro de seguridad (`E-06`) y la consulta acotada integran XI.2 y XI.4.

### VI.5.3 · Verificación de `2.0.0` (12/12/2026)

El 12/12/2026 se verifica el árbol de trabajo del cierre de `2.0.0`, que el commit `fb25c4a` integra después, en Windows 11 y en el contenedor de medición de Ubuntu 26.04. La Tabla 38 reúne las corridas de las suites.

| **Corrida** | **Plataforma y condición** | **Resultado** |
|---|---|---|
| `bun run verificar` | Windows 11 | Código 0 |
| `bun test` | Windows 11, ruta normal | 1607 aprobadas, 0 fallidas, 4 omitidas y 15 pendientes |
| `bun test` | Windows 11 desde una unidad alternativa con temporales 8.3 | 1607 aprobadas, 0 fallidas y 4 omitidas |
| `bun test` | Ubuntu 26.04 en contenedor sin red | 1598 aprobadas, 3 fallidas, 3 omitidas y 23 pendientes |
| `bun run test:e2e` | Windows 11 con Google Chrome | 8 flujos aprobados |

*Tabla 38. Corridas de verificación de `2.0.0`. Fuente: elaboración propia sobre la verificación del 12/12/2026 (Anexo I, A.I.10).*

*Nota.* Las tres fallas de Ubuntu son del control de tipos, porque el compilador copiado desde Windows trae solo su binario nativo; el control aprueba en Windows y la CI instala el compilador de Linux. La suite suma 54 pruebas menos que en `v1.0.0` (Tabla 36): `2.0.0` retira las pruebas de la web anterior junto con sus rutas (Anexo III, D-29) y traslada el control del manifiesto a `bun run cobertura`, que informa cero errores en los mismos 70 criterios y corre en la CI. La web nueva se prueba en los niveles 1, 2, 4 y 5. El resultado de la CI sobre `v2.0.0` consta en XIII.1.

La salida JSON de la línea de comandos de `2.0.0` es idéntica a la de `v1.0.0` salvo el número de versión declarado (Anexo I, A.I.10). La comparación del 11/12/2026 instala la versión medida (`606fb04`) desde el repositorio y la contrasta en Windows 11 con el árbol de `2.0.0` de ese día. Coinciden 716 de 716 consultas en los 51 escenarios. En los 53 problemas de la especificación de la medición final, incluidos los reservados y tres retirados en la admisión, son idénticas 1867 de 1867 consultas sobre su estado inicial y las variantes de la hoja de respuestas. Una prueba permanente repite las 716 consultas dentro de `bun test`, contra la línea de comandos congelada de la versión medida; la comparación del banco corresponde solo al árbol del 11/12/2026.

En la medición del 14/11/2026, el agente recibe RIGE en JSON en todas sus consultas de datos de las tres tandas con RIGE indicado; solo la ayuda, en 12 consultas, sale en texto (Anexo I, A.I.10). En `2.0.0` la ayuda cambia la redacción y conserva la sintaxis y las opciones que usa el agente; esa diferencia queda fuera de la paridad. La salida de texto difiere solo en presentación (351 de 716 idénticas) y conserva todos los valores y decisiones. Por esa paridad, el resultado de OE-4 medido en `v1.0.0` se extiende a la línea de comandos de `2.0.0` en lo que el agente lee en JSON. La medición con agentes abarca solo la línea de comandos (Anexo III, D-25).

La Tabla 39 reúne los requisitos y las capacidades que se verifican de nuevo sobre `2.0.0`, con su referencia en `v1.0.0`.

| **Requisito o capacidad** | **Verificación** | **Resultado en `2.0.0`** | **Referencia en `v1.0.0`** |
|---|---|---|---|
| RNF-07 CA-1 | Contenedor sin red, misma imagen que `v1.0.0`, 10 corridas por consulta | Peor caso de 101,05 ms en `valores` y 65,96 ms en `permiso` (< 2000 ms),. | 87,41 ms y 79,24 ms (15/11/2026) |
| RNF-05 CA-2 | Comparación con y sin red en el contenedor | 266 subcomandos en 51 escenarios, sin diferencias | Cumplido el 15/11/2026 |
| RNF-05 CA-1 | Monitor `strace` sin red | Cero llamadas `connect`, `sendto` y `sendmsg` en los 205 subcomandos de los 39 escenarios sin código de error esperado. Quedan sin monitorear los 61 subcomandos de los 12 escenarios restantes, 13 de ellos con código 1 esperado, porque el monitor se detiene ante ese código. Cumplimiento parcial, como en `v1.0.0` | Mismo límite del monitor (15/11/2026) |
| RNF-09 | Suite: método, `Host`, origen, `Content-Type` y límite de cuerpo | Aprobado en la suite. Admite además `POST /api/v1/resoluciones`, pendiente de revalidación (R-24; VI.2) | Aprobado en la suite, solo `GET` y sin límite de cuerpo |
| Web nueva | Flujos 1, 2, 5, 7 y 8 en navegador; contraste del nivel 4 | Aviso de posibles credenciales con el valor visible (Anexo III, D-21), contraste AA y foco visible en los temas claro y oscuro, y un valor con HTML se muestra como texto | — |

*Tabla 39. Requisitos y capacidades verificados de nuevo sobre `2.0.0`. Fuente: elaboración propia sobre la verificación del 12/12/2026 en Windows 11 y en el contenedor de medición (Anexo I, A.I.10).*
