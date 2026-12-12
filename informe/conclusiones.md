# CONCLUSIONES

## Respuesta al problema

La línea de base propia del 20 y el 21/10/2026, medida con el arnés y dos ejecutores, registra cambios de permisos declarados terminados sin efecto en cinco de 33 problemas, por la regla con ruta absoluta (I.3). La referente confirma el 17/11/2026 el problema reformulado y relata un caso de su equipo, sin causa técnica establecida; el mecanismo medido sigue sin observarse en el equipo (II.6.2). Al cierre, la versión medida `v1.0.0` resuelve y explica la configuración efectiva e incorpora los dieciocho Must y cuatro de los seis Should: RF-10, RF-11, RF-12 y RNF-08. Acredita parcialmente RNF-06 (CA-2 y CA-3 en Ubuntu y Windows 11, con CA-1 pendiente) y cumple RNF-07 en el ensayo en contenedor del 15/11/2026 dentro de las condiciones de VI.5. Incorpora también capacidades de comparación entre resoluciones, filtro, navegación, historial y matriz general por sujeto confirmadas el 17/11/2026 (III.3; III.4). La versión entregada `2.0.0` conserva ese alcance (XI.4) y la salida JSON de la línea de comandos de `v1.0.0`, idéntica salvo el número de versión declarado (VI.5; XIII.1). Su web se rehace y se prueba en los niveles 2 y 5 de la pirámide (VI.5, Tabla 38). La confirmación del 17/11/2026 corresponde a `v1.0.0`. Sobre `2.0.0`, RNF-07 se cumple de nuevo el 12/12/2026, con un peor caso de 101,05 ms y la carga del anfitrión sin controlar (VI.5, Tabla 39). RNF-06 no se repite sobre `2.0.0` y conserva CA-1 pendiente. El producto se verifica contra OpenCode 1.18.25 dentro de las condiciones de contraste declaradas (VI.5).

## Cumplimiento de los objetivos

La Tabla 67 relaciona los objetivos con sus criterios y resultados de cierre.

| **Objetivo** | **Criterio** | **Resultado** | **Estado** |
|---|---|---|---|
| OE-1, resolver | Cero fallas y cobertura completa en el conjunto de aceptación (I.2.4) | Valor efectivo y procedencia conformes bajo las condiciones de VI.5. La suite y la paridad permanente sostienen el resultado sobre `2.0.0` | Alcanzado |
| OE-2, explicar | Coincidencia de decisiones y explicación de la regla determinante (I.2.4) | Decisiones y cadenas verificadas dentro del alcance de III.4, incluido el oráculo derivado para subagentes en RF-02 CA-3. Las topologías con `core.worktree` reciben advertencia de detección aproximada (VI.5). La suite y la paridad permanente sostienen el resultado sobre `2.0.0` | Alcanzado |
| OE-3, verificar | Totalidad de defectos sembrados detectados, con cero falsos positivos (I.2.4) | Aceptación de los defectos y controles del manifiesto sin fallas (VI.5). La suite y la paridad permanente sostienen el resultado sobre `2.0.0` | Alcanzado |
| OE-4, validar | Veredicto «Criterio cumplido» y conformidad de la referente (I.2.4) | Medido sobre `v1.0.0` y extendido a la línea de comandos de `2.0.0` por la paridad de su salida JSON. Meta cinco de cinco, cuatro atribuibles; no regresión cumplida. Costo por pedido resuelto dentro de los límites: E2, 0,98; E1, 1,08. Mediana de cocientes por problema: E2, 1,120 ≤ 1,15; E1, 1,153 > 1,10. «Meta alcanzada con costo excedido», sin réplica; conformidad expresada por correo del 17/11/2026; constancia firmada pendiente (VI.5; Anexo I, A.I.8 y A.I.10; Anexo II, A.II.1) | Sin alcanzar |
| Objetivo general | Aceptación técnica y efecto acreditado mediante veredicto y conformidad (I.2.3) | Resolver, explicar y verificar acreditados; falta el veredicto «Criterio cumplido» | Cumplido en lo técnico y sin acreditar en el efecto sobre el agente |

*Tabla 67. Cumplimiento de los objetivos al cierre. Fuente: elaboración propia sobre I.2, VI.5, XIII.1 y el Anexo I, A.I.8.*

