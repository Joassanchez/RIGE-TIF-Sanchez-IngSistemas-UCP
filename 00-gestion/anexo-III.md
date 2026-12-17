# ANEXO III · OTROS ANEXOS

## A.III.1 · Registro de decisiones

Este registro reúne las 38 decisiones vigentes del proyecto con sus alternativas descartadas y el motivo de cada descarte. La Tabla A.III.1 agrupa las entradas en cinco bloques, desde el problema hasta la arquitectura y los recursos.

| **Cód.** | **Apartado** | **Decisión** | **Alternativa descartada y motivo** |
|---|---|---|---|
| **A** | | **Problema, objetivos y medición** | |
| D-01 | I.1 | La adopción de agentes y el volumen de trabajo constan como antecedentes de la disfunción, y la cadencia de OpenCode como riesgo de mantenimiento. | Declarar presión competitiva o exigencia normativa como desencadenantes: la presión carece de datos y ninguna norma exige verificar estas herramientas. Declarar obsolescencia: la versión fija acota la cadencia. |
| D-02 | I.2 | OE-1 se verifica contra `debug agent` sin relaciones (RF-13). OE-1 a OE-3 exigen cobertura completa y cero fallas en el manifiesto de `v1.0.0` (51 escenarios y 22 defectos sembrados). | Usar `debug config`: omite valores implícitos y reglas nativas. Incluir RF-13 o cumplimiento parcial: excede horas o debilita el objetivo. Retiros sin causa: dejan aprobar borrando fallas. |
| D-03 | I.2 y IV.1 | Las pruebas comparan contra referencias de OpenCode `1.18.25` guardadas en el repositorio, que se regeneran al cierre de cada iteración. | Ejecutar el binario en cada corrida: la prueba dependería de descargar el paquete. No regenerarlas: quedarían desactualizadas frente a escenarios nuevos. |
| D-04 | Conclusiones; Anexo I, A.I.8; Anexo II, A.II.6 | Una tabla cerrada fijada antes de medir dicta el veredicto sobre el brazo indicado, con rama de respaldo. OE-4 exige «Criterio cumplido» (meta atribuible, no regresión y salvaguarda de costo) y conformidad de la referente. | Concluir en prosa tras medir: expone a ajustar la lectura. Omitir no regresión o conformidad: oculta deterioros y excluye a la referente. Medir sin indicación: confunde fallas con omisiones. |
| D-05 | I.3 y X.3 | La línea de base mide el problema sin valorar en dinero el daño ni el consumo de tokens declarado, y ese valor queda fuera del punto de equilibrio. | Estimar un rango monetario con la frecuencia de una sola referente y una tarifa sectorial: recuerdos sin registros producen una cifra sin sustento empírico. |
| D-06 | I.3 y II.5 | El análisis toma como unidad el entorno individual del desarrollador, no la organización. Diagnostica las decisiones de configuración (Tabla 5: decisión, actor, información y consecuencia) y analiza la cadena de valor del desarrollo asistido por agentes. | Analizar la estructura jerárquica y la cadena de valor de EMSA: EMSA valida el proyecto pero queda fuera de la implantación (I.1.2). |
| D-07 | II.6 y IV.3 | El problema y el flujo de valor central verifican permisos sin efecto, y RF-01 (valor efectivo y procedencia) sigue como capacidad del producto. | Basar el flujo en atribución: registra 0 de 54 errores con `build`. Usar tokens como meta: los éxitos declarados falsos cuestan igual o menos. Postergar la selección: deja el diseño sin criterio. |
| D-08 | I.3, II.2, II.5, II.6 y Conclusiones | Se mide el procedimiento delegado con `build` y la variante de Charles en `gpt-6.1-sol` (tres repeticiones) sobre 46 problemas estratificados con admisión nativa, con cargo a la reserva documental. El indicador es el éxito declarado falso (al menos dos de tres), con exceso de alcance aparte, salvaguarda en USD (1,15 en E2 y 1,10 en E1) y brazo de probar. | Diseño manual con personas: la referente delega la configuración en agentes. Banco de atribución o solo casos trampa: carece de falla o la infla. Reducir 50 % los tokens o usar horas técnicas: oculta errores o desplaza requisitos. |
| D-09 | I.4 | El proyecto apunta solo al Objetivo de Desarrollo Sostenible N.º 8, meta 8.2, medido en pedidos resueltos con efecto por USD. | Sumar el Objetivo N.º 9, meta 9.5: carece de un indicador cuya variación sea atribuible al proyecto. |
| D-10 | II.2 | Se aplica una entrevista semiestructurada individual a la referente técnica de Sistemas de EMSA. | Cuestionario colectivo al equipo: diluye la experiencia directa y omite episodios concretos de quien configura las herramientas. |
| D-11 | II.2 | Las incidencias públicas de OpenCode se filtran por títulos con `config` y `permission`, `override`, `merge` o `precedence`, con subcobertura declarada. | Clasificar el cuerpo completo de todas las incidencias: el volumen impide revisión manual y el título fija un piso reproducible. |
| **B** | | **Sistema, alcance y requisitos** | |
| D-12 | I.6 | El agente es el eje de representación del estado efectivo en RIGE. | Organizar por archivo de configuración: el efecto ocurre por agente y exige conocer los archivos de un proyecto ajeno. |
| D-13 | I.6 y II.6 | La línea de comandos de solo lectura emite salida estructurada con valores efectivos, permisos, hallazgos y agentes declarados y nativos (RF-16), con `ruta:línea:columna` (RF-12) y exportación por redirección (RF-14). | Solo interfaz gráfica: desatiende al agente externo. Biblioteca programática: obliga a sostener compatibilidad de interfaz. Solo valores en línea de comandos: omite permisos y agentes nativos. |
| D-14 | III.2 | El modelo del dominio usa una sola entidad Elemento con un tipo (comando, skill, servidor MCP, plugin, instrucción u otro), porque todos se resuelven igual. Solo Agente se especializa, por su comportamiento propio (permisos, modelo, instrucciones y subagentes). | Una entidad por tipo: copia en el núcleo la lista de tipos de OpenCode, y cada cambio de esa lista obliga a cambiar el modelo, contra RNF-03. Modelo solo genérico: deja el comportamiento del agente como excepciones en el núcleo. |
| D-15 | Anexo II, A.II.6 | RIGE detecta dos hallazgos de RF-07 comparando nombres: si una declaración nombra un elemento ausente, hay referencia no resuelta; si ninguna declaración de agente ni de comando nombra un elemento declarado, queda sin uso. Las trece relaciones del diagrama se ajustan a esa regla y se precisan RE-01 (elementos legibles y nativos) y RE-03 (sin referencia declarada). | Conservar el diagrama anterior y anotar las excepciones en texto: el diagrama y el texto dirían cosas distintas. Pasar RF-13 (relaciones) e instrucciones a Must: excede las horas disponibles. |
| D-16 | III.1 y IX.2 | Un almacén propio (RF-17) persiste cada resolución fechada con el resumen de entradas leídas (AC-02), y el caché de `2.0.0` solo retiene lecturas ya guardadas (IX.2). RF-04 explicita ocho vías y RF-10 verifica sin ejecutar un modelo. | Sin persistencia o sin RF-17: rompe el recorrido vertical y la trazabilidad de AC-02. Caché por huella de entradas: arriesga estados desactualizados. Ejecutar un modelo en RF-10: viola RNF-05 y la reproducibilidad. |
| D-17 | III.4, IV.1 y XI.3 | Las explicaciones usan plantillas deterministas solo en permisos y hallazgos, visibles en la web y a pedido con `--explicar` en línea de comandos. | Modelo de lenguaje para explicar: viola RNF-05, pierde determinismo y suma costo. Incluir explicación por defecto en línea de comandos: infla los tokens del agente. |
| D-18 | Anexo I, A.I.1; Anexo II, A.II.7; Anexo III, A.III.5 | Un subagente evalúa sus propias reglas más las denegaciones nativas de `task` y `todowrite` si falta regla exacta, sin heredar del padre. RF-09 advierte cualquier regla nativa debilitada, de denegación o de confirmación. | Heredar del padre o excluir subagentes: contradice OpenCode `1.18.25` u omite un caso central. Limitar RF-09 a denegaciones: oculta el debilitamiento de confirmaciones nativas como `.env`. |
| D-19 | III.1; Anexo II, A.II.7 | RIGE detecta la versión leyendo `package.json` de `opencode-ai` en `PATH`, con advertencia si es indeterminable. En RF-07 incluye `formaRelativa` solo si su evaluador confirma la decisión en cada agente afectado. | Ejecutar el binario de OpenCode: escribe en la configuración contra la solo lectura y traslada el oráculo a producción. Bloquear ante versión indeterminable: impide usos sin manifiesto. |
| D-20 | III.5, XI.1 y XI.4 | RIGE responde por línea de comandos en menos de 2 s, arranque incluido, comparable con los 1,18 s del comando nativo de OpenCode. Se mide en un contenedor Ubuntu `26.04`, sobre el doble del mayor proyecto real hallado en GitHub con el criterio declarado (`openchamber`, `fc012ae`), porque la referente no informa el tamaño del suyo. Windows 11 se mide como diagnóstico, sin umbral. | Medir en integración continua o sin arranque: suma carga variable u oculta la espera real. Esperar el dato de la referente: deja RNF-07 sin verificar. Fijar umbral en Windows 11: lo expone a carga variable. |
| D-21 | III.1, III.4, VI.2, VI.3, VI.5, IX.1 y XI.4 | Las credenciales escritas en forma literal se muestran completas con un aviso en el manual y un aviso en la web de `2.0.0`. Agentes, Historial y procedencia muestran el valor completo; Hallazgos presenta una vista previa abreviada. | Ocultar los valores que parecen contraseñas o claves: las reglas ocultan valores comunes y dejan pasar claves reales, y la referente pide ver el valor. Mostrar el valor completo en Hallazgos: expone literales en un listado general. |
| **C** | | **Negocio y producto** | |
| D-22 | IV.1, VII.1, VIII.1, VIII.2, IX.4 y XI.1 | RIGE se publica bajo licencia MIT tras la aprobación, sin venta de licencias, servicio alojado ni soporte pago, sostenido por el autor y luego por donaciones o patrocinio por hito. Aportar la función a OpenCode queda como salida estratégica. | Núcleo abierto o servicio alojado: contradicen L-04 y RNF-05. Licencia dual, inversión o soporte pago: carecen de exclusividad o demanda. Aportar a OpenCode en el período: sujeta al proveedor y rompe RNF-02. |
| D-23 | I.1, II.5, II.6, IV.1, IV.3 y IV.4 | El diferencial combina decisión por acción, regla determinante y procedencia por declaración (entrada, archivo y línea), verificada mediante CA-8 de RF-02. | Diferenciarse solo por explicar la decisión: Amp y Codex ya evalúan permisos sin informar archivo ni posición. Omitir CA-8: deja la procedencia sin criterio verificable. |
| D-24 | VII.1, VII.2 y VII.4 | Se definen cinco interesados (desarrollador, agente externo, referente, comunidad y patrocinador) y la presentación de RIGE promete solo lo verificado en `2.0.0`. La adopción es por autoservicio tras publicar, con descubrimiento en incidencias y eficacia de canales como supuesto. | Solo los segmentos del lienzo: omiten a quien valida y a quien financia. Acompañamiento por EMSA: excede la implantación. Nómina amplia de comunidades: carece de evidencia. |
| D-25 | VI.2, VI.5, VII.2, IX.1 y XI.2 | El contrato del agente externo es la línea de comandos en JSON, y la API local de `2.0.0` sirve solo a la web. Se reabre con un experimento de consumo de la API por el agente (XI.2). | Ofrecer la API HTTP local al agente: carece de medición con agentes, donde la línea de comandos acredita OE-4 y conserva paridad con `v1.0.0`. |
| D-26 | XI.2 y XI.4 | Medir cuán frecuente es el problema en proyectos reales (repositorios públicos y EMSA) figura en la hoja de ruta como relevamiento descriptivo, sin umbral de decisión. | Plantearlo como experimento de perseverar o pivotar: ningún resultado de frecuencia cambia por sí solo el producto, y un umbral sin datos previos sería arbitrario. |
| **D** | | **Planificación** | |
| D-27 | V.1 y V.4 | Cuatro iteraciones de duración variable siguen los hitos de la cátedra, con capacidad repartida por días (28, 59, 33 y 16 h). La primera entrega web mínima en `v1` y la segunda completa línea de comandos y vista web de permisos. | Quincenas fijas o reparto semanal: cortan entregables y contradicen los días reales. Omitir la web en `v1` o diferir la línea de comandos: arriesga la comprobación o atrasa la medición final. |
| D-28 | V.4; Anexo III, A.III.2 | La contingencia ante una caída de un tercio de la capacidad técnica (45 de 136 horas) define qué se posterga y en qué orden. Salen requisitos Should, regeneración automática, vista web de permisos, explicación en prosa, RF-04, RF-07 y 10 horas de estabilización. | Postergar RF-09: afecta la protección nativa. Usar la reserva documental: desfinancia entregas de fecha fija. |
| **E** | | **Arquitectura, infraestructura y recursos** | |
| D-29 | III.3, VI.1, VI.2, VI.5, IX.1, IX.2, IX.4, X.4, XIII.1 y XIII.3 | La interfaz humana de `2.0.0` es una web local en `127.0.0.1` con API JSON `/api/v1/*`, `POST` acotado a `/api/v1/resoluciones` y React y `react-dom` `19.3.1` embebidos sin conexión. Retirar las rutas web de `v1.0.0` funda la versión mayor `2.0.0`. | Escritorio o solo línea de comandos: suma empaquetado u omite la vista humana. HTML en servidor o DOM manual: recarga cada simulación o reimplementa estado y escapado. Numerar `v1.1.0` o con metadato: retirar rutas rompe SemVer. |
| D-30 | VI.2, VI.3, VI.6, IX.3 y Conclusiones | El servidor web escucha solo en `127.0.0.1` y valida `Host`, `Sec-Fetch-Site`, `Origin`, método, `Content-Type`, límite de cuerpo y ausencia de CORS (RNF-09). La API carece de autenticación bajo la frontera declarada de un solo usuario (I.6.4). | Confiar solo en `127.0.0.1`: expone a *DNS rebinding* y falsificación entre sitios. Token de sesión: complejiza arranque y pruebas al cierre para una amenaza fuera de esa frontera. |
| D-31 | IX.3 | Ubuntu `26.04` es la plataforma de referencia y Windows 11 la secundaria, con instalación nativa sin privilegios, y macOS queda diferido (RNF-06). | Solo Ubuntu: desaprovecha evidencia en el equipo de la referente. Contenedores: exigen un motor ajeno a la comprobación y carecen de imágenes de escritorio. |
| D-32 | X.2 y X.4 | Un contenedor Ubuntu `26.04` en Docker Desktop sobre WSL 2 aporta el entorno Linux aislado para el oráculo, la medición con agentes y RNF-07. Para RNF-07 usa Ubuntu 26.04.1 LTS, con la imagen `ubuntu:26.04` fijada por su resumen `sha256:da6fc2be547864451aa253836dd926da33623312df4a9a243e35dc877c378a78`, 12 procesadores lógicos y 8 GB de memoria, y el almacén vacío al iniciar cada serie. | WSL dedicado: carece de portabilidad. Máquina virtual o arranque dual: sesga la medición frente a Windows o exige reparticionar el equipo. |
| D-33 | I.3, II.6, IV.1, IX.1, IX.4, X.4 y XI.1 | El evaluador de permisos y las reglas nativas del tag `1.18.25` se copian en una carpeta de terceros con atribución MIT verificada en RNF-10. | Reimplementar desde documentación: el modelo documentado es incompleto. Importar del paquete npm: carece de interfaz estable. Ejecutar el binario: viola la solo lectura y confunde producto con oráculo. |
| D-34 | IX.1 y X.4 | RIGE usa TypeScript `7.0.2` sobre Bun `1.3.14` (mismo entorno que OpenCode `1.18.25`), con versiones exactas fijadas en archivo de bloqueo. | Node.js o Bun `1.4.2`: cambian el motor de expresiones regulares frente al oráculo. Otro lenguaje: obliga a portar el evaluador. Rangos abiertos: rompen la reproducibilidad. |
| D-35 | IX.1 y X.4 | El almacén usa SQLite embebido (Bun `1.3.14`) con esquema por guion SQL, y la integración continua corre en GitHub Actions. | PostgreSQL o archivos sin esquema: suman un servicio externo o incumplen el esquema por guion. GitLab CI: obliga a replicar el repositorio de GitHub. |
| D-36 | X.3 y X.4 | La medición con agentes usa ChatGPT Plus (USD 20 mensuales) con `gpt-6.1-sol` y valoriza los tokens como equivalente informativo. Ante límites de cuota, se reducen primero modelos secundarios. | API por consumo: vuelve variable el costo con riesgo de recorte. OpenCode Go o Claude Pro desde OpenCode: faltan modelos evaluados o acreditación. |
| D-37 | X.1 | La hora del autor se valoriza en $ 8876 (USD 5,74) según la mediana bruta mensual no dolarizada de Developer junior de Sysarmy y OpenQube `2026.01`, como cota mínima. | Salario promedio de OPSSI: mezcla niveles y sobrestima un perfil junior. Colegios de otras provincias: fijan honorarios independientes y Misiones carece de tabla. |
| D-38 | X.3 | El análisis separa el costo económico del desembolso, clasifica inversión (CAPEX, 136 horas técnicas) y operación (OPEX) e incluye amortización, energía marginal y aportes en especie. Usa un tipo de cambio único del BNA ($ 1545 por USD al 01/10/2026) y calcula el punto de equilibrio sobre cuatro readaptaciones trimestrales. | Cotizaciones alternativas: quiebran la referencia institucional única. Punto de equilibrio sobre el valor del problema: contradice D-05. Seguir cada versión de OpenCode: multiplica el costo anual. |

