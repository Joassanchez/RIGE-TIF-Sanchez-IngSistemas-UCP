# Bitácora individual de proceso y decisiones

| Identificación | |
|---|---|
| Apellido y nombre | Sánchez, Joaquín Sebastián |
| DNI | 45.452.416 |
| Proyecto | RIGE: plataforma local para la resolución y explicación de la configuración efectiva y su procedencia en OpenCode 1.18.25 |
| Equipo e integrantes | Proyecto individual |
| Repositorio | <https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP> |
| Etiqueta de versión | `v1.0.0+docs.1` (`4b014df`) |
| Período que cubre | Acumulada, con las entradas de las semanas 13 a 15 arriba |

## Criterio de registro

Entrada más reciente arriba. Cada entrada consigna los seis elementos de la consigna (AE4, apartado 13).

**Autoría y reconstrucciones.** Desde el 05/11/2026, los borradores base de las entradas se generan como apoyo a partir del repositorio y de las decisiones de cada sesión, con revisión, control y ajuste del autor (criterio de la cátedra del 08/10/2026 y consigna AE4 v02). Las entradas rotuladas «Reconstrucción» se redactan el 05/11/2026 desde commits, registros de decisión y evidencia; su fecha corresponde a los hechos.

**Entradas hasta el 16/10/2026.** Constan en la Bitácora Individual entregada en la subcarpeta AE2 del Portafolio; se incluyen al cierre las dos reconstrucciones del `05/10` y `14/10` como respaldo completo.

## Entradas de la AE4 (semanas 13 a 15)

### 17/11/2026 · Prueba del manual por un tercero, corrección previa del docente y poda de anexos

1. **Qué se decidió.**
   - **Prueba del manual en Windows 11:** ejecutar en una sola sesión la prueba del manual y la acreditación de RNF-06 CA-3 sobre `v1.0.0+docs.1`, realizada por Santiago Agustín Nuñez (15:10 a 15:40, Windows 11 25H2, cuenta Estándar). La única dificultad observada (ubicación de la explicación de la regla debajo del filtro en lugar de «¿Qué significa?») se registra como observación sin mover la etiqueta `v1.0.0+docs.1`.
   - **Aporte frente al brazo de probar:** separar del veredicto en tres planos: (a) probar ejecuta la acción protegida en 8 de 8 ejecuciones con primera regla sin efecto; (b) probar ejecuta OpenCode y escribe en las entradas en 62 de 120 ejecuciones; (c) costo como lectura exploratoria con punto de equilibrio (9 % en E2, 39 % en E1), dejando la valorización hipotética con `gpt-6.1-sol` solo en A.I.8.
   - **Ajustes formales previos a la entrega:** correo enviado a la referente con R-01 a R-22, problema reformulado, conformidad con `v1.0.0` y consultas del docente; corrección de contradicciones y formulaciones negativas; APA con «, y»; Resumen de 594 palabras; carátula sin lista de capítulos e índices como campos de Word en `tools/armar.py`.
   - **Poda de Anexos y Anexo III:** eliminar incidentes operativos sin impacto en datos o alcance en el Anexo I, evitar repeticiones metodológicas entre cuerpo y anexos, limpiar crónica de ejecución en fichas de requisitos (A.III.6), y compactar filas históricas y duplicados entre A.III.1 y A.III.2 en `00-gestion/anexo-III.md` conservando todos los códigos `D-01` a `D-77`.
2. **Alternativas y criterio de descarte.**
   - Publicar `v1.0.0+docs.2` por la observación de la prueba del manual: descartada porque no impidió completar el paso ni cambia la versión entregada.
   - Hacer la prueba del manual el propio autor: descartada porque incumple V.2.
   - Volver a medir el brazo de probar con `gpt-6.1-sol` o presentar esa tarifa en Resumen/Conclusiones: descartadas por falta de cuota/tiempo y por ser incomprobables sobre el consumo de ese modelo.
   - Excluir las sesiones anidadas del costo de probar o comparar «RIGE 0 de 138» como resultado: descartadas por el autor (las sesiones son parte del procedimiento y la ausencia en RIGE es consecuencia de diseño).
   - Eliminar o renumerar códigos `D-nn` históricos en Anexo III: descartada porque rompería remisiones explícitas del cuerpo.
3. **Evidencia.** `01-relevamiento/evidencia/constancia-prueba-manual-tercero_20261117.docx` (`bun test`: 1665 aprobadas, 0 fallidas); `01-relevamiento/linea-base/verificacion/20261113-v1.0.0/LEEME.md` (§9 y §10, `equilibrio_probar.py`, `acciones_probar.py`); `01-relevamiento/validacion/20261117_CorreoReferente_Sanchez.md`; `informe/00-resumen.md`, `informe/conclusiones.md`, `informe/anexos/anexo-I-datos-relevados.md`, `informe/anexos/anexo-III-catalogo-integracion-marcaria.md`, `00-gestion/anexo-III.md`, `tools/armar.py`.
4. **Aporte personal.** Gestión y observación sin intervenir en la prueba del tercero; objeciones metodológicas sobre el brazo de probar y la tarifa de `sol`; envío del correo a la referente; revisión de trazas de sensibilidad, aprobación de la poda de anexos y de las correcciones de cierre en capítulos I–XIII.
5. **Desacuerdo.** Con la propuesta inicial de usar la cota sin sesiones de prueba y la cifra con tarifa de `sol` en el Resumen y las Conclusiones; prevaleció el criterio del autor.
6. **Herramienta auxiliar.** Ver tabla de declaración, filas del 17/11.

### 16 y 17/11/2026 · Caps. VI, VIII, XI y XIII, Conclusiones, Resumen y revisión previa al envío