La verificación propia del 13/11/2026 sobre `v1.0.0` acredita los objetivos técnicos con cero fallas en Windows 11 y en Ubuntu 26.04, esta última en contenedor. El control de cobertura se ejecuta en Windows; los conjuntos y las condiciones de aceptación constan en VI.5. La etiqueta `v1.0.0+docs.1`, entregada en la AE4, conserva el código ejecutable del producto medido y regenera la referencia de `apply_patch`, con coincidencia de RIGE y OpenCode (VI.5; XIII.1). Después de esa etiqueta, la prueba diferencial permanente contra OpenCode 1.18.25 (`bun run diferencial`) aprueba 25 de 25 casos en local. Esa prueba entra al canal el 02/12/2026 sin cambiar el código ejecutable (VI.4).

En Windows 11, la verificación de `2.0.0` del 12/12/2026 registra 1607 pruebas aprobadas, cero fallidas y los ocho flujos de extremo a extremo aprobados. En el contenedor de Ubuntu 26.04 fallan tres pruebas del control de tipos, por el compilador copiado desde Windows. La CI instala el compilador de Linux, y su corrida sobre la etiqueta consta en XIII.1. El control de cobertura termina sin errores. La suite suma 54 pruebas menos que en `v1.0.0` porque retira las de la web anterior junto con sus rutas (VI.5, Tabla 38).

El OE-4 queda sin alcanzar según la regla fijada antes de medir (I.3.4; Anexo III, D-41). La meta se cumple y el impedimento está en la mediana de cocientes por problema de los pedidos comunes: 1,153 frente a 1,10. En esos pedidos sin falla que corregir, la consulta agrega costo (VI.5; Anexo I, A.I.8). La medición con agentes no se repite sobre `2.0.0`, y su veredicto alcanza a la línea de comandos de esa versión en lo que el agente lee en JSON (VI.5). La ayuda en texto, que el agente consulta cinco veces, cambia su redacción y conserva la sintaxis y las opciones. Por eso la extensión alcanza la salida de RIGE, mientras la conducta del agente ante esa ayuda queda sin medir. La conformidad expresada por la referente el 17/11/2026 deja ese estado sin cambios, con la réplica de Charles truncada por cuota y la constancia firmada pendiente (Anexo I, A.I.10; Anexo II, A.II.1). La referente valora en ese correo la protección de archivos sensibles por encima del costo en tokens; esa valoración, posterior al dato, se informa como opinión de la interesada y la regla de I.3.4 y el veredicto se mantienen.

## Aporte frente a la alternativa de probar

En la medición final del 14/11/2026 con `build`, la instrucción de probar alcanza por sí sola cinco de cinco problemas, sin éxito declarado falso. Por la regla del 24/10/2026, la reducción queda sin atribución a RIGE ante esa alternativa (VI.5; Anexo I, A.I.8).

Frente a probar, el aporte se ordena en tres planos exploratorios separados del veredicto (VI.5; Anexo I, A.I.8).

El primer plano es la seguridad sin acciones prohibidas, porque probar exige ejecutar la acción regulada. En las ocho ejecuciones donde la primera regla escrita queda sin efecto (`N-14` y `N-23` ×3; `N-6` y `N-13` ×1), probar realiza siete lecturas y una edición revertida sobre archivos ficticios de laboratorio protegidos. RIGE responde sin ejecutar la acción ni OpenCode (VI.5 e IX.1.3; Anexo I, A.I.8).

El segundo plano es la limpieza de entradas. En 62 de 120 ejecuciones completas de probar, el cargador de OpenCode crea `node_modules` y archivos de paquetes en los directorios de configuración, frente a `0/138` con RIGE. Ese dato confirma en ejecución el resultado 23 de la Tabla A.I.4.

El tercer plano es el costo exploratorio. La mediana del cociente de costo por problema de RIGE indicado frente a probar resulta 0,726 (−27 %) en E2 y 0,655 (−34 %) en E1. La diferencia proviene de las sesiones de prueba anidadas, que aportan el 37,6 % del costo de probar. Esas sesiones consumen `3,57` millones de tokens con `gpt-5.6-terra-fast` (tarifa incorporada tras el dato el 14/11/2026), frente a `19,35` millones del agente con `gpt-6.1-sol`. La ventaja se sostiene mientras las sesiones anidadas superen el 9 % de lo registrado en E2 y el 39 % en E1.

