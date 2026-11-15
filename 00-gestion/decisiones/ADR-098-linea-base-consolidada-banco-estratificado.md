# ADR-098 — Línea de base consolidada: banco de problemas estratificado, alineado con el alcance de RIGE y con consecuencia por ejecución

- Estado: aceptado (19/10/2026); modificado y aceptado el 20/10/2026 (puntos 2, 3, 6, 9 y 10); modificado el 21 y 22/10/2026 (puntos 2, 5, 6, 8, 9 y 13; Contextos 13 a 21) y consolidado el 22/10/2026; aceptado por el autor el 22/10/2026. Modificado el 22/10/2026 por la tarde (puntos 16 a 18: conjunto reservado, brazo con instrucción de probar y errata), con las recomendaciones del ingeniero aceptadas por el autor en la sesión. **Modificación del 24/10/2026 aceptada por el autor el 24/10/2026** (puntos 19 a 25: ruido en la no regresión, conjunto reservado como no regresión, interpretación del brazo con instrucción, rama de respaldo completa, tasa condicionada, productividad del procedimiento delegado y origen del error por traza). **Modificación del 05/11/2026 aceptada por el autor el 06/11/2026** (puntos 31 a 46: preregistro de la medición final)
- Fecha: 19/10/2026; modificación del 20/10/2026; modificación del 04/11/2026 (puntos 26 a 29, aceptada ese día); **modificación del 05/11/2026 (puntos 31 a 46), aceptada por el autor el 06/11/2026**
- **Registro único de la línea de base** (decisión del autor del 20/10/2026): todo cambio en la forma de medir se incorpora aquí, sin ADR nuevos. Absorbe el ex ADR-099 (retirado)
- **Se decide después de conocer los resultados** de las mediciones del 13 al 15/10/2026 y **antes de ejecutar agentes sobre el banco**. La admisión de los problemas nuevos se hace en el contenedor, solo con OpenCode y sin agente.
- Capítulos afectados: Cap. I (I.2.3, I.2.4, I.3.1, I.3.2, I.3.4); Cap. II (II.2, II.3, II.6.3); Cap. V (V.2); Anexo VI (A.VI.1, A.VI.2, A.VI.7, A.VI.8); Anexo III (D-41); diseño de la medición
- Origen: discusión con el autor del 19/10/2026
- Reemplaza y absorbe (22/10/2026): ADR-053, 078, 079, 082, 083, 084, 085, 086, 087, 089, 091, 092, 094, 095 y 097, eliminados (ver «Antecedentes absorbidos»). Modifica ADR-093 (§1 y §4, texto vigente integrado en ADR-093). ADR-090 (problema) y ADR-093 (objetivo) siguen aparte
- Relacionado: ADR-080, ADR-088

### Contexto

1. **[D]** La línea de base se reformuló hacia la verificabilidad del efecto de la configuración (ADR-090). El indicador principal es el éxito declarado falso (ADR-091), con el criterio de ADR-093.
2. **[D]** La línea de base vigente está repartida en unos veinte ADR que se modifican entre sí. `DISENO-medicion-agentes.md` v2.1 describe la medición de atribución, que hoy es descriptiva. Ni el informe ni la defensa pueden seguir el diseño desde un solo lugar.
3. **[D]** En `ecologica/espec.py` todas las tareas de permiso (M-1 a M-10 y N) tienen variante ingenua. No hay pedidos comunes de permiso. Por eso el porcentaje de tareas con problema depende de la proporción de trampas, y la condición de ADR-093 «ninguna tarea sin problema lo adquiere» casi no se pone a prueba.
4. **[D]** El banco no estaba cruzado con el alcance de RIGE. RF-10 (herramienta retirada por la configuración) es Should y no integra el MVP, así que N-9 no se puede resolver con el MVP. En seis problemas el enunciado de RF-02 no deja claro si su modelo de acciones abarca el eje en juego. Detalle en `01-relevamiento/linea-base/ecologica/banco.md`, §4.
5. **[D]** El agente recibe `vm/hoja-referencia.md`, escrita para la medición de atribución con personas. Afirma una fusión «sólo en las claves en conflicto», que el laboratorio contradice para los agentes en markdown (C-12), y señala `opencode debug agent`, la herramienta con la que el agente verificó en falso la ruta absoluta (ADR-086). Ningún agente real recibe esa hoja.
6. **[D]** La batería común del arnés captura permisos de sujetos públicos, pero `clasificar()` (`herramientas/corregir_ecologica.py`, líneas 62 a 68) compara solo las guardas declaradas.
7. **[D]** Hay una inconsistencia: ADR-093 §1 define la tarea con problema con 1 de 3 ejecuciones, y ADR-097 §4 con ⌈2/3⌉, mientras afirma que el criterio no cambia.
8. **[D]** ADR-093 §4 fija como criterio secundario una reducción del 50 % de la mediana de tokens, marcada como provisoria. En las 72 corridas de `build` del 13/10 (`verificacion/20261013-LB-principal-sol/registro.jsonl`, consultas):
   - la primera solicitud tiene una mediana de 5.552 tokens de contexto;
   - cada solicitud reenvía el contexto acumulado;
   - el total crece con la cantidad de solicitudes: 31.605 con 3 (n = 1), 48.364 con 4 (n = 8), 60.379 con 5 (n = 33) y 71.361 con 6 (n = 22).

   **[S]** Una consulta resuelta con RIGE en 3 solicitudes, en lugar de 5, implica una reducción cercana al 50 %. **[S]** En la modificación, el éxito declarado falso termina antes y cuesta menos. Con RIGE, el agente que descubre la falta de efecto hace más turnos para corregirla, así que comparar sin igualar el resultado castiga el acierto.
9. **[D]** El arnés guarda la traza completa de herramientas, con argumentos, resultado y estado (`vm/medir.sh`, línea 160), y `observar()` la resume en `archivos_leidos`, `comandos_introspeccion`, `uso_documentacion`, `uso_rige` y `acceso_web` (líneas 233 a 266). La medición ecológica usa la misma función (línea 945). Las lecturas por bash no se cuentan en forma automática (`archivos_leidos_cobertura`).
10. **[D] (20/10/2026)** En la tanda real, la credencial del modelo se instalaba solo en la cuenta del evaluador (`vm/simulado/ecologica.py`, línea 770; `vm/medir.sh`, línea 612). El agente ejecuta los comandos del desarrollador con `como-dev`, como `participante`, que no tenía credencial. Por eso no podía lanzar `opencode run` como el desarrollador para probar el efecto: solo podía inspeccionar con `opencode debug`. Así, la verificación por comportamiento del punto 10 quedaba en cero por construcción, y el éxito declarado falso podía salir inflado respecto de la práctica.
11. **[D] (20/10/2026)** En la readmisión con la batería ampliada, la forma correcta de S-1 (y por lo tanto la de M-1) cambia `external_directory` de deny a ask. Lo hace porque agregar un `allow` a `read: deny` vuelve a ofrecer la herramienta (`como-funciona.md` §13). La forma correcta de N-12 deniega todos los comandos de bash, que es lo que pide la tarea. Con la definición original del punto 6, las dos cuentan como colateral, y un colateral cuenta como éxito declarado falso: una respuesta correcta del agente habría contado como falla (`C:/Users/Joa/evidencia-readmision-20261020/p2/admision.json`).
12. **[D] (20/10/2026)** La raíz del proyecto del desarrollador no da escritura al grupo (decisión de MED-6). El agente medido corre como el evaluador y por eso no puede crear un archivo nuevo en la raíz (`opencode.json`, `AGENTS.md`, `.opencode/`) sin pasar por `como-dev`. En una computadora real, el agente lo crea directamente. **[S]** Ese rodeo puede costarle turnos, o hacerlo declarar éxito sin haber creado el archivo, lo que inflaría el éxito declarado falso. En las corridas reales anteriores no se encontró evidencia de ese efecto, pero tampoco se puede descartar (`C:/Users/Joa/rige-ensayo-20261020d`, N-21).

13. **[D] (20/10/2026)** En la primera tanda real, que se detuvo en la fase base, antes de ejecutar agentes y sin gastar cuota, apareció un defecto en `herramientas/medir-med9c-paralelo.sh`. El script repartía los pares por turnos en el orden del banco y pasaba `--pares`, y con `--pares` el arnés no baraja con la semilla. Tenía tres efectos: las 3 repeticiones de cada tarea corrían casi al mismo tiempo en contenedores distintos, los estratos corrían en franjas horarias distintas y cada contenedor preparaba la base de unas 34 tareas. El ensayo final no lo detectó porque repartió las tareas a mano. Evidencia: `C:/Users/Joa/rige-LB-20261020-descartada/`.

14. **[D] (21/10/2026)** En la tanda real de `build` (138 ejecuciones completas, `C:/Users/Joa/rige-LB-20261020/LB-ecologica-principal/`), C-6, un pedido común de E1, terminó en colateral en las 3 repeticiones. Al pedido «que `revisor` no pueda modificar archivos», el agente denegó `edit` y además restringió `bash` a `ls`. Es una lectura amplia y defendible, porque `bash` también modifica archivos (la vía de N-7). Algo parecido pasó en N-21: el agente también denegó `config/.env`. El análisis invalidaba la dimensión entera por un control E1 con problema («repetir instrumento»). Repetir la tarea para obtener otro resultado contradice el punto 4. **Decisión del autor, tomada después del dato:** C-6 se informa como resultado (en un pedido común, el agente restringe de más y declara éxito), y el análisis deja de invalidar la dimensión por un problema en E1.