1. **Qué se decidió.**
   - Redactar los capítulos faltantes (VI, VIII, XI y XIII), las Conclusiones y el Resumen; reordenar los Caps. VI, IX, XI y XIII según la guía de cátedra; podar el Cap. I; unificar tablas y figuras en una serie única; y preparar la versión previa para revisión docente.
   - En el Cap. VI: separar planificación (Cap. V) de ejecución real (Cap. VI); documentar desvíos de `v2`, `v3` y `congelada` por calendario académico (A.III.4); reconstruir actas de revisión y retrospectiva de iteraciones 1 a 3 (`00-gestion/actas-revision-retrospectiva.md`); declarar la falta de registro horario usando commits por tramo como indicador de actividad; actualizar Trello hasta `v1.0.0`.
2. **Alternativas y criterio de descarte.** Reconstruir horas trabajadas desde commits: descartada por falta de respaldo verificable. Calificar numéricamente probabilidad e impacto de riesgos sin fuente: descartada. En Cap. VIII, clases de Niza 35 (gestión y comercialización) y 41 (educación y edición): descartadas por ajenas al alcance de RIGE. En Cap. XI, `H1` (LLM en el producto): descartada como ornamento frente a `RNF-05` y variabilidad; `H2` (clasificación asistida): postergada con índice `3,40` hasta acreditar ahorro ≥ 42 h/año.
3. **Evidencia.** `informe/cap-06/`, `cap-08/`, `cap-11/`, `cap-13/`, `conclusiones.md`, `00-resumen.md`; `00-gestion/actas-revision-retrospectiva.md`; commits `bc47a3f`, `3954e30`, `fd091ba`, `5878373`, `b7ca493`, `2814e79`, `13de182`, `b75a8f9`, `f4522d8` y `61a2f71`; R-20 a R-22 en A.II.1.
4. **Aporte personal.** Ejecución de las consultas públicas al INPI y RDAP/NIC Argentina del 16/11/2026; lectura, ajuste y decisiones de contenido y estructura en Caps. VI, VIII, XI y XIII.
5. **Desacuerdo.** Proyecto individual. Se corrigió el estado inicial de las actas en VI.3 al reconstruirlas desde los registros.
6. **Herramienta auxiliar.** Ver tabla de declaración, filas del 16 y el 17/11.

### 15 y 16/11/2026 · Revisión de los capítulos escritos (I a V, VII, IX y X)

1. **Qué se decidió.** Revisar todos los capítulos escritos antes de redactar los pendientes: asignar a cada apartado su función estricta, eliminar duplicaciones mediante remisiones al cuerpo o anexos, mover resultados finales exclusivamente a Conclusiones, mantener Cap. V como plan fechado, unificar la numeración de tablas y figuras, y juzgar OE-4 con el criterio estricto de ADR-098 (punto 27) sin ablandar el umbral de costo de E1 tras conocer el dato. Se aceptaron ADR-110, ADR-111, ADR-112 y ADR-114 ya implementados en `v1.0.0`, y se resolvió agregar la licencia MIT propia recién al publicar tras la aprobación del TIF.
2. **Alternativas y criterio de descarte.** Modificar ADR-098 tras conocer el dato para alcanzar OE-4: descartada por invalidez metodológica. Conservar dos series de numeración (AE1 y AE2): descartada por ambigüedad en remisiones. Rehacer Figura 1 en Mermaid: descartada frente a un guion determinista local (`tools/figura_contexto.py`).
3. **Evidencia.** Commits `8b0a5b3`, `76c3d2a`, `37ed34c`, `2d19c1c`, `eee5770`, `af530e6`, `1dd8958` y `20f3112` (reducción del cuerpo revisado de 48 111 a 31 040 palabras); corrección de inconsistencias detectadas contra el código de `v1.0.0` (vía administrada, comparación, filtro, historial y `worktree` en JSON).
4. **Aporte personal.** Definición de criterios de poda, validación del Cap. II base, rechazo a modificar el umbral de E1 y revisión integral de tablas, figuras y consistencia contra `v1.0.0`.
5. **Desacuerdo.** Proyecto individual; se descartaron sugerencias de revisión automática que reponían contenido retirado o alteraban el plan del Cap. V.
6. **Herramienta auxiliar.** Ver tabla de declaración, filas del 15 y el 16/11.

### 13/11/2026 · Auditoría externa de `src/`, mejoras de fidelidad, CLI y rediseño web

1. **Qué se decidió.** Realizar una crítica externa en tres pasadas (CLI, web y diseño interno) sobre `src/` con solo cinco invariantes de producto, y aplicar sus hallazgos más un rediseño visual de la interfaz web solicitado tras prueba de uso:
   - **Fidelidad (T6-01 a T6-06):** alinear la normalización previa a la fusión con OpenCode 1.18.25 (`permission` como texto, claves duplicadas en objeto, claves en plural, configuraciones rechazadas y archivos vacíos o con BOM) y sumar cinco escenarios `v6-*` con referencia nativa.
   - **CLI y web (T6-07 a T6-20):** procedencia completa sin recorte, vocabulario unificado, paleta por roles, mensajes de error accionables y deduplicación de análisis repetidos (ADR-115, ADR-116 y modificación de ADR-113, aceptados el 13/11).
   - **Rediseño visual web (T6-21 a T6-24):** paleta azul petróleo, selector de tema sin JavaScript (cookie), tabla de valores simplificada, inicio/matriz con bloques de color, barra de contexto única y pie técnico. El autor considera útil la interfaz para su propósito y registra la mejora visual profunda como trabajo futuro.