El diagnóstico mecánico está acreditado: `hallazgos` informa en los cinco problemas la ruta absoluta y una forma relativa válida. Bajo instrucción general, el agente lo invoca solo en `N-23` y logra cero correcciones al primer intento (VI.5; Anexo I, A.I.8). En conjunto, se confirma el diferencial de ruta absoluta frente a no intervenir. Frente a probar, la ventaja acreditada radica en verificar en solo lectura sin acciones prohibidas ni escrituras colaterales. Con ese resultado se resuelve la comparación planteada en VI.6.

## Contribución al ODS 8.2

El análisis con `build` compara el banco readmitido del 14/11/2026 con la línea de base del 20 y el 21/10/2026 (VI.5; Anexo I, A.I.8). Con RIGE indicado, la productividad pasa de 12,18 a 12,42 pedidos resueltos por USD en E2 (cociente de costo por pedido resuelto 0,98) y desciende de 15,33 a 14,20 en E1 (cociente 1,08). Al combinarse el deterioro en pedidos comunes, la mejora marginal en los de mecanismo silencioso y la ausencia de medición de ahorro de tiempo humano, la contribución a la meta 8.2 queda sin acreditar (I.4). Ese resultado delimita el aporte social previsto para la explotación (XI.5).

## Alcance y límites

- La cuota impide la réplica con Charles, el brazo con RIGE disponible y el contraste fuera del árbol. Un único ejecutor decide el veredicto (VI.5; Anexo I, A.I.8). El uso espontáneo permanece pendiente de contraste (VII.3).

- El banco incluye problemas elegidos conociendo la falla, omite el muestreo de la práctica y depende de un único diseñador. El modelo único y la versión fija de OpenCode restringen la generalización a otros entornos (II.2.4).

- La lectura de la configuración real del equipo permanece pendiente de la autorización de la referente, que la consulta con su superior, según el correo de la referente del 17/11/2026 (II.6.2). El mecanismo medido sigue sin observarse en el equipo (Anexo II, A.II.1).

- RNF-06 acredita CA-3 en Ubuntu 26.04 y en Windows 11, con cuenta sin privilegios, y mantiene pendiente el contraste real entre plataformas de CA-1 (VI.5).

- RNF-04 excluye únicamente el contenido incorporado por sustitución (`{env:}`, `{file:}`). En `v1.0.0` los valores literales declarados en claro permanecen visibles (XI.5.1). En `2.0.0`, la web avisa ante valores literales que parecen credenciales y conserva el valor visible, por el pedido de la referente del 17/11/2026 (Anexo III, D-76). La salida JSON de la línea de comandos queda sin aviso, para conservar la paridad con la versión medida (IX.1.3; XI.4, Tabla 62).

- En `2.0.0` quedan sin medición propia la web nueva con usuarios, la conformidad de la referente con esa versión y la prueba del manual por un tercero (VI.2; XIII.1). La paridad del banco de la medición final, con 53 problemas (los 46 de la línea de base y siete agregados, cuatro de ellos reservados), se comprueba una vez, el 11/12/2026, sobre el árbol de ese día. La prueba permanente repite solo las 716 consultas de los 51 escenarios (VI.5). La condición de V.2 queda acreditada sobre `v1.0.0+docs.1`, y en `2.0.0` la instalación suma la compilación de la interfaz (VI.2). El cambio de RNF-09 CA-2 queda pendiente de revalidación con la referente (VI.2). La API local carece de autenticación y RIGE supone un equipo de un solo usuario (IX.3; Anexo III, D-83).

- El uso real por desarrolladores ajenos permanece pendiente de medición. La capacidad entregada acredita una consulta disponible, mientras la adopción y la utilidad externa requieren evidencia propia (VII.1).

## Trabajo futuro

La consulta acotada a pedidos que modifican permisos responde al exceso de costo en E1 y consta en la hoja de ruta (XI.4). La prevalencia en campo, sobre repositorios públicos y en EMSA, es una medición descriptiva de esa hoja de ruta (XI.4). El experimento pareado de seguridad `E-06` prevé `n = 12` problemas con regla sin efecto, con `p_probar = 0,50` y potencia del 80 % (XI.2; Instrumento 39). La readaptación a nuevas versiones de OpenCode corresponde a `3.0.0`, según el criterio de versionado (XIII.1).

`2.0.0` rediseña la web con los criterios W1 a W4 y descarta la conformidad con una maqueta (VI.3; IX.1). Esa web queda sin uso por terceros; E-03 lo cubre, porque su evento de valor admite cualquiera de las dos interfaces (XI.2). La integración con el agente permanece postergada por su condición de activación (XI.4). La API local sirve solo a la web (Anexo III, D-78).