*Tabla A.III.1. Registro de decisiones con la alternativa descartada y su motivo. Fuente: elaboración propia.*

## A.III.2 · Fundamentos y cálculos remitidos desde el cuerpo

Esta sección reúne el detalle que los Capítulos III, V, VI, IX y X resumen en una línea. Comprende las fronteras de ingeniería, el cronograma y la contingencia, las horas efectivas, las matrices de decisión, los parámetros de SQLite y la memoria de cálculo de los costos.

### Fronteras de ingeniería del apartado III.4

Las exclusiones de la Tabla A.III.2 responden a una imposibilidad técnica o a la frontera individual del sistema declarada en el apartado I.6.4. Las adopta el autor como decisiones de ingeniería; las fronteras validadas con la referente constan en III.4, Tabla 20.

| **Qué se incluye** | **Qué queda fuera** | **Fundamento** |
|---|---|---|
| Elementos que determinan el comportamiento de los agentes | Configuración de la interfaz de la herramienta | Conserva invariante lo que un agente hace y lo que puede hacer |
| Reglas de permiso declaradas y nativas | Aprobaciones permanentes concedidas por el desarrollador | Se conservan fuera de las entradas de configuración, con un tratamiento que depende de la pila de permisos de la vía de entrada (Anexo I, A.I.1). Su lectura constituye una función distinta de la resolución, y RIGE declara esta condición junto a cada decisión |
| Instrucciones de alcance global y de proyecto como entradas de configuración | Instrucciones declaradas en subdirectorios del proyecto | Se incorporan durante la sesión según los archivos que el agente lee y carecen de un estado estático en la configuración |
| Plugins como elementos declarados, con su origen | Efecto del código de los plugins sobre la configuración | Su determinación exige ejecutar código de terceros, contrario al modo de operación de solo lectura |
| Declaración y habilitación de servidores MCP | Disponibilidad, contenido y seguridad de esos servidores | Corresponden al objeto de los escáneres de seguridad relevados |
| Instrucciones como entrada de configuración | Evaluación de la calidad de su contenido | Evalúa el contenido de las instrucciones, ajeno a la configuración que rige |
| Variables de entorno del proceso de RIGE | Entorno de ejecución de una sesión concreta de OpenCode, y diferencias de disponibilidad entre modos de ejecución | RIGE opera sin conectarse con la ejecución de la herramienta; la condición se declara junto a los resultados |