2. **Alternativas y criterio de descarte.** Pasar `/resolver` a `POST`: descartada por contradecir RNF-09 (se adopta deduplicación en ADR-115). Propagar errores de lectura de `{file:}` como falla interna o normalizar cadenas en `OPENCODE_PERMISSION`: descartadas tras verificar contra el binario de OpenCode 1.18.25 que coinciden con el comportamiento vigente.
3. **Evidencia.** Escenarios `src/pruebas/escenarios/v6-*` y 37 referencias nativas coincidentes con `opencode-windows-x64` 1.18.25; ADR-113 (modificado), ADR-115 y ADR-116; suite en Windows (1663 aprobadas, 2 omitidas, 0 fallidas) y Ubuntu 26.04 en Docker (1641 aprobadas, 3 omitidas, 0 fallidas tras T6-20).
4. **Aporte personal.** Pedido de auditoría sin ADR previos, pruebas de uso con capturas y defectos visuales, elección de paleta y aceptación de ADR-113, ADR-115 y ADR-116.
5. **Desacuerdo.** Ninguno; se descartó una propuesta de la crítica (`NUC-13`) tras comprobar con el binario que el comportamiento vigente ya era fiel. Aprendizaje registrado: la falta de maqueta previa y la restricción estricta sin JavaScript limitaron el rediseño visual.
6. **Herramienta auxiliar.** Ver tabla de declaración, filas del 13/11.

### 12/11/2026 · Refactor de cierre de `src/` y ajuste del arnés de medición

1. **Qué se decidió.** Refactorizar `interfaces/` y `arranque/` sin alterar el comportamiento ni el contrato JSON (ADR-114 M-A): unificación de subcomandos, ensamblado único, almacén perezoso, renderizador por subcomando, enrutador web por tabla y pruebas organizadas por comportamiento. Además, se incorporó `T5-28` (extensión de la forma relativa en RF-07 CA-5 a rutas absolutas con comodín final, surgida de un piloto sobre `N-14`, declarada como cambio previo a la medición final) y se corrigió el arnés de medición en `MED-20` (envoltorio `rige` con `como-dev`, TLS bajo escudo web y ensayo real).
2. **Alternativas y criterio de descarte.** Rediseñar `nucleo/` y `opencode/`: descartada por riesgo sobre RNF-02 antes de la etiqueta. Salida JSON abreviada para medición: descartada por alterar el contrato preregistrado. Modificar instrucciones de los brazos por el error del envoltorio: descartada por violar el punto 37 del preregistro.
3. **Evidencia.** Escenario `src/pruebas/escenarios/v5-ruta-absoluta-tapada/REFERENCIA.json`; ADR-098 (puntos 47 a 49); verificación en Windows (1545 aprobadas, 0 fallidas) y Ubuntu 26.04 en Docker (1537 aprobadas, 0 fallidas); arnés (`herramientas` 207 y `vm/simulado` 106 pruebas); commits `97f9994`, `e602f22`, `c260ea6` y `8c5a40a`.
4. **Aporte personal.** Pedido del refactor, decisión de incluir `T5-28` antes de medir, aceptación de puntos 47 a 49 de ADR-098 y detección del bloqueo TLS en el piloto.
5. **Desacuerdo.** Proyecto individual. Se corrigieron en revisión tres falsos negativos de `T5-28` y firmas de prueba en `T5-30`.
6. **Herramienta auxiliar.** Ver tabla de declaración, filas del 12/11.

### 11/11/2026 · Rediseño web con el recorrido de la maqueta v0 (ADR-113) y CLI legible (ADR-114)

1. **Qué se decidió.** Reorganizar la interfaz web según la maqueta v0 (recorrido Inicio → resumen del proyecto → agente → permiso o hallazgos, nombre y fecha en lugar de número, un solo buscador, enlaces `ruta:línea:columna` a VS Code, HTML generado en el servidor) y pulir la salida de texto en la CLI manteniendo el JSON intacto por tubería (ADR-113 y ADR-114 propuestos). Se verificó con `opencode agent list` que los roles de `AGENTS.md` no son agentes de OpenCode.
2. **Alternativas y criterio de descarte.** Conservar pestañas originales: no resolvía la orientación. Copiar líneas crudas del archivo en hallazgos: arriesgaba exponer credenciales literales (RNF-04). Observar `AGENTS.md`: quedaba fuera del adaptador vigente. Migrar a React: agregaba JavaScript y complejidad sin necesidad de interacción en cliente.
3. **Evidencia.** Commits `564eb00`, `b8d97db`, `991d43e`, `e5fa774`, `785af26`, `f085d3d`, `382c737`, `29cfbb6` y `4aa5e02`; pruebas en Windows (1472 aprobadas) y Ubuntu 26.04 en Docker (1465 aprobadas); capturas en temas claro y oscuro a 360 px sin desbordamiento.
4. **Aporte personal.** Pruebas de uso con proyectos propios, crítica de usabilidad, aporte de la maqueta v0 y validación de recomendaciones.
5. **Desacuerdo.** Proyecto individual. Se incorporaron restricciones de revisión sobre metadatos faltantes y construcción de enlaces desde datos estructurados.
6. **Herramienta auxiliar.** Ver tabla de declaración, filas del 11/11.

### 10/11/2026 · Panel único, diseño responsive, mapa de vías, comparación y recientes

1. **Qué se decidió.** Consolidar la consulta web en un panel único responsive (sin desbordamiento a 360 px), incorporar el mapa completo de las ocho vías y la matriz `reglas` (ADR-111 propuesto), e implementar comparación de resoluciones y proyectos recientes con paridad en CLI (ADR-112 propuesto).
2. **Alternativas y criterio de descarte.** Ocultar vías vacías en el mapa: impedía descartar orígenes sin hallazgos. Comparar JSON guardado como texto plano: introducía ruido de orden y rutas. Funciones exclusivas de la web: descartadas por romper paridad con la CLI (ADR-058).
3. **Evidencia.** Commits `6eef1f4`, `41b215c`, `4118a09`, `cc36c18`, `87c2eda`, `fafbb28`, `d814418`, `8136e4e`, `641d220` y `d9324ef`; suite en Windows (1364 aprobadas) y Ubuntu (1358 aprobadas); capturas CDP a 360 px.
4. **Aporte personal.** Observaciones de uso y autorización del alcance de mejoras.
5. **Desacuerdo.** Proyecto individual; se garantizó en revisión la paridad de `comparar` y `recientes` en la CLI y la inclusión de la vía administrada.
6. **Herramienta auxiliar.** Ver tabla de declaración, filas del 10/11.