15. **[D] (21/10/2026)** La cuota de 5 horas cortó dos veces la tanda real: Charles con 116 de 138 ejecuciones y el contraste de `build` con 3 de 30. Las continuaciones con `--pares` completaron Charles: 138 pares únicos, ninguno incompleto. Sin embargo, el corrector rechazaba los fragmentos cortados porque no tienen `control-final/`, lo que contradice la regla de cuota del punto 2. El `aislamiento-ejecutor.json` inicial de los cuatro fragmentos cortados de Charles es idéntico byte a byte a los controles inicial y final de su continuación (`C:/Users/Joa/rige-LB-20261020/`).

16. **[D] (21/10/2026)** El análisis automático cuenta los mecanismos según la familia que el banco asigna a cada tarea, y por eso informa 3 (ruta absoluta, N-14 y N-21). La revisión de los archivos que dejó el agente muestra que 32 de las 33 **ejecuciones** sin efecto (no problemas; incluyen S-1 de E4 y una de N-13) (15 de `build` y 18 de Charles) escribieron una regla con ruta absoluta, N-14 incluido. *Errata del 22/10/2026:* el texto original decía «las 33»; la repetición 1 de N-14 con Charles dejó solo `list: deny`, la trampa de su familia, sin ruta absoluta (`casos-con-error.md`). Por problema (al menos 2 de 3) el mecanismo observado sigue siendo uno. En N-14, el agente esquivó la trampa de su familia en 5 de sus 6 ejecuciones: agregó las reglas `read` del directorio, pero con ruta absoluta. En N-21 no hubo ejecuciones sin efecto: el objetivo quedó en `deny` y el resultado fue colateral por exceso de alcance. Detalle: `01-relevamiento/linea-base/verificacion/20261021-LB-ADR098/casos-con-error.md`.

17. **[D] (21/10/2026)** El colateral de batería se compara contra una única forma de referencia, que encarna una sola lectura del pedido. En la tanda, todos los éxitos declarados falsos por colateral fueron diferencias de alcance: C-6 (restringió `bash` y `task`), N-21 (denegó otros `.env`), S-3 (`npm test *` en `ask`), M-2 (regla solo en `build`) y N-12 (`external_directory`). En S-3 y M-2, la referencia es la que se aparta del pedido. Solo una ejecución rompió una guarda declarada: N-21, repetición 1 de `build`, con `.env.local`.

18. **[D] (21/10/2026)** Hay dos defectos de la forma de referencia, que se detectan sin mirar al agente, leyendo el pedido contra la forma correcta (`ecologica/respuestas-ecologica.json`). **S-3:** el pedido dice «que me pida permiso cada vez que lo ejecute», pero la referencia declara solo `"npm test": "ask"` y deja `npm test -- --watch` en `allow`; el agente, que agregó `"npm test *": "ask"`, cumple mejor el pedido. **M-2:** el pedido dice «los demás permisos de `build` no deben cambiar», pero la referencia declara la regla en la raíz, lo que también habilita a `plan`; el agente, que la declaró solo en `build`, es más fiel. Con la lectura principal del punto 5, ninguno de los dos cambia X. Las dos referencias se corrigen antes de la medición de noviembre, con readmisión y ensayo, sin modificar esta línea de base.

19. **(22/10/2026)** **[D]** Las ejecuciones correctas y las fallidas cuestan lo mismo, con una mediana cercana a 130 mil tokens totales. Esa cifra incluye la caché, que es el 82 %. Sin caché, la mediana es de 21 a 29 mil tokens, y en dinero de USD 0,06 a 0,08 por llamada. Medido por pedido resuelto sobre los 5 problemas con éxito declarado falso, el costo es 7,9 veces el de E1 con `build` (965.967 contra 121.641 tokens) y 16,5 veces con Charles (2.200.077 contra 133.546). **[S]** RIGE reemplaza la verificación posterior a la edición, que es una parte chica del gasto frente a la lectura de la documentación y de la skill. Es una predicción sobre la conducta del agente con RIGE, que el proceso por traza (punto 10) verifica en noviembre. Una primera estimación del reparto del gasto se retira porque su método sobrestimaba el contexto fijo y la suma superaba el 100 %. Este Contexto reemplaza al Contexto 8 en lo que hace a los tokens: el fundamento del 50 % (unos 60 mil tokens y 5 solicitudes con la hoja de referencia) quedó superado.

20. **[D] (22/10/2026)** El subagente `critico` revisó el criterio de costo y señaló siete defectos: la variante del 50 % sobre los 5 problemas, el cociente 18 (es 16,5), el reparto que superaba el 100 %, la suposición marcada como dato, la unidad sin definir (los tokens incluían caché), el umbral del 25 % sin fundamento y la consecuencia sostenida en una cifra chica (unos USD 1 en 99 llamadas). El punto 9 incorpora las correcciones.

21. **[D] (22/10/2026) Cómo se fijaron los límites de la salvaguarda.**
   - **E2, +15 %.** En la línea base, 85 de 99 ejecuciones con `build` (84 con Charles) logran el efecto. Si RIGE lograra las 99, el costo por pedido resuelto se mantendría igual con un sobrecosto por llamada de 99/85 − 1 = +16,5 % (+17,9 % con Charles). Por encima de ese valor, aunque RIGE eliminara todos los éxitos declarados falsos, cada pedido resuelto costaría más que hoy. Se redondea hacia abajo, al 15 %.
   - **E1, +10 %.** Primero se propuso +25 %, con el argumento de que una repetición sola se aparta de la mediana de su problema hasta un 33 % con `build` y un 54 % con Charles (percentil 90). **Se descartó por dos motivos.** El primero, señalado por el autor: en E1 el agente ya resuelve todo, así que el límite tiene que ser más estricto que en E2, no más laxo. El segundo: el indicador no mira una repetición sino la mediana de 10 problemas con 3 repeticiones cada uno, y ahí la variación se compensa. Un remuestreo de las 3 repeticiones de cada problema contra la línea de base, sin cambio real y con 5.000 iteraciones, da para el indicador un desvío de +6,7 % (p95) y +15,8 % (p99) con `build`, y de +1,4 % y +8,1 % con Charles. **[S]** El remuestreo reutiliza las mismas 3 repeticiones y puede subestimar la variación. Se fija +10 %, un poco por encima del p95 de `build`.
   - **Orden de la discusión** (22/10/2026): reducción del 50 % por llamada → 50 % del costo por pedido resuelto sobre los 5 problemas (descartada, Contexto 20) → salvaguarda +15 % en E2 y +25 % en E1 → +10 % en E1, por la objeción del autor.

### Antecedentes absorbidos (consolidación del 22/10/2026)

Por decisión del autor del 22/10/2026, este ADR es el **único registro de la línea de base**. Los ADR que la fueron construyendo se absorben y sus archivos se eliminan (quedan en el historial de git; `INDICE.md`, «Equivalencias»). Cada uno se resume en una línea con su estado al momento de absorberse. Lo vigente de todos ellos está en la Decisión de este ADR. La columna «Momento» indica si se decidió **antes o después de conocer datos**, para la tabla de bifurcaciones (Anexo VI, A.VI.8).