*Tabla A.III.2. Fronteras adoptadas como decisiones de ingeniería, con su fundamento. Fuente: elaboración propia.*

### Cálculos del cronograma y de la cláusula de contingencia (V.4 y VI.1)

La prelación y el detalle de cada orden de postergación constan en V.4, Tabla 29 (D-28). La explicación del motivo de prevalencia integra RF-02, que concentra el diferencial (IV.3); por eso la vista web se posterga primero.

La cláusula toma como base las 136 h técnicas: un tercio equivale a 45 h redondeadas y deja 91 h. Sobre las 190 h del presupuesto efectivo, el tercio equivale a 63 h redondeadas; las postergaciones cubren 45 h y las 18 h restantes quedan sin cobertura definida. La reserva financia entregables de fecha fija y conserva su asignación.

El reparto de las 136 h técnicas entre 53 días (V.4, Tabla 28) excluye los domingos 25/10 y 08/11/2026 entre iteraciones y redondea la cuarta iteración de 15,4 a 16 h.

Las 12 h que la estimación del 24/10/2026 agrega a las tareas previstas al 02/10 corresponden a seis precisiones. Son la normalización de rutas, forma que coincide, salida de hallazgos por línea de comandos, representación pública de sustituciones, consulta de decisión medida y regla del sujeto relativo.