### 09/11/2026 · Cierre de `src/` (bloque B3): conductas de PIL-B, oráculos y RNF-05

1. **Qué se decidió.** Priorizar el cierre de `src/` como camino crítico hacia la etiqueta y la medición. Se resolvieron las tres conductas de PIL-B (D-75 a D-77; R-17 a R-19): `valores` sin `--explicar` y código 2 para argumentos inválidos; valores literales fuera de RNF-04 con advertencia en el manual; confirmación de forma relativa en RF-07 CA-5 mediante evaluador propio (binario de OpenCode solo como evidencia de prueba). Se completaron los oráculos de prueba, la cobertura de 24 requisitos y 70 CA, la caracterización de `core.worktree` y `core.bare`, la medición de RNF-05 en Docker con `strace` y la primera versión de `src/MANUAL.md`.
2. **Alternativas y criterio de descarte.** `valores --explicar`: duplicaría la procedencia ya informada. Enmascarar credenciales literales: heurístico con falsos positivos. Verificar forma relativa con el binario en uso: incompatible con el modo de solo lectura y sin ejecución de OpenCode (ADR-102).
3. **Evidencia.** Commits `d0ec131`, `99f8762`, `d29069b`, `acf8793`, `2882354`, `7f0fe72`, `e2e00f2`, `30f8408`, `8620aff`, `340d095`, `c54067a`, `ab65bd9`, `c82a749`, `173b55f`, `05feda7`; `src/pruebas/datos/salidas-ee7cbf5.json`; pruebas en Windows (1275 aprobadas) y Ubuntu en Docker (1269 aprobadas).
4. **Aporte personal.** Decisiones D-75 a D-77 y delegación del cierre técnico.
5. **Desacuerdo.** Proyecto individual. Se corrigió un caso de `configuracion-invalida` que una pre-crítica había marcado como inalcanzable tras localizar su disparador.
6. **Herramienta auxiliar.** Ver tabla de declaración, filas del 09/11.

### 06/11/2026 · Capítulo VII, Marketing del Proyecto, y propagación del preregistro

1. **Qué se decidió.** Redactar el Cap. VII aplicando ADR-108 y D-73 (cinco roles con criterio común, adopción por autoservicio, reglas cerradas de E-03 y precedencia de E-04), omitir referencias no verificadas directamente (Kotler y Armstrong, 2012) y retirar del informe menciones a la estructura interna de agentes conservando «una herramienta de IA» donde produce o clasifica datos del relevamiento.
2. **Alternativas y criterio de descarte.** Limitar a dos segmentos: omitía validación y financiamiento. Comprometer integración con el agente o adopción acompañada por EMSA: fuera de construcción y de implantación. Regla 3 de 5 con repetición o estado «no ejecutado» en E-03: no decidían ni sancionaban falta de participantes.
3. **Evidencia.** `informe/cap-07/`; ADR-108 y D-73; declaración del autor del 06/11/2026 sobre ausencia de uso propio previo (AE4-26); commit `0efa74f`.
4. **Aporte personal.** Orden de trabajo, reglas de E-03 y aceptación de ADR-108.
5. **Desacuerdo.** Proyecto individual. Se corrigió un hallazgo bloqueante detectado en la crítica del Cap. VII sobre la constancia.
6. **Herramienta auxiliar.** Ver tabla de declaración, filas del 06/11.

### 05 y 06/11/2026 · Preregistro de la medición final (ADR-098, puntos 31 a 46)

1. **Qué se decidió.** Fijar y aceptar el 06/11/2026 el preregistro completo antes de ejecutar agentes con RIGE: MVP de 18 Must (cobertura sin agente 22/33 en E2 y 5/5 con éxito falso; meta 4/5); tolerancias por remuestreo de 5000 iteraciones con veto absoluto por exposición; conjunto reservado de 4 variantes; `build` como ejecutor decisorio y Charles como réplica; criterio de mejora con objetivo logrado en 2/3, control contemporáneo, denominador fijo y salvaguarda vinculante de costo por pedido resuelto; y orden de no recortar brazos ni revisiones por cuota.
2. **Alternativas y criterio de descarte.** Exigir ambos ejecutores (eleva falso fracaso por modelo compartido); contar abandono reconocido como mejora; excluir no evaluables del denominador; controlar los 46 problemas sin RIGE (costo excesivo); agregar `--help` al producto para la instrucción; invalidar ejecuciones que tocan archivos fuera de configuración.
3. **Evidencia.** `01-relevamiento/linea-base/verificacion/20261105-preregistro/` (`PREREGISTRO.md`, `cobertura/`, `remuestreo/`, `adjudicacion/`); ensayo en `verificacion/20261105-med19/`; pruebas de arnés (204 y 103); commits `92a5bd6`, `b6b9a42` y `c9b6746`.
4. **Aporte personal.** Reglas de la sesión, rechazo a recortar el diseño por cuota y aceptación de los puntos 31 a 46.
5. **Desacuerdo.** Con la propuesta de postergar correcciones y recortar brazos del ensayo por cuota; se aplicó todo lo previsto.
6. **Herramienta auxiliar.** Ver tabla de declaración, filas del 05 y 06/11.