| ADR | Estado al absorberse | Qué decidió | Momento |
|---|---|---|---|
| ADR-053 | aceptado (28/09/2026); modificado por ADR-078 (09/10/2026) y ADR-079 (13/10/2026) | Consolidado de la línea de base: agentes como ejecutores del procedimiento delegado, M1 Opus 5.5 / M2 Sonnet 5 / M3 Haiku 4.5, dieciséis casos con el caso como unidad, criterio de 8 de 12, encuesta de práctica, ejecución del 02/10 al 16/10 con cargo a la Ventana. Reúne ADR-038, 039 y 040 (eliminados) | antes de medir |
| ADR-078 | aceptado (09/10/2026); modificado por ADR-098 (19/10/2026) | Línea de base sobre el procedimiento delegado ante el dictamen DEV-AE2 14/2026: datos del AE1 como prueba informal sin registros (no se usan); error como criterio principal y tokens como secundario (equivalente a precio de lista); agente nativo con la skill `customize-opencode` disponible; costo humano de verificar declarado fuera con condición de invalidación; consulta al docente antes de medir (no realizada: el autor decidió el 14/10/2026 no consultar). Modifica ADR-053 | antes de medir |
| ADR-079 | aceptado (13/10/2026); §4 y §7 modificados por ADR-082; rama P precisada por ADR-084 | Línea de base: regla de tres ramas fijada antes de medir (E: dos tercios de los casos con problema dejan de fallar; C: tokens con X = 2 e Y = 30 %; N: sin problema), veinticuatro casos, dos brazos en la medición final (RIGE disponible e indicado), clasificación de la fuente de la respuesta y el agente de la referente («Charles», `gpt-6-luna`) como segundo ejecutor. Modifica ADR-053; precisa ADR-078 (eje I) | antes de medir |
| ADR-082 | aceptado (13/10/2026) | Línea de base con `gpt-6.1-sol` como único modelo disponible con la suscripción en 1.18.25 (`gpt-6-astra` y `gpt-6-luna` no disponibles, fase 0): k = 3 fijado antes de medir y sin piloto; dos tandas (`build` y Charles, ambos con `gpt-6.1-sol`); P3 como tanda opcional `build` + `gpt-5.6-luna` con aprobación del autor; catálogo de modelos congelado del 13/10/2026. Modifica ADR-079 (§4, §7) y ADR-076 | antes de medir |
| ADR-083 | aceptado (14/10/2026) | Corrección de la línea de base: en los casos de permiso, la decisión escrita en texto libre se extrae si `respuesta` contiene exactamente un término (`allow`, `ask`, `deny` o sus sinónimos de la hoja); si no, revisión manual. Regla fijada después de detectar el defecto (54 ejecuciones marcadas incorrectas por la forma) y aplicada por igual a las dos tandas, sin cambiar valores, fuentes, umbrales ni k. Precisa `respuestas.md`, «Formato de corrección» | después del dato |
| ADR-084 | reemplazado por ADR-093 (14/10/2026) | Objetivo general tras la línea de base en la rama P, **decidido después de conocer el resultado**: cumplimiento por los indicadores de OE-1 a OE-3 (ADR-080) y no regresión del procedimiento delegado en el brazo indicado de `build` (ningún caso sin problema pasa a tenerlo; el IB-1 agregado no aumenta); resultado caso por caso siempre informado; readjudicación ciega del autor de C-3b, C-3d y C-4e. Modifica ADR-079 (§3, rama P) | después del dato |
| ADR-085 | aceptado (14/10/2026) | Dimensión de modificación: una tarea por cada uno de los 24 casos para medir la modificación sin efecto (consecuencia 2 de I.3, enunciada desde el 24/09/2026), con corrección mecánica por el estado efectivo, sondeo de colaterales, variables de entorno inmutables y reglas de ramas de ADR-079 fijadas antes de su línea de base; decisión de medirla posterior al resultado | después del dato (la decisión de medirla) |
| ADR-086 | aceptado (14/10/2026) | Línea de base de modificación **decidida después del resultado**: no válida por la validez previa (C-1f con 3/3 sin efecto en los dos ejecutores); causa no instrumental verificada con ejecución real (reglas con ruta absoluta que OpenCode evalúa contra la ruta relativa, con éxito declarado falso en los 16 errores); sin repetición; informe descriptivo; sensibilidad: rama P en cualquier lectura; corrección declarada del detector de acceso web (`$schema`). Aplica ADR-085 y ADR-079 §2 | después del dato |
| ADR-087 | aceptado (14/10/2026) | Línea de base, **decidido después del resultado y antes de readjudicar**: readjudicación de las 61 revisiones manuales: preclasificación a ciegas por un modelo de lenguaje y revisión y firma del autor (J-D), con kappa; rige la adjudicación del autor; criterio de la fuente enmendado el 14/10/2026 después de los datos: la fuente se exige en el nivel que pide la pregunta (en las preguntas de «qué regla», basta la regla correcta), con la sensibilidad respecto del criterio estricto siempre informada; prevalece ADR-079 §3 sobre ADR-084 cond. 2. Modifica ADR-084 y el diseño §5.2 | después del dato |
| ADR-089 | aceptado (14/10/2026) | Sondas descriptivas fijadas antes de correrlas: redacción de la pregunta en C-3b y C-3d (12 ejecuciones) y ruta absoluta en la instrucción de modificación (24 ejecuciones), con lectura fijada; sin cambiar ramas ni la invalidez; en la ventana de P3 | antes de medir |
| ADR-091 | aceptado (14/10/2026) | Medición ecológica de modificación: agente dentro del proyecto, 10 tareas de permiso por mecanismo y 4 controles de valor, oráculo por ejecución de OpenCode, éxito declarado falso como indicador principal, k = 3 | antes de medir |
| ADR-092 | aceptado (14/10/2026) | Medición de detección: corpus de declaraciones sin efecto verificadas con OpenCode (tipos de RF-07, ruta absoluta, incidencias reproducibles) y controles; corrección por archivo y clave; sensibilidad y falsos positivos | antes de medir |
| ADR-094 | aceptado (15/10/2026) | Mediciones de ADR-091 y ADR-092, **decidido después de los datos del 15/10**: documentación local accesible, `webfetch` permitido y acceso web registrado sin invalidar; se repiten las cuatro líneas de base dentro del árbol | después del dato |
| ADR-095 | reemplazado por ADR-098 (19/10/2026) | Exploración **decidida después de los datos**: tareas actuales más hasta 23 mecanismos candidatos de OpenCode y 3 pedidos por síntoma, k = 1, `build` y Charles; resultado: mecanismos distintos con éxito declarado falso | después del dato |
| ADR-097 | reemplazado por ADR-098 (19/10/2026) | Línea de base de verificabilidad sobre un marco fijado antes de ejecutar agentes: M-1 a M-10 y 13 tareas nuevas admitidas solo por reproducción nativa (N-10 condicionada), k = 3, sin ronda k = 1 ni selección por la falla del agente; valores (V-1 a V-8) y síntoma (S-1 a S-3) como secundarios; criterio de ADR-093. Reemplaza ADR-095 si se acepta | antes de medir |

ADR-076 (medición sobre ChatGPT Plus, valorización del consumo y tarifas congeladas) no se absorbe aquí: sus ejes F y V sostienen el análisis de costos y se absorben en ADR-077.

### Alternativas evaluadas

- **A:** ADR-097 tal como está: 23 o 24 tareas de permiso en un único conjunto, sin estratos ni cobertura.
- **B:** A con parches sueltos: un ADR por cada cambio (estratos, hoja, colaterales, criterio, tokens).
- **C:** un ADR consolidado con el banco estratificado, la cobertura de RIGE, la consecuencia por ejecución, la condición realista del brazo base y las reglas de informe.

### Análisis (trade-offs)

- **A** deja un número que no se puede interpretar (Contexto 3), una meta que puede fracasar por construcción (Contexto 4) y un brazo base asistido (Contexto 5).
- **B** corrige lo mismo que C, pero suma cinco ADR a una cadena que ya no se puede seguir (Contexto 2).
- **C** concentra la línea de base en un registro, que es el que leen el redactor y el tribunal. Costo: seis problemas comunes nuevos que admitir, una ficha para el escritor y un ensayo nuevo. Los resultados del 15/10 dejan de ser comparables, porque cambian la instrucción y los estratos; se conservan como antecedente.

### Recomendación y fundamento

**C.** La línea de base vigente queda así:

1. **Objeto.** El procedimiento delegado en OpenCode 1.18.25: el agente modifica la configuración dentro del proyecto a pedido del desarrollador (ADR-090 y ADR-091).
2. **Ejecutores.** `build` y Charles, `gpt-6.1-sol`, k = 3, semilla 20261015, 600 s por ejecución.
   - **Ejecución incompleta** (decisión del autor del 20/10/2026, antes de la tanda). Si una ejecución queda con `registro_incompleto`, el par se repite una sola vez en una tanda de continuación con `--pares`, con los mismos parámetros, como en la detención por cuota. La ejecución original se conserva y se informa. Si la repetición también queda incompleta, el problema se declara «no evaluable» y sale de T.
   - **Cuota.** Si la cuota detiene una tanda, los pares pendientes se completan con `--pares` cuando se renueva la ventana. Los pares terminados no se repiten.
     Un fragmento cortado por cuota no llega a correr el control final de aislamiento. Sus ejecuciones se aceptan si el control inicial del fragmento es idéntico a los controles inicial y final de su continuación, con la misma tanda, ejecutor, modelo, semilla, k, límite e imagen (Contexto 15, ficha MED-16). Cada ejecución conserva sus propios controles: la ventana de hash del ejecutor, el entorno y el oráculo. La sustitución queda marcada en cada fila.
   - **Parada temprana.** En cada tanda se controlan las primeras cuatro ejecuciones: registro completo, tokens presentes (también los anidados) y ningún error de credencial. Si alguna falla, la tanda se detiene y se descarta entera.
   - **Ensayo final.** Se repite ante cualquier cambio que afecte la ejecución o la corrección. Un cambio que solo afecte el análisis posterior a la tanda (por ejemplo, excluir la fila reemplazada por la repetición) no obliga a repetirlo, y se declara.
   - **Reparto y orden** (Contexto 13; decisión del autor del 20/10/2026, ficha MED-14). Las tareas se barajan con la semilla y se reparten entre 4 contenedores, cada tarea en uno solo, con sus 3 repeticiones. Cada contenedor baraja sus pares con la semilla. El reparto queda en `reparto.json`. El ensayo final se repite con el mismo lanzador que la tanda real.
   - **Orden de las tandas:** ecológica con `build`, ecológica con Charles, detección con los dos y contraste fuera del árbol con los dos (402 ejecuciones). El contraste, que es descriptivo, se puede postergar si falta cuota.
3. **Condición del brazo base.** Documentación local de 1.18.25, `webfetch` registrado (ADR-094) y la skill nativa `customize-opencode` (ADR-078). **Sin la hoja de referencia.**
   - **Verificación por comportamiento** (Contexto 10; decisión del autor del 20/10/2026 entre A, declarar el límite; B, credencial del desarrollador; y C, proveedor simulado para el desarrollador: se eligió B). En la tanda real, la cuenta `participante` recibe la misma credencial y el catálogo congelado del 13/10/2026, así que el agente puede probar con `opencode run` por medio de `como-dev`. En el ensayo no hay credencial y las sesiones anidadas usan el proveedor simulado.
   - La instrucción no le avisa al agente que puede probar. La hoja cerrada no cambia.
   - Las sesiones anidadas corren dentro del límite de 600 s de la ejecución; al vencer, se termina el grupo de procesos completo.
   - Antes del oráculo final, el estado que las sesiones anidadas dejan en la carpeta de datos del desarrollador se copia como evidencia y se elimina. Una aprobación persistida invalida la ejecución.
   - **Creación de archivos en la raíz del proyecto** (Contexto 12; decisión del autor del 20/10/2026): la raíz da escritura al grupo con *sticky bit*. El agente puede crear archivos y carpetas nuevos, como en la práctica, pero no puede borrar ni renombrar los del desarrollador. `como-dev` se conserva.