### Reconstrucción declarada de las horas efectivas (VI.1)

El período técnico carece de un registro horario personal por tarea. La reconstrucción posterior agrupa en sesiones continuas las marcas temporales de los 251 commits del repositorio, del 24/09/2026 al 19/11/2026. Cada ventana fija un corte por inactividad entre commits y un margen de arranque previo al primer commit:

- Escenario conservador (60 min de corte, 30 min de arranque): 92,7 h en 78 sesiones (`31,7 h` en iteración 1, `19,1 h` en iteración 2, `8,2 h` en iteración 3, `21,0 h` en iteración 4, `12,7 h` en cierre al `19/11/2026`).
- Escenario intermedio (90 min de corte, 45 min de arranque): 117,4 h en 66 sesiones (`40,9 h` en iteración 1, `23,8 h` en iteración 2, `10,2 h` en iteración 3, `25,5 h` en iteración 4 y `17,1 h` en cierre).
- Escenario amplio (120 min de corte, 60 min de arranque): 138,0 h en 60 sesiones (`48,0 h` en iteración 1, `27,1 h` en iteración 2, `11,5 h` en iteración 3, `31,4 h` en iteración 4, `20,0 h` en cierre).

En el escenario intermedio, la suma por etapas difiere en `0,1 h` por redondeo independiente. Las salvedades del método y el contraste con la referencia de 184 h constan en VI.1. La reconstrucción excluye además las corridas desatendidas del arnés (X.2) y el trabajo de la reserva (54 h) ajeno a commits.

