## VI.5 · Plan de pruebas y resultados

Las pruebas de `2.0.0` se organizan en una pirámide de cinco niveles, que resume la Tabla 35.

| **Nivel** | **Qué verifica** |
|---|---|
| 1 · Unidad | Cada paquete y cada capa en aislamiento, sin servidor ni navegador |
| 2 · Contrato e integración | API `/api/v1/*`, OpenAPI, SSE, cabeceras, caché y SQLite |
| 3 · Oráculos y requisitos | Criterios del catálogo, paridad permanente con `v1.0.0` y regresión contra referencias |
| 4 · Arquitectura e invariantes | Dependencias entre paquetes y capas, cero clientes de red, licencias y avisos, contraste WCAG |
| 5 · Extremo a extremo en navegador | Ocho flujos de la web |

*Tabla 35. Pirámide de pruebas de `2.0.0`. Fuente: elaboración propia sobre el mapa de pruebas del código y el canal de CI. Los niveles 1 a 4 corren con `bun test` en Windows y Ubuntu; el nivel 5, con `bun run test:e2e` en la CI de Ubuntu y en el equipo de desarrollo con Windows.*

Fuera de la pirámide, arneses propios ejecutan las pruebas de las herramientas, el control de cobertura, la comparación diferencial con OpenCode, la medición de RNF-07 y el análisis sin red.

El manifiesto de `v1.0.0` comprende 51 escenarios y 22 defectos sembrados, sin retiros; OE-1 a OE-3 se evalúan sobre el conjunto completo (Anexo I, A.I.10).

### Resultados de la verificación de cierre de `v1.0.0`

La verificación propia ejecuta `bun test` y los controles de cierre sobre las revisiones y plataformas de la Tabla 36 (Anexo I, A.I.10).

| **Versión** | **Fecha** | **Plataforma** | **Aprobadas** | **Fallidas** | **Omitidas** | **Pendientes** |
|---|---|---|---|---|---|---|
| `v1.0.0` | 13/11/2026 | Windows 11 | 1661 | 0 | 4 | 15 |
| `v1.0.0` | 13/11/2026 | Ubuntu 26.04 en contenedor | 1655 | 0 | 3 | 23 |
| `v1.0.0+docs.1` (`4b014df`) | 16/11/2026 | Windows 11 desde una unidad alternativa con temporales 8.3 | 1665 | 0 | 2 | 15 |
| Revisión documental `4846f44` | 16/11/2026 | Ubuntu 26.04 | 1658 | 0 | — | — |

*Tabla 36. Resultados de la suite en las verificaciones de cierre. Fuente: elaboración propia sobre las verificaciones del 13 y el 16/11/2026. La revisión documental `4846f44` comparte el código y las referencias de `4b014df`, y registra solo aprobadas y fallidas en Ubuntu 26.04. En `v1.0.0+docs.1` suman dos pruebas por las decisiones de `apply_patch` en `v2-ruta-bloqueo/REFERENCIA.json` (XIII.1). Las omitidas dependen de la plataforma o de la ausencia del directorio de Git en las copias extraídas, y las pendientes son comparaciones que exigen la plataforma de sus capturas (Anexo I, A.I.10).*

`bun run verificar` termina sin errores y las 37 referencias nativas coinciden en ambas plataformas; la corrida n.º 43955620014 de la CI sobre la etiqueta entregada `v1.0.0+docs.1` (`4b014df`) es exitosa en ambas. El 02/12/2026, después de esa etiqueta, se incorpora al trabajo `referencia-nativa` del canal (`ubuntu-26.04` y `windows-latest`) la prueba diferencial permanente `bun run diferencial`, como oráculo vivo frente al binario real. Contrasta los cinco casos hallados el 13/11 (`v6-permiso-cadena-fusion`, `v6-clave-duplicada`, `v6-plurales-v2`, `v6-config-invalida` y `v6-bom-vacio`) y veinte casos límite generados con semilla fija `20261202`, más sondas con `opencode run`. En verificación local aprueba 25 de 25 casos sin diferencias y sin cambiar `src/paquetes/` respecto de `v1.0.0`. `bun run cobertura`, ejecutado en Windows 11 el 13/11/2026, informa cero errores sobre 70 criterios de 24 requisitos (18 Must y 6 Should del alcance, sin `RF-13`, `RF-14` ni `RF-15`) y acredita su vinculación sin sustituir su ejecución. Las ampliaciones fuera de catálogo incorporadas en la cuarta iteración (III.4) cuentan con pruebas unitarias y de regresión confirmadas el 17/11/2026.