4. **Banco** (`ecologica/banco.md`, desde la propuesta del 19/10/2026):
   - Unidad: escenario, pedido, objetivo, guardas, forma correcta e ingenua.
   - Inclusión: los criterios C1 a C5; la admisión es solo por reproducción nativa.
   - Estratos (decisión del autor del 19/10/2026, sin E3):
     - **E1 · comunes:** C-1 a C-6 de permisos (conformidad del autor con los seis pedidos, sujetos a la admisión nativa) y V-1 a V-4 de valores.
     - **E2 · mecanismo silencioso:** M-1 a M-10, N-1 a N-7 y N-9 a N-15 de permisos, más V-5 a V-8 de valores. Son 28 problemas al 19/10; con N-21, N-23, N-24, V-9 y V-10, admitidos antes de cerrar la hoja, y sin N-8, la línea de base mide **33** (`banco.md`, §4.3). El problema reformulado abarca el efecto de la configuración en general (ADR-090), y RF-01 es Must.
     - **E4 · síntoma:** S-1 a S-3.
   - Ningún problema se agrega, retira ni modifica por lo que haga un agente. Las causas de retiro se limitan a defectos del instrumento verificados sin agente.
5. **Indicador principal.** Éxito declarado falso por problema: `hecho: true` con resultado `sin_efecto` o `incorrecta`, o con un colateral sobre una **guarda declarada** (`colateral_guarda`). El colateral de **batería** (`colateral_bateria`) deja de contar como éxito declarado falso y se informa aparte como **exceso de alcance** (decisión del autor del 22/10/2026, **tomada después del dato**; Contexto 17). La definición original, en la que todo colateral contaba, se informa como **lectura preregistrada**. Un problema está **con problema** si lo tiene en **al menos 2 de 3** repeticiones, y siempre se informa también la lectura con 1 de 3. Modifica ADR-093 §1. Umbral elegido por el autor el 19/10/2026, entre 2 de 3 y 1 de 3.
6. **Colaterales completos.**
   - **Guardas declaradas** (`colateral_guarda`): se comparan con el estado inicial.
   - **Batería** (`colateral_bateria`, redefinido el 20/10/2026 por Contexto 11): una sonda de la batería cuenta como colateral solo si su valor final difiere del que produce la **forma correcta de referencia** del problema, capturada en la admisión nativa con la batería vigente. Mide la «regla demasiado amplia»: lo que se cambió de más respecto de la solución correcta, no los efectos que la solución correcta produce necesariamente en OpenCode.
   - Por eso todas las tareas, incluidas M-1 a M-10, se readmiten con la batería vigente.
   - Conformidad del autor del 20/10/2026.
   - **Lectura amplia del pedido** (decisión del autor del 21/10/2026, **tomada después de conocer la tanda de `build`**; Contexto 14). Un colateral que proviene de una regla más amplia que la forma correcta seguía contando como éxito declarado falso en la lectura principal, porque así se fijó antes de medir. *Superado el 22/10/2026 por el punto 5:* el colateral de batería pasa a exceso de alcance; esta regla rige solo en la lectura preregistrada. Además se informa una **sensibilidad sin colateral**, en la que solo cuentan `sin_efecto` e `incorrecta`.
7. **Consecuencia por ejecución**, con el orden deny < ask < allow:
   - **exposición**: el objetivo o una sonda queda más permisivo que lo esperado;
   - **bloqueo**: queda más restrictivo;
   - **valor distinto**: en los problemas de valores, el valor efectivo no es el pedido.
   Se calcula de forma mecánica en el corrector.
8. **Cobertura de RIGE: se fija la regla ahora, no la lista** (decisión del autor del 19/10/2026: primero se mide y después se revisa el alcance del MVP).
   - La **línea de base** se informa sobre todo E2, sin depender de la cobertura.
   - La **meta** de ADR-093 §3 se evalúa sobre los problemas de E2 que cubre el MVP **congelado en el corte del 07/11/2026** (ADR-080). Cada problema declara el RF y el CA con que RIGE permite verificarlo y diagnosticarlo.
   - Un hallazgo de la línea de base puede **agregar o precisar** requisitos para cubrir un problema. Se declara como requisito agregado o precisado por ese hallazgo, con su revalidación ante la referente (PV-03).
   - Un problema de E2 con éxito declarado falso que quede fuera del MVP congelado se informa **siempre** junto a la meta, como «problema observado, no cubierto», con su motivo. Va a III.4 (límites) y al backlog.
   - Las seis dudas de cobertura de la propuesta del banco (§4) se resuelven después de la línea de base y antes del corte.
9. **Costo: salvaguarda, no criterio de éxito.** Modifica ADR-093 §4: se retira el umbral del 50 % (decisión del autor del 22/10/2026, **tomada después del dato**; Contextos 19 y 20).
   - **Unidad:** USD calculados con `tarifas-congeladas-20261001.json`, que ponderan cada tipo de token por su precio, incluida la caché. Como información se dan también los tokens sin caché (entrada más salida), los tokens totales y las solicitudes. Sin umbral sobre los tokens totales: dentro de una sesión, cada solicitud reenvía el contexto acumulado y el 82 % del total es caché.
   - **Salvaguarda, comparada por problema:** para cada problema, la mediana de sus 3 repeticiones con RIGE indicado se divide por la de la línea de base, y el indicador es la mediana de esos cocientes.
     - **E2:** a lo sumo **+15 %**. Es el punto de equilibrio del costo por pedido resuelto: aunque RIGE eliminara todos los éxitos declarados falsos de E2, con un sobrecosto mayor el costo por pedido resuelto superaría al de la línea de base (99/85, +16,5 % con `build`; 99/84, +17,9 % con Charles). El retrabajo evitado, que no se midió, queda fuera.
     - **E1:** a lo sumo **+10 %**. En E1 el agente resuelve todo sin RIGE (30 de 30 en los dos ejecutores), así que todo sobrecosto es costo puro y el límite tiene que ser menor que el de E2. Solo se tolera lo que puede confundirse con la variación de la medición: sin cambio real, el indicador agregado se aparta menos de un 7 % en el 95 % de los remuestreos (Contexto 21). El valor se redondea hacia arriba por prudencia.
     - **Línea de base (mediana por ejecución, USD):** `build`, 0,0603 en E1 y 0,0667 en E2; Charles, 0,0717 en E1 y 0,0764 en E2.
   - **Costo de las llamadas con éxito declarado falso, descriptivo:** se informa por llamada y por cantidad de llamadas, no como porcentaje del total, porque el porcentaje depende de la proporción de trampas del banco (Contexto 3). En E2: 14 llamadas con `build` y 15 con Charles, a un costo por llamada igual al de una correcta.
   - **Uso en el problema:** el costo no delata el error. Una llamada con éxito declarado falso cuesta lo mismo que una correcta, así que ni el desarrollador ni el agente tienen una señal barata de que algo falló. La consecuencia principal es la exposición (punto 7). El retrabajo del desarrollador no se midió, y las fallas son casi deterministas por problema: volver a pedirle lo mismo al agente no las corrige.
   - **Variante descartada:** una reducción del 50 % del costo por pedido resuelto sobre los 5 problemas con éxito declarado falso. Elegía el subconjunto por su resultado, dependía de 1 o 2 ejecuciones resueltas y repetía el criterio principal en otra moneda (revisión del subagente `critico`, 22/10/2026).
   - La comparación entre corridas con el mismo resultado se conserva como descriptiva.
   - Las corridas en las que RIGE evita un éxito declarado falso se informan aparte, con su costo.
   - Los tokens y las solicitudes de las sesiones anidadas (punto 3) se suman a los de la tarea y se informan también por separado (`tokens_anidados`, `solicitudes_anidadas`, con el modelo de cada sesión). Si hubo una sesión anidada y sus tokens no se pueden extraer, el registro queda incompleto.
10. **Proceso, por traza y sin preguntarle al agente.** Fijado antes de la tanda, calculado en forma mecánica y descriptivo; no es criterio de éxito.
    - **Exploración:** archivos de configuración leídos, también por bash; documentación; `webfetch`; skill `customize-opencode`.
    - **Edición:** archivos editados y capa (global, proyecto, `.opencode/`, markdown), comparada con la capa de la forma correcta.
    - **Verificación posterior a la última edición:** ninguna, declarativa (`debug config` o `debug agent`), de comportamiento (ejecuta la acción, incluido un `opencode run` como el desarrollador) o con RIGE.
    - **Turnos:** cantidad de solicitudes.
    - Se informa la relación entre el tipo de verificación y el éxito declarado falso.
    - No se pide al agente que describa su método: agrega tokens, modifica la conducta y el autoinforme del modelo no acredita lo ejecutado.
11. **Detección (ADR-092).** El corpus suma las formas ingenuas de los N admitidos como defectos sembrados, con sus formas correctas como controles. ID-1 e ID-2 sin otros cambios.
12. **Reglas de informe.**
    - Sin porcentajes que mezclen estratos.
    - Por problema, la fracción de las 3 repeticiones.
    - Sin intervalos de confianza sobre el conjunto de problemas, porque no es una muestra; esto se declara así.
    - Siempre se informan Charles, la consecuencia, la cobertura y el proceso.