### 05/11/2026 · Migración a tres anexos, medición de escala e Instrumentos 36, 37 y 39

1. **Qué se decidió.** Aprobar ADR-107 y migrar el informe de siete a tres anexos (I datos relevados, II documentos del entorno o dominio, III otros anexos) mediante guion determinista auditado; ejecutar E-01 en contenedor antes de la entrega (`e01-escala-contenedor_20261105.md`); completar los Instrumentos 36 (hoja de ruta), 37 (evaluación de tecnologías emergentes: clasificación asistida de notas postergada con índice 3,40 y explicación con LLM descartada como ornamento) y 39 (escalabilidad de 32 a 320 archivos, con cinco experimentos E-01 a E-05); y mantener esta bitácora fuera de git.
2. **Alternativas y criterio de descarte.** Migrar anexos manualmente (mayor riesgo de error que un guion verificado); conservar siete anexos (incumple el punto 19 de la lista formal); declarar la escala sin medir; incluir integración con el agente como Hipótesis 2 del Instrumento 37.
3. **Evidencia.** `01-relevamiento/evidencia/e01-escala-contenedor_20261105.md`; `instrumentos/instrumento-36-hoja-ruta.md`, `instrumento-37-factibilidad.md`, `instrumento-39-escalabilidad.md`; `00-gestion/decisiones/ADR-107-tres-anexos-tabla-equivalencias.md`; commit `c9b6746`.
4. **Aporte personal.** Aceptación de ADR-107, decisión sobre la bitácora y aprobación de los instrumentos y criterios de cierre.
5. **Desacuerdo.** Con la recomendación de volver a versionar la bitácora en git; se mantuvo fuera por decisión del autor.
6. **Herramienta auxiliar.** Ver tabla de declaración, filas del 05/11.

### 04/11/2026 · Auditoría del informe con los apuntes de la AE3 (reconstrucción)

1. **Qué se decidió.** Fijar la regla de veredicto (ADR-098, punto 27; D-70), corregir el clasificador `proceso.py` (punto 26), ajustar denominador de productividad y alcance del reservado (puntos 28 y 29), tratar la adopción como antecedente y la presión competitiva sin verificar (D-69), reorganizar I.3.3 por decisión (D-71), y ajustar criterios en el catálogo (RNF-06 y RNF-07).
2. **Alternativas y criterio de descarte.** Mantener «ejecución completa» como indicador de OE-4 (se cumple aunque la meta falle) y conservar la tabla por niveles de I.3.3 (dejaba como principal una consulta sin error).
3. **Evidencia.** `01-relevamiento/evidencia/rnf05-sin-red_20261104.md`, `rnf07-medicion-contenedor_20261104.md`, `rnf07-comando-nativo-referencia_20261104.md`; commits `1bdfe50`, `a5fa1b1` y `da359ed`.
4. **Aporte personal.** Decisiones de cierre documental y validación de ajustes.
5. **Desacuerdo.** Ninguno; proyecto individual.
6. **Herramienta auxiliar.** Ver tabla de declaración, fila del 04/11.

### 03/11/2026 · Cierre de las iteraciones 3 y 4 (reconstrucción)

1. **Qué se decidió.** Integrar la iteración 3 en `main` (`v3`) y completar la iteración 4 de estabilización publicando la versión congelada `0df6cb7`.
2. **Alternativas y criterio de descarte.** Mantener el tiempo límite de captura en 1000 ms en Linux: descartada por fallos intermitentes en CI (ampliado a 1200 ms).
3. **Evidencia.** Corridas `41720793417`, `41743284212` y `41743288096`; 1014 pruebas aprobadas, 2 omitidas y 0 fallidas; retiro de cifra sin respaldo de 14,4 ms en RNF-07.
4. **Aporte personal.** Merge y publicación de etiquetas `v3` y `congelada`.
5. **Desacuerdo.** Ninguno; proyecto individual.
6. **Herramienta auxiliar.** Ver tabla de declaración, fila del 03/11.

### 02/11/2026 · Decisiones de la iteración 3 (reconstrucción)

1. **Qué se decidió.** Aceptar ADR-104 (variables de entrada en el resumen por su contenido), ADR-105 (modelo y alcance de hallazgos) y ADR-106 (gestores en Windows y `PATH` inaccesible).
2. **Alternativas y criterio de descarte.** Constan en cada ADR; en ADR-105, el *frontmatter* roto de Markdown queda fuera como limitación.
3. **Evidencia.** Contraste contra el binario de OpenCode 1.18.25 y commit `397be91`.
4. **Aporte personal.** Aceptación de ADR-104 a ADR-106 en `INDICE.md`.
5. **Desacuerdo.** Ninguno; proyecto individual.
6. **Herramienta auxiliar.** Ver tabla de declaración, fila del 02/11.

### 30/10/2026 · Unión de v2 e inicio de la iteración 3 (reconstrucción)

1. **Qué se decidió.** Integrar `v2-permisos` (`v2`), aceptar ADR-102 (detección de versión sin ejecutar OpenCode) y ADR-103 (RF-09 ante protección nativa debilitada), descartar pruebas metamórficas durante el período y trasladar RF-12 a la iteración 3.
2. **Alternativas y criterio de descarte.** Pruebas metamórficas: descartadas porque el oráculo contra el binario ya cubre RNF-02; pasan a trabajo futuro.
3. **Evidencia.** Corrección de fallos de Windows en CI (`8862069`, `5007e4c`), 761 pruebas, merge `be010cf` y verificación de agentes internos (`opencode-agentes-internos-H18`).
4. **Aporte personal.** Aceptación de ADR-102 y ADR-103; merge y etiqueta `v2`.
5. **Desacuerdo.** Ninguno; proyecto individual.
6. **Herramienta auxiliar.** Ver tabla de declaración, fila del 30/10.