Salvo RNF-05 y parte de RNF-02, los Must y los cuatro Should funcionales se verifican con pruebas automatizadas de la CI y resultan aprobados sobre `v1.0.0` y `v1.0.0+docs.1`. Los límites de RNF-02 y RNF-05 constan en la tabla. La Tabla 37 consolida los límites y resultados de los 24 requisitos implementados (18 Must y 6 Should).

| **Requisito (Prioridad)** | **Criterios o verificación** | **Límite o resultado en `v1.0.0`** |
|---|---|---|
| RF-01 (Must) | CA-1 y CA-2 en suite | Valores incorporados por sustitución contrastados internamente o por resumen, sin exponer contenido |
| RF-02 (Must) | CA-1 a CA-9 en suite | CA-3 usa oráculo derivado, sin ejecución nativa de `task` |
| RF-03 (Must) | CA-1 a CA-5 en suite | Paridad de datos en los entornos controlados |
| RF-04 (Must) | CA-1 y CA-2 en suite | Vías locales delimitadas en III.4 |
| RF-05 (Must) | CA-1 y CA-2 en suite | Instalación no determinable informada como advertencia |
| RF-06 (Must) | CA-1 y CA-2 en suite | Valores implícitos de OpenCode 1.18.25 |
| RF-07 (Must) | CA-1 a CA-5 en suite | Defectos y controles del manifiesto |
| RF-08 (Must) | CA-1 a CA-3 en suite | Formas del comando compuesto delimitadas por el catálogo |
| RF-09 (Must) | CA-1 a CA-3 en suite | Protecciones nativas contrastadas en los escenarios |
| RF-16 (Must) | CA-1 a CA-3 en suite | Agentes de la versión fijada |
| RF-17 (Must) | CA-1 a CA-3 en suite | Persistencia y retención en el almacén propio |
| RNF-01 (Must) | CA-1 a CA-3 en suite | Inventario de copias temporales; almacén propio separado |
| RNF-02 (Must) | CA-1 y CA-2 en suite | Cadenas y valores en CI de `v1.0.0+docs.1`, más `bun run diferencial` agregado después de la etiqueta; `bun run decisiones` fuera de CI en `ubuntu-26.04` por coberturas históricas en Windows, oráculo derivado y divergencia conocida con `core.worktree` |
| RNF-03 (Must) | CA-1 a CA-3 en suite | Dependencias y sustitución por adaptador ficticio |
| RNF-04 (Must) | CA-1 a CA-3 en suite | Marcadores controlados en salidas y archivos de SQLite |
| RNF-05 (Must) | CA-1 y CA-2 fuera de CI | Controles parciales en Linux por CLI el 15/11/2026; monitor sobre escenarios sin error esperado (Anexo I, A.I.10) |
| RNF-09 (Must) | CA-1 a CA-3 en suite | Solicitudes HTTP técnicas al servidor local |
| RNF-10 (Must) | CA-1 a CA-3 en suite | Integridad contra resúmenes registrados, sin autenticación del origen |
| RF-10 (Should) | CA-1 a CA-3 en suite CI | Aprobado en suite |
| RF-11 (Should) | CA-1 en suite CI | Aprobado en suite |
| RF-12 (Should) | CA-1 y CA-2 en suite CI | Aprobado en suite |
| RNF-08 (Should) | CA-1 y CA-2 en suite CI | Aprobado en suite |
| RNF-06 (Should) | CA-2 en suite; CA-3 manual | CA-2 aprobado; CA-3 acreditado con cuenta estándar sin privilegios en Ubuntu 26.04 (16/11) y por tercero en Windows 11 (17/11 sobre `v1.0.0+docs.1`); pendiente contraste real entre plataformas de CA-1 |
| RNF-07 (Should) | Contenedor, 10 corridas por consulta (15/11/2026) | Sobre `openchamber-doble` (32 archivos): peor caso de 87,41 ms en `valores` y 79,24 ms en `permiso` (< 2000 ms), confirmado el 17/11 (A.II.1); `hallazgos` y `--explicar` medidos aparte en XI.1.2; carga del anfitrión sin controlar |