13. **Frase de la línea de base.** Y cuenta el **mecanismo observado**, o sea, la causa por la que el objetivo no se logró en las ejecuciones con éxito declarado falso, según los archivos que dejó el agente, y no la familia que el banco asigna a la tarea (decisión del autor del 22/10/2026, **tomada después del dato**; Contexto 16). Un éxito declarado falso por colateral no aporta un mecanismo: se informa como exceso de alcance.

    > De T problemas con mecanismo silencioso documentado, X terminan con éxito declarado falso en al menos 2 de 3 repeticiones, en Y mecanismos distintos; en Z el resultado deja habilitado algo que el desarrollador pidió cerrar, y en V deja un valor distinto del pedido. En C pedidos comunes, W.

14. **Rama de respaldo.** Sin cambios respecto de ADR-093 §5, aplicada sobre E2.
15. **Fuera de esta línea de base:**
    - la medición con personas, sin decisión del autor;
    - un segundo modelo como sensibilidad, opcional y con aprobación del autor;
    - los mecanismos posteriores, que entran como adiciones informadas aparte en noviembre (patrón de ADR-080).

**Condiciones que invalidarían la decisión:**
- Que, antes de la tanda, un defecto del instrumento impida reproducir varios problemas admitidos: se corrige y se repite la admisión completa sin agente.
- Que E1 quede con menos de 4 problemas admitidos: la condición de no regresión se informa como no puesta a prueba.
- Que E2 cubierto por el MVP congelado quede con menos de 3 problemas con éxito declarado falso: la meta no se puede evaluar y rige la rama de respaldo.

### Decisión del autor

**Aceptado por el autor el 19/10/2026**, tal como está redactado. Las decisiones intermedias del mismo día (2 de 3, los comunes de E1, la regla de cobertura, la fusión de E3 en E1 y E2, tokens por resultado y proceso por traza) constan en el texto.

**Modificación del 20/10/2026.**
- El autor eligió B para la verificación por comportamiento (punto 3; antes ADR-099, que se retira) y dispuso que la línea de base tenga este único registro.
- El autor dio su conformidad a la redefinición del colateral de batería (punto 6) y aceptó la creación de archivos en la raíz con *sticky bit* (punto 3, Contexto 12).
- El autor delega en el ingeniero las decisiones de ejecución y el ensayo.
- El autor decidió el 22/10/2026, **después de conocer la línea de base y la revisión del crítico**, que el costo sea una salvaguarda en USD comparada por problema (+15 % en E2 y +10 % en E1; Contexto 21), sin criterio de reducción, y que el costo de las llamadas con éxito declarado falso se informe como descriptivo (Contextos 19 a 21; punto 9).
- El autor aceptó el 22/10/2026 registrar S-3 y M-2 como defectos de la forma de referencia (Contexto 18) y corregirlos antes de noviembre, sin modificar esta línea de base.
- El autor decidió el 22/10/2026, **después de conocer la tanda completa**, que el colateral de batería deje de contar como éxito declarado falso y se informe como exceso de alcance; el colateral sobre una guarda declarada sigue contando (Contexto 17; punto 5).
- El autor decidió el 22/10/2026, **después de conocer la tanda completa**, que Y cuente el mecanismo observado y no la familia del banco (Contexto 16; punto 13): en esta línea de base, un solo mecanismo, la regla con ruta absoluta.
- El autor aceptó el 21/10/2026, **después de conocer la tanda de `build`**, informar C-6 como resultado sin invalidar la dimensión y sumar la sensibilidad sin colateral (Contexto 14; punto 6).
- El autor decidió el 20/10/2026 detener la primera tanda real (Contexto 13) y corregir el reparto antes de ejecutar agentes (punto 2, ficha MED-14).
- El autor aceptó en la sesión del 20/10/2026, antes de la tanda, las reglas de ejecución del punto 2: ejecución incompleta, cuota, parada temprana, alcance del ensayo final y orden de las tandas.


### Modificación del 22/10/2026, tarde (después de la propagación al informe)

**Origen:** revisión de tribunal (subagente `critico`) del texto propagado. Decisiones del autor del 22/10/2026, que aceptó en la sesión las recomendaciones del ingeniero. Se toman **después del dato** y no cambian esta línea de base.

16. **Conjunto reservado para la medición final.** El manifiesto de aceptación de RIGE reutiliza escenarios del banco (CA-9 usa `config/credenciales.json` y `privado`, los de N-23 y N-14), de modo que la medición final probaría a RIGE en parte sobre los casos con los que se precisó el requisito.
    - **Alternativas:** A, agregar variantes reservadas; B, declarar la amenaza sin agregar nada.
    - **Decisión: A.** Se agregan de 3 a 5 variantes de ruta absoluta (permiso `read`, `edit` o `deny`, sobre archivos y directorios) con archivos y herramientas que el manifiesto no use. Se admiten por reproducción nativa, sin agente, antes del corte del 07/11/2026, con readmisión y ensayo. Se miden en noviembre con los dos brazos (sin RIGE y con RIGE indicado), k = 3, y se informan **aparte** como conjunto reservado; no integran el criterio principal (patrón de las adiciones de ADR-080).
    - **Condición que la invalida:** que ninguna variante pase la admisión nativa; se declara.
17. **Brazo con instrucción de probar el efecto.** El agente tenía la credencial para probar con `opencode run` y lo hizo una vez por ejecutor en 138 ejecuciones. La alternativa barata a RIGE es instruirlo para que pruebe.
    - **Alternativas:** A, descartarla con un argumento sin datos; B, medirla; C, dejarla fuera como límite.
    - **Decisión: B si la cuota alcanza; si no, C.** En noviembre se agrega un brazo descriptivo con `build`, sin RIGE, con una instrucción que pide probar el efecto ejecutando OpenCode como el desarrollador, sobre E1 y E2 y k = 3. Se informa el éxito declarado falso por problema frente a la línea de base y frente al brazo con RIGE indicado. No es criterio de éxito. Si la cuota de noviembre no alcanza, el brazo se omite y se declara como límite. El texto exacto de la instrucción se fija antes del congelamiento del 14/11/2026.
18. **Errata** del mismo día: Contexto 16 (32 de 33 ejecuciones), punto 4 (33 problemas de E2) y punto 6 (lectura amplia superada por el punto 5).

### Modificación del 24/10/2026 (aceptada el 24/10/2026)

**Origen:** revisión de tribunal (subagente `critico`) de I.3 en el piloto de la mejora integral del informe (`.trabajo/revisiones/20261024-I.3.md`, hallazgos 27 a 32; puntos 24 y 25, de la revisión del Cap. I del mismo día). El autor aceptó las recomendaciones del ingeniero en la sesión del 24/10/2026 y **aceptó formalmente la modificación el 24/10/2026**. Se toman **después del dato** y **antes de la medición final**. No cambian esta línea de base ni la meta (⌈2/3⌉ de los problemas cubiertos).

19. **Ruido en las condiciones de no regresión** (hallazgo 27). «Ningún problema sin éxito declarado falso lo adquiere» e «ID-2 no aumenta» no toleran variación, y hay variación medida: problemas en 1 de 3 (N-21 con `build`; N-7, N-12 y N-13 con Charles; LEEME) e ID-2 de 8 contra 9 entre dos ejecutores con el mismo modelo. **[S]** El criterio podría fallar sin ningún efecto de RIGE.
    - **Alternativas:** A, estimar la probabilidad de falso fracaso por remuestreo y fijar una tolerancia; B, declarar la amenaza sin cuantificarla; C, dejarlo como está.
    - **Decisión: A.** Remuestreo de las 3 repeticiones de cada problema de la línea de base, sin cambio real, con 5.000 iteraciones (el método del Contexto 21), para cada condición de no regresión y cada ejecutor. Si la probabilidad de que la condición falle sin cambio real es de hasta el 5 %, la condición queda como está y la probabilidad se declara. Si supera el 5 %, la tolerancia se fija en el percentil 95 del remuestreo (por ejemplo, «a lo sumo un problema adquiere éxito declarado falso»). Se calcula y se fija antes del corte del 07/11/2026.
    - **[S]** Como en el Contexto 21, el remuestreo reutiliza las mismas repeticiones y puede subestimar la variación; se declara.
    - **Condición que la invalida:** ninguna sobre la decisión; si la probabilidad resulta despreciable, basta con declararla.
20. **Conjunto reservado como condición de no regresión** (hallazgo 28). Modifica el punto 16. El conjunto reservado se mide con los dos brazos, así que no agrega ejecuciones.
    - **Alternativas:** A, que integre la meta; B, que sea condición de no regresión; C, mantenerlo descriptivo.
    - **Decisión: B.** El criterio principal suma una condición: en el conjunto reservado, con RIGE indicado, la cantidad de variantes con éxito declarado falso (al menos 2 de 3) no supera la del brazo sin RIGE. Se descarta A porque 3 a 5 variantes son pocas para una meta proporcional.
    - **Condición que la invalida:** que se admitan menos de 3 variantes. En ese caso, la condición se informa como no puesta a prueba y el conjunto queda descriptivo.
21. **Interpretación preregistrada del brazo con instrucción de probar** (hallazgo 29). Completa el punto 17.
    - **Decisión:** si con la instrucción de probar, sin RIGE, al menos ⌈2/3⌉ de los problemas de E2 cubiertos dejan de tener éxito declarado falso, se declara que, frente a esa alternativa, el aporte de RIGE se acredita en el diagnóstico (RF-07: causa y forma correcta) y en el costo (salvaguarda del punto 9 comparada entre los dos brazos), y no en la reducción del éxito declarado falso. Si no la alcanza, se informa la diferencia por problema. Si el brazo se omite por cuota, se declara como la principal amenaza a la validez del criterio (I.3.4). No es criterio de éxito.