### 29/10/2026 · AE3

Instancia de evaluación parcial teórica individual, sin entrega de software ni insumos incorporados al informe (registrado en `00-gestion/estado.md` el 05/11/2026).

### 25/10/2026 · Iteración 2: permisos (reconstrucción)

1. **Qué se decidió.** Implementar el módulo de permisos (T2-01 a T2-18) y aceptar ADR-101 (cálculo del árbol de trabajo con criterio de Git sin lanzar subprocesos).
2. **Alternativas y criterio de descarte.** Constan en ADR-101 (lanzar `git rev-parse` descartado por restricción de proceso/rendimiento).
3. **Evidencia.** Evaluador copiado con atribución (`49a0459`) y oráculo de decisiones contra el binario (`21e764c`, `ee67136`).
4. **Aporte personal.** Aceptación de ADR-101 y revisión del incremento.
5. **Desacuerdo.** Ninguno; proyecto individual.
6. **Herramienta auxiliar.** Ver tabla de declaración, fila del 25/10.

### 24/10/2026 · Revisión de la medición y mejora del Cap. I (reconstrucción)

1. **Qué se decidió.** Incorporar a ADR-098 (puntos 19 a 25) la tolerancia por ruido en no regresión, el conjunto reservado como no regresión, el brazo con instrucción de probar, la rama de respaldo completa y las tres lecturas descriptivas (tasa condicionada, productividad y origen del error).
2. **Alternativas y criterio de descarte.** Exigir no regresión con tolerancia cero: descartada porque la variación medida del ejecutor produciría fallos sin efecto real de RIGE.
3. **Evidencia.** Revisión del Cap. I y commits `9a8f90f` y `8750b19`.
4. **Aporte personal.** Aceptación de la modificación y commits de revisión.
5. **Desacuerdo.** Ninguno; proyecto individual.
6. **Herramienta auxiliar.** Ver tabla de declaración, fila del 24/10.

### 22/10/2026 · Decisiones posteriores a la línea de base (reconstrucción)

1. **Qué se decidió.** Decisiones posteriores a los datos de la línea de base, declaradas en ADR-098: un único mecanismo observado (ruta absoluta; 5/33 problemas con éxito declarado falso), colateral de batería como exceso de alcance, salvaguarda de costo en USD (+15 % en E2 y +10 % en E1) y consolidación de 52 a 27 problemas/requisitos.
2. **Alternativas y criterio de descarte.** Reducción del 50 % del costo por pedido resuelto: descartada por elegir el subconjunto por su resultado (ADR-098, Contexto 20). Umbral de +25 % en E1: reducido a +10 % por objeción del autor (Contexto 21).
3. **Evidencia.** `01-relevamiento/linea-base/verificacion/20261021-LB-ADR098/LEEME.md` y revisión crítica del criterio de costo.
4. **Aporte personal.** Aprobación de decisiones y objeción que redujo la tolerancia en E1; commits `bb928a3`, `9058da1`, `2c0f062`, `3ad0728`, `7712aa6`, `cafdb4b`, `9244a53` y `36e8e3d`.
5. **Desacuerdo.** Con la propuesta inicial de tolerancia de +25 % en E1; prevaleció el límite más estricto del autor (+10 %).
6. **Herramienta auxiliar.** Ver tabla de declaración, fila del 22/10.

### 19 al 21/10/2026 · Medición de la línea de base (reconstrucción)

1. **Qué se decidió.** Aceptar ADR-098 (banco estratificado de 46 tareas), habilitar la verificación por comportamiento con credencial del desarrollador (Contexto 10, alternativa B) y ejecutar la línea de base.
2. **Alternativas y criterio de descarte.** Declarar el límite sin credencial (dejaba en cero la verificación por comportamiento) o usar proveedor simulado para el desarrollador: descartadas.
3. **Evidencia.** 402 ejecuciones válidas con ambos ejecutores, admisión nativa 46/46 y archivo con SHA-256 (`verificacion/20261020-archivo-evidencia/LEEME.md`); commits `084a8de`, `b0ff2b4` y `3246b31`.
4. **Aporte personal.** Aceptación de ADR-098 y conformidad con las condiciones de ejecución.
5. **Desacuerdo.** Ninguno; proyecto individual.
6. **Herramienta auxiliar.** Ver tabla de declaración, fila del 19 al 21/10.

## Declaración de uso de inteligencia artificial

Registro consolidado por hito y herramienta (consigna AE4, apartado 14).