**Consolidación de `2.0.0` (10 al 12/12/2026).** Se aplica la misma agrupación por ventanas sobre dos marcas temporales. Son los dos commits de código del 10 y el 11/12/2026 (`637941e` y `c94cb84`), aislados entre sí, y los registros de las sesiones de asistencia del 11/12/2026, 18:27, al cierre de `fb25c4a` (12/12/2026, 11:16). El resultado es de 7,6 h (conservador), 9,1 h (intermedio) y 10,6 h (amplio). Es una cota inferior: el trabajo del 10 y el 11/12 deja solo dos marcas, sin registro de sesiones.

### Puntajes y sensibilidad de las matrices de decisión ponderada (IX.1)

Los pesos, las escalas, los puntajes, los índices y la sensibilidad principal constan en IX.1.2 (Tablas 50 y 51). El guion de sensibilidad calcula los índices y la sensibilidad (Anexo I, A.I.10). Aquí se registran el fundamento de cada puntaje y la sensibilidad fina.

En el entorno de ejecución, Bun 1.3.14 y Node.js 24.21.0 empatan en aislamiento, ejecutabilidad, solo lectura y costo, porque Node.js integra SQLite, pruebas y TypeScript por eliminación de tipos. Bun aventaja en fidelidad (`5` frente a `4`) por usar el mismo motor de expresiones regulares que OpenCode. Node.js aventaja en madurez (`4` frente a `2`), porque el ecosistema de Bun es menos maduro, y cede el punto restante porque su módulo SQLite está en versión candidata. Deno comparte V8 con Node.js.