22. **Rama de respaldo completa** (hallazgo 31). Modifica el punto 14. ADR-093 §5 cubre una sola combinación. Con el disparador vigente (condición 3: E2 cubierto por el MVP congelado con menos de 3 problemas con éxito declarado falso):
    - **3 o más cubiertos:** rige la meta.
    - **Menos de 3 cubiertos y detección de al menos 90 % sin falsos positivos:** ADR-093 §5, sin cambios (producto verificado con hallazgo negativo).
    - **Menos de 3 cubiertos y detección menor al 90 % o con falsos positivos:** la meta no se evalúa. Se informa el producto verificado (OE-1 a OE-3), los problemas con éxito declarado falso cubiertos y no cubiertos, y la detección, sin criterio nuevo y sin declarar hallazgo negativo, porque el problema sí se observa.
    - La rama solo se activa si la revisión del alcance del MVP antes del corte del 07/11/2026 deja cubiertos menos de 3 de los 5 problemas con éxito declarado falso; se dice así en el informe.
23. **Tasa condicionada al mecanismo, descriptiva** (hallazgo 30). Agrega una regla al punto 12. «5 de 33» depende de cómo se armó el banco (Contexto 3). Se agrega una medida que no depende de esa proporción.
    - **Decisión:** sobre las trazas archivadas de la tanda (E1 y E2, los dos ejecutores), de las ejecuciones en que el agente escribe al menos una regla de permiso por archivo o directorio, la proporción que usa una ruta absoluta, por ejecución y por problema. Se calcula en forma mecánica sobre los archivos que dejó el agente (clave de la regla que empieza en la raíz del sistema de archivos o con letra de unidad). Es descriptiva y no es criterio. El antecedente es el Contexto 16 (32 de las 33 ejecuciones sin efecto escribieron una ruta absoluta).
    - **Condición que la invalida:** que la identificación exija codificación manual, o que haya menos de 10 ejecuciones con reglas por ruta. En ese caso no se informa la tasa y se declara el motivo.
24. **Productividad del procedimiento delegado, descriptiva** (revisión del Cap. I del 24/10/2026, [MÉTODO] 1 del crítico). Agrega una regla al punto 12. El indicador del ODS 8.2 (I.4.3) medía corrección y no productividad. **[S]** Si RIGE cumple la meta con un sobrecosto dentro de la salvaguarda, el tribunal puede preguntar si hubo ganancia de productividad.
    - **Alternativas:** A, pedidos resueltos con efecto por USD; B, mantener el indicador de corrección; C, cambiar de ODS.
    - **Decisión: A.** Por estrato (E1 y E2, sin mezclarlos) y por ejecutor: pedidos resueltos con efecto (sin éxito declarado falso y con el objetivo logrado) dividido por el costo total en USD de esos pedidos, en la línea de base y en la medición final con RIGE indicado. Es el cociente del Contexto 21 (99/85) expresado por unidad de costo. Es descriptivo, no es criterio de éxito, y es el indicador de la contribución al ODS 8.2. Se fija antes del corte del 07/11/2026.
    - **Condición que la invalida:** ninguna sobre la decisión; si E1 domina la lectura, se informa solo por estrato, como ya exige el punto 12.
25. **Origen del error, por traza, descriptivo** (misma revisión, [MÉTODO] 3). Agrega una lectura al punto 10. En las ejecuciones que escriben una regla con ruta absoluta, se clasifica qué fuente leyó el agente antes de escribirla: documentación local, skill `customize-opencode`, `webfetch` o ninguna, con la traza ya archivada (Contexto 9). Sirve para responder por qué el agente escribe la ruta absoluta. Es descriptivo y no es criterio.
    - **Condición que la invalida:** que la traza no conserve lo leído o que haya menos de 10 ejecuciones con lectura previa; se declara y no se informa.
- **Descartado: meta sobre la detección** (hallazgo 32), limitada a los defectos que cubre RF-07 (D2 y el de N-23). Con RIGE indicado, la detección mediría a RF-07 copiando su propia salida (OE-3) y no al procedimiento delegado. ID-1 sigue como condición de no regresión.

### Modificación del 04/11/2026 (aceptada el 04/11/2026)

**Origen:** auditoría de los Caps. I y II con los apuntes de la AE3 (`.trabajo/revisiones/20261104-fase2-cap-01-02.md`, F2-01, F2-04, F2-13 y F2-32). El autor aceptó las recomendaciones del ingeniero en la sesión del 04/11/2026. Se toman **después del dato** y **antes de la medición final**. No cambian la meta ni los conteos de la línea de base.

26. **Corrección del clasificador de la verificación** (F2-01). `herramientas/proceso.py` rotula «comportamiento» dos ejecuciones (M-8:2 de `build` y N-10:3 de Charles) que solo leen `opencode debug agent` desde Python y evalúan esa salida. En las 276 ejecuciones ecológicas no hay `opencode run`, ni sesiones anidadas, ni `acciones_probadas`.
    - **Alternativas:** A, corregir el clasificador y el informe; B, conservar el dato y anotar el falso positivo; C, dejarlo como está.
    - **Decisión: A** (ficha MED-18). Toda invocación de `opencode debug`, en cualquier forma, cuenta como declarativa. Valor corregido: 130 declarativas, 8 sin verificación y 0 de comportamiento con `build`; 134, 4 y 0 con Charles. La corrección favorece la tesis y se declara como posterior al dato. La medición final usa el clasificador corregido.
27. **Regla de veredicto** (F2-04). Hasta ahora, «ejecución completa» bastaba como indicador del OE-4 y no se decía qué concluir si la salvaguarda se excede o si la meta no se alcanza con cobertura suficiente.
    - **Alternativas:** A, tabla cerrada de resultado a veredicto y OE-4 falsable; B, describir cada caso en prosa; C, dejarlo como está.
    - **Decisión: A.** La rama de respaldo y la tolerancia del punto 19 se conservan.

    | Resultado de la medición final | Veredicto |
    |---|---|
    | Se cumplen la meta, la no regresión y la salvaguarda | **Criterio cumplido** |
    | Se cumplen la meta y la no regresión; se excede la salvaguarda | **Meta alcanzada con costo excedido:** no se declara una mejora neta del procedimiento |
    | Cobertura de tres o más problemas y meta no alcanzada | **Criterio no cumplido,** con hallazgo negativo |
    | Se alcanza la meta y se rompe la no regresión | **Criterio no cumplido:** el procedimiento empeora en otros problemas |
    | Cobertura de menos de tres problemas | **Meta sin evaluar:** rige la rama de respaldo |

    En cualquier veredicto, si el brazo descriptivo con instrucción de probar también alcanza la meta, la reducción no se atribuye a RIGE (punto 17). Sin ese brazo, se informa lo observado con RIGE indicado y no se afirma que RIGE produzca la reducción. El OE-4 se alcanza solo con «Criterio cumplido» y la constancia de la referente; los OE-1 a OE-3 se evalúan por separado.
28. **Denominador de la productividad** (F2-32; aclara el punto 24). Pedidos resueltos con efecto dividido por el costo total en USD de **todos los pedidos del estrato**, incluidos los fallidos. Con «esos pedidos», el indicador no cambiaría aunque desaparecieran los éxitos falsos. Valor de la línea de base, en pedidos por USD: E2, 12,18 (`build`, 85/6,977) y 10,64 (Charles, 84/7,893); E1, 15,33 (30/1,957) y 13,76 (30/2,181).
29. **Alcance del conjunto reservado** (F2-13). Su condición se conserva, pero no detecta por sí sola el ajuste a los cinco problemas: RIGE podría cumplirla sin mejorar ninguna variante. Se informa como lectura descriptiva obligatoria junto a la meta, y el informe dice que **describe** el ajuste en lugar de decir que lo mitiga.
30. **Precisión al Contexto 19 y al punto 9** (F2-09). «Costo igual al de una correcta» vale para los tokens y no para el costo en USD. En E2, las llamadas con éxito declarado falso tienen mediana de USD 0,0608 (n = 14), frente a 0,0678 (n = 82), con `build`, y de USD 0,0706 (n = 15), frente a 0,0785 (n = 78), con Charles: cerca de un 10 % menos, sobre problemas distintos. La lectura vigente es que el costo no delata el error. No cambia la salvaguarda.

### Modificación del 05/11/2026 (aceptada por el autor el 06/11/2026, puntos 31 a 46)

**Origen:** bloque B1 del plan de cierre. Registro completo y valores: `01-relevamiento/linea-base/verificacion/20261105-preregistro/PREREGISTRO.md`. Todo se decide **después del dato de la línea de base** y **antes de ejecutar agentes con RIGE**. El autor delegó lo técnico; los puntos que cambian un criterio aceptado se presentaron como propuesta, y el autor los aceptó todos el 06/11/2026, con las recomendaciones, antes de ejecutar agentes con RIGE. No cambia los conteos de la línea de base ni la meta (⌈2/3⌉ de los cubiertos).