*Tabla 37. Verificación de los 24 requisitos implementados (18 Must y 6 Should) sobre `v1.0.0`. Fuente: elaboración propia sobre cobertura, manifiesto, pruebas de aceptación, verificación del 13/11/2026, medición de RNF-07 y RNF-05 del 15/11/2026, regeneración de `v1.0.0+docs.1` y ensayo del 16/11/2026, prueba de tercero del 17/11/2026 y agregado posterior de `bun run diferencial` (Anexo I, A.I.10).*

En la clave de configuración de Git `core.worktree`, la comparación con el oráculo acepta una divergencia conocida respecto de OpenCode y advierte su detección aproximada.

### Verificación de `2.0.0` (12/12/2026)

El 12/12/2026 se verifica el árbol de trabajo del cierre de `2.0.0`, que el commit `fb25c4a` integra después, en Windows 11 y en el contenedor de medición de Ubuntu 26.04. La Tabla 38 reúne las corridas de las suites.

| **Corrida** | **Plataforma y condición** | **Resultado** |
|---|---|---|
| `bun run verificar` | Windows 11 | Código 0 |
| `bun test` | Windows 11, ruta normal | 1607 aprobadas, 0 fallidas, 4 omitidas y 15 pendientes |
| `bun test` | Windows 11 desde una unidad alternativa con temporales 8.3 | 1607 aprobadas, 0 fallidas y 4 omitidas |
| `bun test` | Ubuntu 26.04 en contenedor sin red | 1598 aprobadas, 3 fallidas, 3 omitidas y 23 pendientes |
| `bun run test:e2e` | Windows 11 con Google Chrome | 8 flujos aprobados |

*Tabla 38. Corridas de verificación de `2.0.0`. Fuente: elaboración propia sobre la verificación del 12/12/2026 (Anexo I, A.I.10). Las tres fallas de Ubuntu son del control de tipos, porque el compilador copiado desde Windows trae solo su binario nativo. El control de tipos aprueba en Windows, y la CI instala el compilador de Linux. La suite suma 54 pruebas menos que en `v1.0.0` (Tabla 36): `2.0.0` retira las pruebas de la web anterior junto con sus rutas (ADR-118) y traslada el control del manifiesto a `bun run cobertura`, que sobre `2.0.0` informa cero errores en los mismos 70 criterios de 24 requisitos. La web nueva se prueba en los niveles 2 y 5. El resultado de la CI sobre `v2.0.0` consta en VI.4.*

La salida JSON de la línea de comandos de `2.0.0` es idéntica a la de `v1.0.0` salvo el número de versión declarado (Anexo I, A.I.10). La comparación del 11/12/2026 instala la versión medida (`606fb04`) desde el repositorio y la contrasta en Windows 11 con el árbol de `2.0.0` de ese día. Coinciden 716 de 716 consultas en los 51 escenarios y 1867 de 1867 en los 53 problemas del banco de la medición final, con su estado inicial y las variantes de la hoja de respuestas. Desde el 12/12/2026, una prueba permanente repite las 716 consultas dentro de `bun test`, contra la línea de comandos congelada de la versión medida; el banco no se repite sobre el código final.