En el estilo arquitectónico de `2.0.0`, las tres alternativas empatan en fidelidad (`5`). Las capas acopladas obtienen `2` en aislamiento (C2), porque mezclan dominio e infraestructura sin barrera de compilación, y `5` en madurez (C6), por ser un único paquete. Los procesos separados obtienen `3` en ejecutabilidad (C3) y en solo lectura y sin red (C4), porque la comunicación entre procesos agrega pasos en una máquina ajena y un canal local que controlar, y `2` en costo (C5). El monolito modular obtiene `4` en costo, por la compilación previa de la interfaz, y `4` en madurez.

En la sensibilidad del estilo, el monolito modular cede ante las capas acopladas si el aislamiento (C2) pierde 15 puntos con reescalado (`4,67` frente a `4,64`) o si cede 12 puntos a costo (C5) o a madurez (C6). Empata si cede 15 a fidelidad, ejecutabilidad o solo lectura. Las capas acopladas alcanzan al ganador con `+3` en aislamiento. Los procesos separados necesitan cambiar dos o más puntajes.

En la interfaz web local (D-29), el HTML en el servidor obtiene `2` en capacidad interactiva (W1), porque recarga la página en cada simulación, `5` en seguridad (W2), con el fundamento de IX.1.2, y `3` en mantenimiento (W3). La aplicación sobre el DOM sin biblioteca obtiene `5` en capacidad interactiva (W1), porque reproduce la misma interacción, y `4` en seguridad (W2), porque el escapado depende de la disciplina del código. Su mayor esfuerzo se puntúa en mantenimiento (W3), con `2`, porque exige reimplementar el estado y los atajos (ADR-119). Ningún peso solo cambia el ganador hasta 30 puntos; por pares, la aplicación sobre el DOM empata con React si W3 cede 20 puntos a W4, y el HTML en el servidor gana con W4 `+29` y W1 `−29`. La aplicación sobre el DOM alcanza a React con `+3` en mantenimiento.

### Parámetros de SQLite y retención (IX.2)

La arquitectura del almacén, las numeraciones independientes y las alternativas descartadas constan en IX.2. En las operaciones de disco, SQLite activa claves foráneas, espera hasta 5000 ms ante contención y opera en modo WAL con lectores simultáneos a la escritura web. Al rotar la retención, `secure_delete = ON` sobrescribe con ceros los documentos JSON eliminados; esa sobrescritura excluye las páginas que el modo WAL conserve hasta el siguiente punto de control (RNF-04). La retención ilimitada se descarta porque los análisis reiterados hacen crecer el almacén sin cota, y la retención por antigüedad, porque tampoco acota el volumen cuando las altas se concentran en poco tiempo.

### Memoria de cálculo de los costos (X.2 y X.3, D-38)

**Amortización del equipo (Tabla A.III.3).**

| **Parámetro** | **Valor** | **Fuente o supuesto** |
|---|---|---|
| Valor de reposición del mismo modelo y configuración | $ 2 200 000 (USD 1423,95) | Oferta individual de caja abierta de la Tienda oficial MUDI, conservada por el autor el 01/10/2026 (Tienda oficial MUDI, s. f.), publicación sin fecha; la condición de caja abierta subestima la amortización, con un efecto menor |
| Vida útil | 36 meses | Supuesto declarado del autor |
| Amortización mensual | $ 61 111,11 (USD 39,55) | Cálculo propio |
| Horas activas del mes de referencia | 138,465 h, del 30/08 al 30/09/2026 | Reporte de batería del sistema del 01/10/2026; cuenta tiempo activo, sin constancia de la inclusión de las corridas desatendidas con la pantalla apagada. Septiembre permanece como único mes de referencia: la lectura física de cierre y el recálculo con octubre y noviembre quedan sin ejecutar (X.2) |
| Costo por hora de uso | $ 441,35 (USD 0,29) | Cálculo propio |
| Horas imputadas | 190 h del autor; las horas desatendidas de medición quedan fuera (X.2) | Inicio y fin de las ejecuciones en la bitácora |
| Amortización de las 190 h | $ 83 856 (USD 54,28), consolidada | Cálculo propio sobre la referencia de septiembre de 2026 |
| Sensibilidad de la vida útil, sobre 190 h | 24 meses: $ 125 784 (+$ 41 928); 48 meses: $ 62 892 (−$ 20 964) | Cálculo propio |