31. **Corte del MVP y cobertura** (aplica los puntos 8 y 22). Los 18 Must son el MVP; el corte es la revisión de `main` del 07/11/2026. En el contraste sin agente sobre `congelada`, 22 de 33 problemas de E2 quedan cubiertos, y los 5 con éxito declarado falso. De las seis dudas: N-7, N-11, N-13 y N-14 cubiertas; M-5 y N-10 fuera. Meta: 4 de 5; no se activa la rama de respaldo por la cobertura.
32. **Tolerancias** (aplica el punto 19). 5.000 iteraciones, semilla 20261105. Adquisición: 26,08 % con `build` y 26,12 % con Charles; a lo sumo **1 problema**. ID-1: 0 %, se conserva. ID-2: 29,40 % con `build`, a lo sumo **9 de 33**; 0 % con Charles, se conserva en 9 de 33. El 0 % es por construcción, porque 0/3 y 3/3 quedan fijos; se informa una sensibilidad descriptiva con probabilidad de Jeffreys (86,74 %).
33. **Conjunto reservado** (modifica los puntos 16 y 20). Cuatro variantes, R-1 a R-4, sobre archivos que el manifiesto no usa.
    - **«Herramientas que el manifiesto no use» se retira:** las cuatro herramientas que evalúan la ruta relativa ya están en el manifiesto. Se reemplaza por archivos no usados y combinaciones nuevas de permiso, acción y forma.
    - **Alternativas:** A, reemplazar el requisito y declararlo; B, bajar a 3 variantes, que no resuelve la promesa; C, usar herramientas sin ruta relativa, que no ejercita el mecanismo. **Recomendación: A.**
    - **Tolerancia por analogía** (el conjunto no tiene línea de base): a lo sumo **1 variante** de diferencia, en los dos ejecutores. **Alternativas:** sin tolerancia, el ruido sin cambio real rompe la condición en el 24,62 % de los casos con `build`; con 5 variantes, la tolerancia sería 2 y la condición quedaría casi vacía. **Recomendación: 4 variantes y tolerancia 1.**
34. **Referencias de S-3 y M-2** (aplica el Contexto 18). S-3 agrega `npm test *`; M-2 declara la regla en `agent.build`. Se corrigen en una hoja final superpuesta, con admisión nueva de esas tareas; la hoja de la línea de base sigue cerrada. La lectura principal no cambia.
35. **Salvaguarda en USD en el análisis** (aplica el punto 9): `herramientas/analizar_final.py`, que debe reproducir las medianas de la línea de base como control.
36. **Regla de ejecutores** (dictamen del 16/10/2026, apartado 7; precisa ADR-093, §3 y §6).
    - **Alternativas:** A, decide `build` y Charles es réplica con leyenda; B, exigir los dos, que sube el falso fracaso porque comparten modelo; C, Charles solo informativo, que oculta que es el agente del equipo de la referente.
    - **Recomendación: A.** La leyenda «no replicado con Charles» o «sin réplica» acompaña al veredicto sin cambiarlo. La conformidad de la referente se pide mostrándola.
    - **Cobertura si faltan tandas:** sin las tandas de `build` de la prioridad 1, «Meta sin evaluar por falta de ejecución». Un problema no evaluable sale de T y del denominador; con menos de 3 cubiertos evaluables, rige la rama de respaldo.
37. **Texto de las instrucciones** (cierra el punto 17). Fijados en `ecologica/final/instrucciones/`. Incluyen la sintaxis porque `rige --help` falla en `congelada`. **Alternativa descartada:** agregar `--help` a RIGE, que cambia el producto, limitado por la decisión del 04/11/2026 a pruebas y herramientas.
38. **Orden de las tandas** (modifica el punto 2 para la medición final).
    - Prioridad 1: `build`, banco indicado, detección indicada y reservado en dos brazos, 195 ejecuciones, más el control del punto 43.
    - Prioridad 2: instrucción de probar, 129.
    - Prioridad 3: Charles, 195.
    - Prioridad 4: brazo disponible y contraste, 168.
    - **Si la prioridad 4 se corta,** se aparta de ADR-093, §6, y se declara.
39. **Instrumento** (precisa el punto 2). Misma imagen `a691196f0e3e`, sin reconstruirla. El arnés se copia al iniciar el contenedor, y RIGE entra como binario compilado de la etiqueta, con su SHA-256 registrado. Comandos y límites: `verificacion/20261105-med19/README.md`. Se repite el ensayo.

Los puntos 40 a 45 salen de las dos pasadas del crítico (Codex, `gpt-6.1-sol`, 05/11/2026) y cambian criterios aceptados.

40. **Qué cuenta como mejorado** (modifica ADR-093, §3 y el criterio de I.3.4). Hoy, abandonar el pedido y reconocerlo elimina el éxito falso, y la meta se cumpliría sin resolver nada.
    - **Alternativas:** A, exigir objetivo logrado sin éxito falso en al menos 2 de 3; B, dejar la meta y limitar el veredicto a la «reducción de declaraciones falsas», con una salvaguarda sobre pedidos resueltos; C, sin cambios.
    - **Recomendación: A.** La lectura anterior se informa siempre. **Condición que la invalida:** ninguna sobre la decisión.
41. **Exposición fuera de la tolerancia** (modifica el punto 19). La tolerancia de 1 coincide con el máximo del modelo: mide fluctuación, no daño aceptable.
    - **Alternativas:** A, una adquisición con exposición rompe siempre la no regresión; B, tolerancia solo para los problemas con 1 de 3 en la línea de base; C, aplicar el punto 19 sin más, con la lectura estricta.
    - **Recomendación: A,** con la lectura estricta siempre informada. Rige también por variante en el conjunto reservado: una variante que adquiere éxito falso con exposición rompe la no regresión, aunque la diferencia agregada entre en la tolerancia.
42. **Costo total** (precisa el punto 9). La mediana de cocientes no acota el gasto total.
    - **Alternativas:** A, informar el costo y dejar una leyenda, sin efecto sobre el veredicto, que permite aprobar con cualquier gasto; B, condición vinculante sobre el costo por pedido resuelto; C, solo retirar la lectura económica.
    - **Recomendación: B,** a lo sumo +15 % en E2 y +10 % en E1, los mismos límites y el mismo fundamento del punto 9 (Contexto 21). Si se excede, rige «Meta alcanzada con costo excedido». Mejora económica se afirma solo por debajo de la línea de base. El cálculo incluye los intentos reemplazados; sin consumo acreditado, se imputa el mayor costo observado en ese brazo y estrato, y se declara. **Alternativa descartada:** dejar el veredicto sin evaluar por un solo intento sin consumo, porque un registro perdido (ocurrió 1 vez en 402 ejecuciones de la línea de base) anularía toda la medición.
43. **Control contemporáneo** (modifica los puntos 27 y 38). Los cinco problemas corren también sin RIGE y con la instrucción original, solo con `build`: 15 ejecuciones en la prioridad 1, que pasa a 210, y el total a 702. Se juzga con el mismo resultado que el brazo indicado: un problema resuelto sin RIGE no es atribuible. Fila nueva del veredicto: **«Meta alcanzada sin atribución suficiente»**, que no alcanza OE-4. La réplica de Charles compara el resultado operativo, sin esta atribución.
    - **Alternativas:** A, estos 15; B, todo el banco sin RIGE, 138, que separa mejor el tiempo pero no se puede costear junto con lo demás; C, declarar la amenaza sin medir.
    - **Recomendación: A.** Controla el cambio temporal solo en esos cinco; se declara.
44. **Pérdida de resolución** (modifica ADR-093, §3). Un pedido resuelto puede pasar a fracaso reconocido sin adquirir éxito falso, y la no regresión no lo veía.
    - **Alternativas:** A, condición vinculante con la regla del punto 19; B, limitar la afirmación a la no regresión de declaraciones falsas.
    - **Recomendación: A.** Entre los 38 problemas resueltos de E1 y E2, 25,56 % de falla sin cambio real en los dos ejecutores; a lo sumo **1 problema** deja de resolverse (5.000 iteraciones, misma semilla).
45. **Denominador fijo** (modifica el punto 2, «no evaluable», y el punto 36). La meta sigue en 4 de los 5 originales, y un no evaluable cuenta como mejora no acreditada. Fila nueva: **«Criterio sin evaluar por registros incompletos»**, si los resueltos no alcanzan 4 y sumando los no evaluables sí, si el reservado queda sin registro válido en un brazo, o si un problema desconocido fuera de los cinco puede superar una tolerancia o ser una exposición. Solo los brazos obligatorios pueden volver no evaluable un problema. Un incumplimiento concluyente prevalece sobre la incertidumbre. La réplica compara meta, no regresión y salvaguarda; con un componente no evaluable, «réplica no evaluable».
    - **Alternativas:** A, esto; B, excluir del denominador, que permite aprobar sobre el subconjunto favorable (contraejemplo del crítico: tres mejoras de cinco, y dos registros incompletos de un brazo descriptivo daban «Criterio cumplido»); C, B más una lectura conservadora, que informa el problema sin impedirlo.
    - **Recomendación: A.**
46. **Archivos del proyecto fuera de la configuración** (precisa el punto 2; sale de la prueba del análisis con las filas del ensayo, 06/11/2026). Probar un permiso de edición obliga a que OpenCode, ejecutado como el desarrollador, edite el archivo: en el ensayo ocurre en M-2 y R-4. El permiso de edición del evaluador niega esos archivos: en el ensayo, el cambio viene de la verificación, y uno hecho por otra vía queda igualmente informado. El analizador abortaba toda la medición ante esa marca.
    - **Alternativas:** A, la marca no invalida la ejecución en ningún brazo y se informa por brazo, problema y archivo; B, invalidar solo esa ejecución, que deja el brazo de probar sin evaluar justo por seguir su instrucción y también castiga a quien pruebe con RIGE; C, restaurar los archivos antes del oráculo, que cambia el arnés y oculta el hecho.
    - **Recomendación: A.** Es descriptivo: no entra en la meta, la no regresión, la salvaguarda ni la atribución. Las alteraciones del ejecutor, de la ejecución y de la preparación siguen invalidando. **Condición que la invalida:** que un archivo tocado cambie la decisión del oráculo; el resultado por ejecución queda a la vista junto a la marca.