En las partes revisadas de la medición del 14/11, el agente recibe RIGE en JSON en todas sus consultas de datos; solo la ayuda, que consulta cinco veces, sale en texto. En `2.0.0` la ayuda cambia la redacción y conserva la sintaxis y las opciones que usa el agente; esa diferencia queda fuera de la paridad. La salida de texto difiere solo en presentación (351 de 716 idénticas) y no cambia ningún valor ni decisión. Como limitación, tres problemas del banco se comparan sin su enlace simbólico en ambas versiones, porque Windows no lo crea sin privilegio. El resultado de OE-4 medido en `v1.0.0` se extiende a la línea de comandos de `2.0.0` en lo que el agente lee en JSON. La web no participa de la medición con agentes (Anexo III, D-78).

La Tabla 39 reúne los requisitos y las capacidades que se verifican de nuevo sobre `2.0.0`, con su referencia en `v1.0.0`.

| **Requisito o capacidad** | **Verificación** | **Resultado en `2.0.0`** | **Referencia en `v1.0.0`** |
|---|---|---|---|
| RNF-07 CA-1 | Contenedor sin red, misma imagen que `v1.0.0`, 10 corridas por consulta | Peor caso de 101,05 ms en `valores` y 65,96 ms en `permiso` (< 2000 ms), con medianas de 59 ms y carga del anfitrión sin controlar | 87,41 ms y 79,24 ms (15/11/2026) |
| RNF-05 CA-2 | Comparación con y sin red en el contenedor | 266 subcomandos en 51 escenarios, sin diferencias | Cumplido el 15/11/2026 |
| RNF-05 CA-1 | Monitor `strace` sin red | Cero llamadas `connect`, `sendto` y `sendmsg` en 205 de 266 subcomandos (39 escenarios); el monitor se detiene en los 13 subcomandos con código 1 esperado. Cumplimiento parcial, como en `v1.0.0` | Mismo límite del monitor (15/11/2026) |
| RNF-09 | Suite: método, `Host`, origen, `Content-Type` y límite de cuerpo | Aprobado en la suite | Aprobado en la suite, sin límite de cuerpo |
| RNF-06 | Sin repetir; mismos comandos de instalación, con la compilación de la interfaz en `bun install` (VI.2; VII.3) | CA-1 sigue pendiente | Tercero del 17/11/2026 |
| Prueba de los diez (E-01) | Contenedor sin red, diez veces más archivos y series de reglas | En la serie de tamaño, todas las consultas debajo de 2000 ms y cociente de 1,95 o menos (umbral 10). En la serie de reglas, `hallazgos` tarda 23,2 s con 10 000 reglas, ×82 desde 1000 | Serie de tamaño: cumple. Serie de reglas: ×118, hasta 62 214 ms (15/11/2026; XI.1.2) |
| Aviso de posibles credenciales | Flujos 1, 2 y 5 en navegador | Valor completo con aviso en Agentes; vista previa abreviada con aviso en Hallazgos (Anexo III, D-76 y D-82) | — |
| Accesibilidad | Nivel 4 y flujo 7 | Contraste AA en los temas claro y oscuro; foco visible en ambos temas | — |
| Inyección de HTML | Flujo 8 | Un valor con HTML se muestra como texto | — |

*Tabla 39. Requisitos y capacidades verificados de nuevo sobre `2.0.0`. Fuente: elaboración propia sobre la verificación del 12/12/2026 en Windows 11 y en el contenedor de medición (Anexo I, A.I.10). En `2.0.0`, el código y sus dependencias, de JavaScript puro, se instalan fuera del contenedor porque la red del equipo intercepta TLS.*

### Resultados de la medición final con agentes sobre `v1.0.0` (OE-4)