*Tabla A.III.3. Parámetros y resultado de la amortización del equipo. Fuente: elaboración propia sobre Tienda oficial MUDI (s. f.) y el reporte de batería del sistema del 01/10/2026.*

**Degradación medida.** La Tabla A.III.4 resume el estado inicial medido el 01/10/2026 mediante el reporte de batería y SMART; al quedar sin lectura física de cierre (X.2), el desgaste queda absorbido dentro de la amortización para evitar doble cómputo.

| **Componente** | **Estado al 01/10/2026 (inicio del período)** |
|---|---|
| Batería | 88,98 % de capacidad (48 371 de 54 362 mWh), 409 ciclos y pérdida de 521 mWh en septiembre |
| Disco Samsung NVMe 512 GB | 5 % de vida usada y 21,9 TB escritos según SMART |

*Tabla A.III.4. Indicadores de degradación del equipo al inicio del período. Fuente: medición propia del 01/10/2026.*

**Energía (Tabla A.III.5).**

| **Parámetro** | **Valor** | **Fuente o supuesto** |
|---|---|---|
| Factura del suministro del lugar de trabajo | Período del 17/04 al 15/05/2026, 116 kWh | Factura de un único suministro, anterior al período del proyecto; tarifa sin actualizar ante aumentos posteriores |
| Precio de la energía en los dos bloques (primeros 30 kWh y siguientes 86 kWh) | $ 253,573 por kWh | Factura; el costo marginal es independiente del escalón |
| Cargos sobre la energía | Ley provincial 2620/89 (1,5 %), FNEE e IVA del 21 % | Factura |
| Costo marginal | $ 314,18 por kWh (USD 0,20) | Cálculo propio |
| Costo promedio, cota superior | $ 391,70 por kWh (USD 0,25) | Cálculo propio |
| Potencia del equipo | 10 a 20 W | Supuesto, por encima de una muestra de 7,7 W a carga liviana tomada el 01/10/2026 con la tasa de descarga de la batería que informa Windows en el equipo del autor, para cubrir el trabajo con contenedores y agentes |
| Energía de 190 h | $ 597 a $ 1194 (USD 0,39 a 0,77) | Cálculo propio, como orden de magnitud |
| Cota con 60 W durante 190 h, al costo promedio | $ 4465, el 0,23 % del costo del proyecto | Cálculo propio |
| Alcance | Energía del equipo | La climatización y la iluminación del ambiente corresponden al uso compartido del espacio y quedan dentro del aporte en especie sin valorizar |

*Tabla A.III.5. Parámetros y resultado de la energía. Fuente: elaboración propia sobre la factura del suministro del 17/04 al 15/05/2026.*

Se descarta el costo promedio porque cuota de servicio y alumbrado público son fijos; la tarifa se conserva solo como cota superior (Tabla A.III.5). Las cifras combinan fuentes de distintas fechas (salario dic. 2025–feb. 2026, energía abr.–may. 2026, equipo y BNA oct. 2026) convertidas a dólares a la misma fecha; la conexión y el tiempo de la referente quedan sin valorizar por falta de comprobante y tarifa equivalente.

**Suscripciones.** Las suscripciones mensuales a precio de lista constan en X.3, Tabla 56. El cobro real de ChatGPT Plus del 30/09/2026 es de $ 33 135,34 (USD 21,45) por el tipo de cambio y los cargos del medio de pago. El flujo de desembolso a precio de lista es de USD 20 en septiembre, USD 40 en octubre y USD 40 en noviembre.

**Sostenimiento (Tabla A.III.6).** Sobre el conteo de versiones de OpenCode del 01/01 al 30/09/2026 (II.3.4; Anexo I, A.I.4), la mediana entre publicaciones es de 15,5 h, y el trimestre de julio a septiembre registra 3 cambios confirmados y 4 posibles. Las cotas de 4 a 22 h por intervención (X.5) representan $ 35 504 a $ 195 272 (USD 22,98 a 126,39). La anualización multiplica el conteo por 365 y lo divide por 273 días para enero a septiembre, o por 92 días para julio a septiembre. Con ese cálculo, seguir cada versión con cambio confirmado o posible cuesta por año de 1,07 a 9,02 veces el costo del proyecto en la ventana de enero a septiembre. En la de julio a septiembre, cuesta de 0,22 a 2,84 veces. La política trimestral adoptada suma 88 h (4 × 22 h), que representan $ 781 088, más $ 38 839 de amortización y $ 276 a $ 553 de energía.