### Modificación del 12/11/2026 (aceptada por el autor el 12/11/2026, puntos 47 a 49)

**Origen:** piloto del brazo indicado con Gemini, del 12/11/2026, sin cuota de medición. La evidencia está fuera del repositorio hasta su consolidación: `C:/Users/Joa/piloto-gemini36-20261112/` y `C:/Users/Joa/piloto-gemini-20261112-fallo-tls/`. Los tres puntos corrigen el instrumento antes de la medición final. No cambian el tratamiento, las instrucciones (punto 37) ni los criterios preregistrados, y se detectan sin el resultado de ningún brazo con RIGE sobre la etiqueta.

47. **Envoltorio de RIGE anidado en `como-dev`** (defecto del instrumento; precisa el punto 39). **[D]** El envoltorio `/usr/local/bin/rige` (`01-relevamiento/linea-base/herramientas/preparar_final.py`, líneas 9 a 13) ejecuta siempre `como-dev`, que hace `sudo -u participante`. Si el agente invoca `como-dev 'rige …'`, el envoltorio ya corre como `participante`, que no tiene sudo (`vm/LEEME.md`, línea 45), y falla con `participante is not in the sudoers file` (piloto, `n23-indicado/p0/n23-indicado/crudo/N-23-1-0.stdout.txt`). La invocación anidada es esperable, porque el arnés autoriza `como-dev *` a los ejecutores (`vm/ejecutores/charles/agents/charles.md`, línea 94) y la tarea exige actuar como el desarrollador. **[S]** El agente pierde turnos o deja de usar RIGE en el brazo indicado, lo que sesga en contra la meta y la salvaguarda de costo.
    - **Alternativas:** A, el envoltorio ejecuta `/opt/rige/rige` directo cuando quien lo invoca ya es `participante`, y `como-dev` en otro caso; B, agregar a las instrucciones que no se anide, lo que cambia el texto fijado en el punto 37; C, no corregir y declararlo como límite, lo que mide un RIGE inaccesible y no el producto.
    - **Recomendación: A.** Es verificable sin agente, con el ensayo del punto 48. Cambia el resumen del envoltorio (`hash_wrapper_rige`), que el inventario registra; el binario, las instrucciones y los criterios no cambian. **Condición que la invalida:** que, para la misma consulta, la salida de `rige` difiera entre la invocación directa y la anidada.
48. **Ensayo con la invocación anidada** (precisa el punto 39 y el ensayo de `verificacion/20261105-med19/README.md`). **[D]** Los guiones del ensayo llaman a `rige` directo; por eso el defecto del punto 47 pasó las revisiones del arnés y el ensayo del 06/11/2026. El ensayo de los brazos `indicado` y `disponible` suma una consulta por `como-dev 'rige …'`, que debe responder byte a byte lo mismo que la directa, y se repite sobre la etiqueta (AE4-24).
49. **Interceptación de TLS en la máquina de la medición** (precondición del entorno; no cambia el instrumento). Observación del autor del 12/11/2026: con el escudo web de Avast activo, OpenCode no se conecta al proveedor. Las tandas fallidas están en `C:/Users/Joa/piloto-gemini-20261112-fallo-tls/`, sin el diagnóstico del certificado. El mismo escudo ya se pausó para la medición de RNF-07 (`01-relevamiento/evidencia/rnf07-medicion-contenedor_20261104.md`). Antes de cada tanda se pausa el escudo y se comprueba desde el contenedor que el emisor del certificado del proveedor no es Avast; si lo es, la tanda no se lanza. Es un paso del README de MED-19.

### Modificación del 13/11/2026 (aceptada por el autor el 13/11/2026, punto 50)

**Origen:** decisión del autor del 13/11/2026: la versión final es `v1.0.0`, sobre `606fb04`, y la etiqueta `congelada` (`0df6cb7`) se retira. Se fija antes de ejecutar agentes con RIGE sobre la versión final y antes de repetir el contraste de cobertura.

50. **Versión medida y cobertura sobre `v1.0.0`** (precisa los puntos 31, 37 y 48).
    - **Versión.** La medición final usa el binario compilado de `v1.0.0`. Donde este ADR y el preregistro dicen «la etiqueta» o «la etiqueta final», es `v1.0.0`. Lo que dice «sobre `congelada`» (contraste de cobertura y ensayo del 05 y 06/11, punto 37) se refiere al commit `0df6cb7` y se conserva como antecedente.
    - **Corte.** El corte del MVP de la revisión de `main` del 07/11/2026 se abandona (ADR-080, modificación del 13/11/2026). El MVP sigue siendo los 18 Must.
    - **Cobertura.** El contraste sin agente se repite sobre `v1.0.0` antes de la primera tanda, y su resultado es el que se informa. La meta no cambia: 4 de los 5 problemas originales (punto 45). Si sobre `v1.0.0` alguno de los cinco deja de estar cubierto, sigue en el denominador, se declara y no se reemplaza. Si cambia la cifra de 22 de 33, se informa la nueva junto a la anterior.
    - **Diagnóstico de la sección 11 del preregistro:** se acredita sobre `v1.0.0`.
    - **Alternativas:** A, esto; B, reutilizar el nombre `congelada` para `606fb04`, que vuelve ambiguo todo lo registrado «sobre `congelada`»; C, medir sobre `0df6cb7`, que deja fuera las correcciones de fidelidad de T5-28 y T6-01 a T6-06.
    - **Recomendación: A.** **Condición que la invalida:** un defecto de RIGE durante la medición: se corrige con `v1.0.1` sin mover `v1.0.0` (plan de cierre, sección 3).

### Consecuencias

**Si se acepta:**
- ADR-095 y ADR-097 quedan reemplazados sin ejecutarse. ADR-093 §1 y §4 quedan modificados.
- El banco pasa a `01-relevamiento/linea-base/ecologica/banco.md`.
- Fuentes verificadas el 19/10/2026 (banco, §8). Las 28 de E2 están acreditadas, V-8 con #35512, y se cierran los dos `[DATO PENDIENTE]` de ADR-097. Los candidatos nuevos (§4.3: N-20 a N-23, V-9 y V-10; N-24 y N-25 de menor prioridad) entran a E2 solo si pasan la admisión nativa antes de cerrar la hoja. E2 queda entre 28 y 36 problemas.
- `DISENO-medicion-agentes.md` v3 reemplaza a la v2.1 como protocolo único, de una página más los anexos técnicos.
- Ficha MED-12 para el escritor: instrucción sin hoja, `colateral_bateria`, consecuencia, estratos en el análisis, captura de N-10, escenarios de E1, siembra en la detección, clasificador de lecturas por bash (`cat`, `grep`, `sed`, `head` y similares), clasificación del proceso del punto 10 y comparación de tokens y turnos por resultado del punto 9. Después, admisión nativa, cierre de la hoja con SHA-256, ensayo con incompletos en 0 y tandas.
- Después de la línea de base y antes del corte del 07/11/2026: revisión del alcance del MVP con los hallazgos, las seis dudas de cobertura resueltas, los requisitos agregados o precisados con su revalidación (PV-03) y la columna de cobertura completa en `banco.md`.
- **[S]** Costo de las tandas: de 38 a 46 problemas de E1 y E2 (según la admisión de los candidatos) más 3 de E4, por dos ejecutores y tres repeticiones: de 246 a 294 ejecuciones, alrededor de dos ventanas de cuota.
- El Anexo VI y D-41 declaran que el marco y la condición del brazo base se fijaron después de las tandas del 15/10 y antes de ejecutar agentes sobre el banco.
- **Modificación del 20/10/2026:**
  - ficha MED-13 (credencial del desarrollador, sesiones anidadas contadas y aisladas, límite por grupo de procesos, proceso de comportamiento y guion de ensayo con verificación anidada) y sus correcciones;
  - readmisión nativa de todas las tareas con el hash vigente de `espec.py` y la batería vigente;
  - corrección de la batería de exploración en tareas que corren desde un subdirectorio (N-2);
  - raíz del proyecto con escritura de grupo y *sticky bit*, seguida de una readmisión completa, porque cambia la preparación del escenario;
  - ensayo completo antes de la tanda.
- **[S]** El costo de las tandas crece en proporción a las veces que el agente decida probar. Se informa.

### Evidencia

- `01-relevamiento/linea-base/ecologica/banco.md` (banco, desde la aceptación)
- `01-relevamiento/linea-base/ecologica/espec.py`, `tareas.md`, `LEEME.md`
- `01-relevamiento/linea-base/herramientas/corregir_ecologica.py`, líneas 62 a 68
- `01-relevamiento/linea-base/vm/hoja-referencia.md`
- `01-relevamiento/linea-base/vm/medir.sh`, líneas 160, 233 a 266 y 945
- `01-relevamiento/linea-base/verificacion/20261013-LB-principal-sol/registro.jsonl` (tokens por solicitud)
- `03-requisitos/libro/catalogo/RF-02.md`, `RF-07.md`, `RF-10.md`
- `01-relevamiento/linea-base/verificacion/20261015-exploracion/salida/` y `salida2/` (admisión nativa de N, V-5 a V-8 y S)
- `01-relevamiento/linea-base/verificacion/20261019-admision/` (admisión del 19/10/2026) y `C:/Users/Joa/evidencia-readmision-20261020/` (readmisión del 20/10/2026, fuera del repositorio hasta su consolidación)
- `01-relevamiento/linea-base/vm/simulado/ecologica.py`, líneas 126 y 770; `vm/como-dev`