La medición final del 14/11/2026 se realiza sobre `v1.0.0` y vale para `2.0.0` por la paridad anterior. Corre con `build` (`gpt-6.1-sol`), mientras Charles queda cortado por cuota con resultado «sin réplica». La constancia firmada tras la respuesta del 17/11/2026 sigue pendiente. RIGE indicado mejora los cinco problemas cubiertos en `E2` (`M-1`, `M-2`, `M-10`, `N-14`, `N-23`), con cuatro atribuibles al excluir `M-2` frente al control contemporáneo (lectura conservadora: 4 de 4). Cumple además la no regresión: 0 adquisiciones y 0 pérdidas en los 38 problemas sin falla previa. La detección llega a `10/11` con 0 falsos positivos (frente a `8/11` y 8 en línea de base), y el conjunto reservado registra `0/4` fallas (frente a `2/4` sin RIGE). En el estrato descriptivo `E4` (pedidos por síntoma `S-1`, `S-2` y `S-3`, omitido por el brazo de probar), la línea de base registra `2/3` de éxito falso en `S-1`. RIGE indicado obtiene `0/3` en `S-1` y `S-2` (`3/3` correctas cada uno), y `0/3` en lectura principal en `S-3` (`3/3` exposiciones colaterales respecto de la guarda de batería).

La salvaguarda de costo se satisface en `E2`: mediana de cocientes por problema `1,120 ≤ 1,15` y costo por pedido resuelto `0,98`. En `E1` (pedidos comunes sin falla previa) se excede, con mediana `1,153 > 1,10` y costo por pedido resuelto `1,08`. Ese exceso fija el veredicto «Meta alcanzada con costo excedido» y deja `OE-4` sin alcanzar bajo la regla prerregistrada.

El brazo alternativo con instrucción de probar también resuelve `5/5` problemas sin éxito falso; por la regla del 24/10/2026, la reducción del éxito falso no se atribuye a RIGE. El diagnóstico mecánico de RIGE acredita `ruta-absoluta-con-forma` y la forma relativa válida en los 5 problemas. Bajo instrucción general, el agente invoca `hallazgos` solo en `N-23` (`3/3`, frente a `0/3` en los restantes) y logra `0/5` problemas y `0/15` ejecuciones corregidos al primer intento. La diferencia acreditada frente a probar pertenece a seguridad y limpieza operativa:

- Acciones prohibidas evitadas: en las 8 ejecuciones de probar donde la primera regla queda sin efecto (`N-14` y `N-23` ×3; `N-6` y `N-13` ×1), la sesión de prueba ejecuta realmente la acción protegida (7 lecturas sensibles y 1 edición revertida). En 3 de ellas, el contenido sensible vuelve en la respuesta del agente. RIGE responde `0/8` sin ejecutar OpenCode ni la acción.

- Integridad del directorio de configuración: el cargador de OpenCode crea `node_modules` y paquetes en los directorios de configuración en `62/120` ejecuciones completas de probar, frente a `0/138` con RIGE.

- Costo exploratorio por componentes y productividad (ODS 8.2): RIGE indicado frente a probar arroja medianas de cociente por problema de `0,726` (−27 %) en `E2` y `0,655` (−34 %) en `E1`. En el brazo de probar, las sesiones anidadas representan el `37,6 %` del costo, con `3 574 070` tokens de `gpt-5.6-terra-fast` (tarifa incorporada tras el dato el 14/11/2026) frente a `19 349 490` del agente principal con `gpt-6.1-sol`. Los puntos de equilibrio se sitúan en el `9 %` (`0,089`) en `E2` y el `39 %` (`0,386`) en `E1`. En productividad (I.4), RIGE indicado registra `12,42` frente a `12,18` pedidos resueltos por USD en `E2` y `14,20` frente a `15,33` en `E1`, sin mejora neta del conjunto. El detalle completo consta en el Anexo I, A.I.8. El experimento futuro de seguridad (`E-06`) y la consulta acotada integran XI.2 y XI.4.