| Fecha | Herramienta | Función | Pieza, archivo o commit | Verificación posterior |
|---|---|---|---|---|
| 17/11 | Antigravity (Gemini 4 Hydrogen) | Revisión crítica y edición de Anexos I y III (reglas de incidentes operativos, separación cuerpo/anexos, limpieza de crónica en A.III.6 y compactación de `D-nn` en A.III.1/A.III.2) | `informe/anexos/anexo-I-datos-relevados.md`, `anexo-III-catalogo-integracion-marcaria.md`, `00-gestion/anexo-III.md` | Aprobación del autor previa a cada edición; búsqueda sin marcadores pendientes; `tools/estilo.py` sin errores |
| 17/11 | Antigravity (Gemini) | Propagación de la prueba del manual por un tercero a capítulos, Conclusiones y Anexos | IV.1, VI.2, VI.5, VI.6, VII.3, XIII.3, Conclusiones, Anexos I y III | Revisión del diff y lectura por el autor |
| 17/11 | Claude Code (`claude-opus-5-5`) y Codex (`gpt-6.1-sol`) | Análisis de sensibilidad y trazas de probar (`equilibrio_probar.py`, `acciones_probar.py`), correcciones formales previas a la entrega, correo a la referente, ajustes de `tools/armar.py` y borrador guía de bitácora | `01-relevamiento/linea-base/verificacion/20261113-v1.0.0/`, `informe/00-resumen.md`, `conclusiones.md`, `anexo-I-datos-relevados.md`, `tools/armar.py`, `00-gestion/bitacora.md` | Reproducción numérica (diferencia `4,4 × 10⁻¹⁶`), `tools/estilo.py` (`R11` 90→81), conteo de Resumen (594 palabras) y revisión del autor |
| 16 y 17/11 | Claude Code (`claude-opus-5-5`), Codex (`gpt-6.1-sol`) y Antigravity (Gemini 4 Hydrogen) | Borradores de apoyo, controles, mejoras de estilo y revisión cruzada en Caps. VI, VIII, XI y XIII, Conclusiones y Resumen; reorganización de Caps. VI, IX, XI y XIII; actas de iteraciones 1 a 3 y alineación de Instrumentos 36, 37 y 39 | `informe/cap-06/`, `cap-08/`, `cap-11/`, `cap-13/`, `conclusiones.md`, `00-resumen.md`, `00-gestion/actas-revision-retrospectiva.md`, `f4522d8`, `bc47a3f` a `61a2f71` | Contraste de cifras y citas contra repositorio, `tools/estilo.py` y lectura del autor |
| 16/11 | Claude Code (`claude-opus-5-5`) y Codex (`gpt-6.1-sol`) | Ensayo del manual de `v1.0.0` y revisión de entrega `v1.0.0+docs.1` (`T7-01`: README, MANUAL y regeneración de referencia de `apply_patch`) | `01-relevamiento/evidencia/ensayo-manual-v1.0.0_20261116.md`, `src/README.md`, `src/MANUAL.md`, `d7c9add` | Suite completa en Windows 11 (1665/0) y Ubuntu 26.04 (1658/0), `verificar` y `cobertura` sin diferencias |
| 15 y 16/11 | Claude Code (`claude-opus-5-5`), Codex (`gpt-6.1-sol`) y Antigravity (Gemini 4 Hydrogen) | Poda, reestructura y revisión cruzada de los Caps. I a V, VII, IX y X; figuras 1 y 5 a 8; unificación de numeración de tablas y figuras | `8b0a5b3`, `76c3d2a`, `37ed34c`, `2d19c1c`, `eee5770`, `af530e6`, `1dd8958`, `20f3112` | Contraste con código de `v1.0.0`, guion de verificación de remisiones y `tools/estilo.py` |
| 13/11 | Claude Code (`claude-opus-5-5`), Claude Fable 5.2 y Antigravity (Gemini 4 Hydrogen / 3.8 Flash) | Auditoría externa de `src/`, correcciones de fidelidad (`T6-01` a `T6-06`), mejoras de CLI/web (`T6-07` a `T6-20`) y rediseño visual web (`T6-21` a `T6-24`); ADR-113, ADR-115 y ADR-116 | `src/`, `src/pruebas/escenarios/v6-*`, `src/README.md`, `src/MANUAL.md`, `00-gestion/decisiones/` | Reproducción contra binario 1.18.25 (37 referencias en ok), suite Windows (1663 aprobadas) y Ubuntu en Docker (1641 aprobadas), capturas revisadas por el autor |
| 12/11 | Claude Code (`claude-opus-5-5`) y Antigravity (Gemini 4 Argon / Hydrogen / 3.8 Flash) | Refactor de cierre de `src/` (`T5-29` a `T5-36`), extensión de forma relativa (`T5-28`) y ajuste del arnés (`MED-20`) | `src/`, `src/pruebas/escenarios/v5-ruta-absoluta-tapada/`, arnés de medición | Suite Windows (1545/0) y Ubuntu en Docker (1537/0), `verificar`, comparación byte a byte del JSON |
| 11/11 | Claude Code (`claude-opus-5-5`), Codex (`gpt-6.1-sol`) y Antigravity (Gemini 3.8 Flash / 4 Argon) | Rediseño web según maqueta v0 (`ADR-113`), salida legible de CLI (`ADR-114`) y correcciones de cierre (`T5-17` a `T5-27`) | `564eb00`, `b8d97db`, `991d43e`, `e5fa774`, `785af26`, `f085d3d`, `382c737`, `29cfbb6`, `4aa5e02`, `27add27`, `90fb7cd` | Auditoría CDP sobre 205 vistas, capturas a 360 px en temas claro/oscuro y suites Windows/Ubuntu |
| 10/11 | Claude Code (`claude-opus-5-5`) y Codex (`gpt-6.1-sol`) | Panel único web, diseño responsive, mapa de vías, matriz `reglas` (`ADR-111`), `comparar` y `recientes` (`ADR-112`) | `6eef1f4`, `41b215c`, `4118a09`, `cc36c18`, `87c2eda`, `fafbb28`, `d814418`, `8136e4e`, `641d220`, `d9324ef` | Suite Windows (1364/0) y Ubuntu (1358/0), referencias nativas en ok y capturas CDP |
| 09/11 | Claude Code (`claude-opus-5-5`) y Codex (`gpt-6.1-sol`) | Cierre de `src/` (`T5-02` a `T5-09`): conductas PIL-B (`D-75` a `D-77`), oráculos de 24 requisitos y 70 CA, RNF-05 en Docker con `strace`, `src/MANUAL.md` y capturas linux-x64 | `d0ec131`, `99f8762`, `d29069b`, `acf8793`, `2882354`, `7f0fe72`, `e2e00f2`, `30f8408`, `8620aff`, `340d095`, `c54067a`, `ab65bd9`, `c82a749`, `173b55f`, `05feda7` | Pruebas en Windows (1275/0) y Ubuntu (1269/0), capturas binarias y prueba de humo del manual |
| 06/11 | Claude Code (`claude-opus-5-5`) y Codex (`gpt-6.1-sol`) | Borrador de apoyo, controles, mejoras y revisión cruzada del Cap. VII (`ADR-108`, `D-73`), propagación del preregistro y retiro de menciones a la estructura de agentes en el informe | `informe/cap-07/`, `I.3.4`, `A.I.8`, `III.4`, `00-gestion/anexo-III.md` | Revisión contra constancia v2, búsqueda sin residuales y `tools/estilo.py` |
| 05 y 06/11 | Claude Code (`claude-opus-5-5`) y Codex (`gpt-6.1-sol`) | Preregistro (`ADR-098`, puntos 31 a 46), programación del arnés y análisis final (`MED-19`), migración a tres anexos (`ADR-107`), medición de escala `E-01` e Instrumentos 36, 37 y 39 | `01-relevamiento/linea-base/verificacion/20261105-preregistro/`, `e01-escala-contenedor_20261105.md`, `instrumentos/`, `c9b6746` | Pruebas de arnés (204 y 103), ensayo con proveedor simulado, verificación de citas y guion de control de migración |
| 04/11 | Claude Code y Codex | Auditoría del informe contra apuntes AE3, mediciones históricas de RNF-05/RNF-07 en contenedor y corrección de `proceso.py` | `1bdfe50`, `a5fa1b1`, `da359ed` | Revisión cruzada y evidencia registrada en `01-relevamiento/evidencia/` |
| 02 y 03/11 | Claude Code, Codex (`gpt-6.1-sol`) y Antigravity (Gemini 4 Hydrogen) | Incrementos de iteración 3 y 4 (`T3-06` a `T4-04`), `ADR-104` a `ADR-106` y publicación de `v3` y versión congelada `0df6cb7` | `6f98774` a `5dfa325`, `397be91` | 1014 pruebas aprobadas y corridas de CI `41720793417`, `41743284212`, `41743288096` |
| 25 al 30/10 | Claude Code y Codex (`gpt-6.1-sol`) | Iteración 2 (`T2-01` a `T2-19`), `T3-01` a `T3-05`, `ADR-101` a `ADR-103` y publicación de `v2` (`be010cf`) | `197fc08` a `3ae11e1`, `8862069` a `a8f3e64`, `47fe0da`, `ec343ab` | 761 pruebas y CI sobre `be010cf` |
| 19 al 24/10 | Claude Code y Codex (`gpt-6.1-sol`) | Diseño y ejecución de línea de base (`MED-13` a `MED-16`), análisis `MED-17`, consolidación de `ADR-098` y mejoras del Cap. I | `b0ff2b4`, `3246b31`, `9058da1` a `36e8e3d`, `9a8f90f`, `8750b19` | 282 pruebas del arnés, controles de aislamiento y hashes SHA-256 |