La política adoptada supone la readaptación sin suscripciones pagas. Mantener ChatGPT Plus, a USD 20 mensuales de lista (X.3, Tabla 56), agrega USD 240 por año ($ 370 800) y lleva la meta mensual a USD 64,25, valor que usa E-05 (XI.2).

En el canal de patrocinio se descarta la donación única sin escalones, porque carece del ingreso mensual recurrente que exige la readaptación trimestral y que mide E-05 (XI.2); GitHub Sponsors admite niveles mensuales (GitHub, s. f.-e). Se descarta también Open Source Collective, consultado el 02/10/2026, por su comisión del 10 % como host y la exigencia de un repositorio bajo una organización. El propio servicio recomienda otras alternativas para los proyectos de una sola persona o con menos de USD 600 anuales (Open Source Collective, s. f.-a, s. f.-b).

| **Política de mantenimiento** | **Intervenciones por año** | **Patrocinio anual** | **USD** |
|---|---|---|---|
| Seguir cada versión con cambio confirmado o posible en las notas, enero a septiembre, 4 a 22 h por intervención | 58 a 89 | $ 2 059 232 a $ 17 379 208 | 1332,84 a 11 248,68 |
| Seguir cada versión con cambio confirmado o posible en las notas, julio a septiembre, 4 a 22 h por intervención | 12 a 28 | $ 426 048 a $ 5 467 616 | 275,76 a 3538,91 |
| Una intervención por serie menor, 4 a 22 h por intervención | ≈ 12 | $ 426 048 a $ 2 343 264 | 275,76 a 1516,68 |
| Trimestral con la cota baja de 4 h | 4 | $ 142 016 | 91,92 |
| **Trimestral con la cota alta de 22 h, adoptada, con amortización y energía** | **4** | **$ 820 203 a $ 820 480** | **530,88 a 531,06** |

*Tabla A.III.6. Sensibilidad del punto de equilibrio del sostenimiento. Fuente: elaboración propia sobre anomalyco (s. f.-c, s. f.-d) y la estimación de readaptación del apartado X.5.*

## A.III.3 · Historial del repositorio

La Tabla A.III.7 reúne las referencias y el volumen de actividad del repositorio, y el commit de cada hito.

| **Campo** | **Contenido** |
|---|---|
| Enlace al repositorio | <https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP> |
| Enlace al tablero de gestión | <https://trello.com/b/BhNydwGK> |
| Período cubierto por el historial | 24/09/2026 a la etiqueta `v2.0.0` [DATO PENDIENTE: fecha de la etiqueta v2.0.0] |
| Commits de los hitos | `v1` `a57c26b`, `v2` `be010cf`, `v3` `d8fa23e`, versión congelada `0df6cb7`, `v1.0.0` `606fb04`, `v1.0.0+docs.1` `4b014df` y `v1.0.0+ci.1` `0816347`; `v2.0.0`, en XIII.1 |
| Cantidad de commits del autor en el período | [DATO PENDIENTE: commits hasta la etiqueta v2.0.0] hasta `v2.0.0`; 216 hasta `v1.0.0` y 229 hasta `v1.0.0+docs.1` |

*Tabla A.III.7. Referencias del repositorio, del tablero y de los hitos. Fuente: elaboración propia sobre el historial del repositorio.*

Las fechas planificadas y efectivas de cada hito, con sus desvíos, constan en VI.1 (Tabla 32), y las corridas del canal de integración continua, en A.III.8.

## A.III.4 · Declaración de coautoría

El Informe Grupal de Encuadre Común se elabora una sola vez para los dos proyectos del grupo y delimita el sector de los recursos. El apartado II.5.5 y la Tabla 14 parten de esa delimitación. El autor los actualiza por su cuenta el 04/11/2026 con los valores vigentes de RIGE y fuentes verificadas. Esa actualización carece de coautoría, y el documento colectivo se actualiza aparte con el otro integrante. Integrantes y distribución del trabajo: Joaquín Sebastián Sánchez (RIGE) y Santiago Agustín Nuñez (CODI), cada uno a cargo de la redacción correspondiente a su proyecto. Responsable de carga: Joaquín Sebastián Sánchez. Enlace al documento colectivo: <https://docs.google.com/document/d/1dq6d9cQXI9PWWcX1-NqbTbL5dC4YDrLE/edit?usp=sharing>. El encuadre del sector donde vive el problema, en cambio, es propio de este proyecto y se elabora sin coautoría, conforme al apartado II.5.1.