## Entradas señaladas como faltantes en el dictamen del 16/10

### 14/10/2026 · ADR-086 y ADR-090: reorientación del problema (reconstrucción)

1. **Qué se decidió.** Declarar no válida como línea de base la medición de modificación por falla de validez previa en C-1f (ADR-086), informarla en forma descriptiva y reorientar el problema hacia la verificabilidad del efecto de la configuración (ADR-090), decisión tomada después de conocer los resultados.
2. **Alternativas y criterio de descarte.** Mantener el flujo seleccionado y ordenar por «Reordena»: descartada porque la atribución no muestra el problema con el ejecutor principal y el único fallo sistemático observado es la verificación del efecto (`D-66`). Reinterpretar la validez previa o repetir con otra instrucción: descartadas porque alteran reglas con los datos a la vista o eliminan el error encontrado.
3. **Evidencia.** Atribución del 13 y 14/10 con lectura exploratoria «Refuta» en el ejecutor principal; indicio de 16 de 144 ejecuciones de modificación con éxito declarado falso por reglas con ruta absoluta, verificadas con OpenCode 1.18.25.
4. **Aporte personal.** Pregunta que originó la dimensión de modificación, decisión de reorientar y aceptación de ADR-086 y ADR-090.
5. **Desacuerdo.** Con la recomendación de consultar al docente antes de reorientar; el autor decidió no hacerlo.
6. **Herramienta auxiliar.** Claude Code (Opus 5.5) en borradores de apoyo para ADR-084 a ADR-086, ejecución de tandas y adjudicación inicial; Codex (`gpt-6.1-sol`) en `MED-6` a `MED-8`. Verificación posterior: muestra manual del 13/11/2026 sobre 20 de 61 revisiones (acuerdo 18/20, `20261105-preregistro/adjudicacion/RESULTADO-concordancia.md`).

### 05/10/2026 · Unión del prototipo v1 (reconstrucción)

1. **Qué se decidió.** Integrar `v1-recorrido` en `main` (`b6657ba`) con el recorrido vertical `V1-01` a `V1-11` y las precisiones de ADR-062.
2. **Alternativas y criterio de descarte.** Ejecutable compilado (`bun build --compile`), página web estática con peticiones JSON a una ruta interna, dependencias con rangos libres, archivo `.env` (cargado automáticamente por Bun y en conflicto con `OPENCODE_*`) y número de versión único para producto, almacén y salida: descartadas por los requisitos de comprobación, superficie de prueba y aislamiento del proceso (ADR-062).
3. **Evidencia.** 375 pruebas (`src/pruebas/README.md`) y núcleo con contrato del adaptador y RD-01 (`f5d29eb`).
4. **Aporte personal.** Fichas de `V1-01` a `V1-11`, merge y commit `92eaa8e`.
5. **Desacuerdo.** Ninguno; proyecto individual.
6. **Herramienta auxiliar.** Codex (`gpt-6.1-sol`), orquestado por Claude Code, en el código de `V1-01` a `V1-11`; Claude Code en `92eaa8e`.
