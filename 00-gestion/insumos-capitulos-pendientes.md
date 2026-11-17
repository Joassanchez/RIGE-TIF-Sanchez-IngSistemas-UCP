# Insumos para los capítulos pendientes

Lo que la revisión de los capítulos escritos (desde el 15/11/2026) sacó de ellos o dejó remitido, y lo que hay que validar antes de redactar. Se completa al cerrar la revisión de cada capítulo. Capítulos pendientes de la AE4: VI, VIII, XI, XII, XIII y Conclusiones (Consigna AE4, `catedra/AE4/00_Consigna_Oficial_AE4_v02.pdf`).

## Para la próxima sesión: lo que falta para la carga (16/11/2026)

Revisión final con la lente de `metodologia-revision-final.md`: hechos VI, XI y XIII (16/11/2026; commits propuestos al autor). El autor confirmó que todo lo inventariado en el Cap. XIII existirá en la carga.

1. **Capítulo XII** (autor; insumos en la sección del Cap. XII).
2. **Instrumento 38**, ficha de búsqueda marcaria: desde `01-relevamiento/evidencia/inpi-busqueda-rige_20261116.md` y el Cap. VIII (Portafolio a).
3. **Instrumento 40**, guion de la demostración y protocolo de contingencia (Portafolio g; lo cita el cuadro de texto). Pedir al autor su guion de demo.
4. **Alinear los Instrumentos 36, 37 y 39** con `v1.0.0` y el Cap. XI reescrito el 16/11: el 36 tiene la etiqueta pendiente y `package.json` 0.1.0 en 36.1 y 36.4; la hoja de ruta nueva es Ahora (primera readaptación v2.0, rediseño desde maqueta v1.x), Próximo (readaptación trimestral, reducción del costo de consulta en pedidos que no modifican permisos), Después (otra herramienta); el 39 conserva mediciones viejas y le falta la columna «Valor asumido» como en la Tabla 52; el 37 debe coincidir con la Tabla 55 bis.
5. **Plan de implantación y acta de cierre**, con el registro de lecciones aprendidas (Portafolio c).
6. **Constancia de correcciones** de las devoluciones (Portafolio f), desde el ap. 10 del dictamen de la AE2.
7. **Prueba del manual por un tercero** (autor): al completar `constancia-prueba-manual.md`, actualizar VI.2, VI.6, XIII.3 y Conclusiones.
8. **Constancia conjunta con la referente** (autor).
9. **Planilla `CatalogoRequisitos` (.xlsx)** con `/exportar`, al final.
10. **Documentos de los Instrumentos 36 a 40** para el Portafolio (`/exportar`) y **cuatro PDF** de la carga.
11. Siguen en revisión con esta lente: VII, VIII, Conclusiones; después I a V y X, y el Resumen al final. IX hecho el 16/11 (ADR-109 modificado y aceptado).
12. **ADR-054:** su síntesis en `INDICE.md` (y el ADR) presenta una imagen común para el oráculo, la medición con agentes y RNF-07; RNF-07 se midió en otra imagen con Bun 1.3.14 (IX.3, D-47 ya corregido). Corregir con una nota del autor.

## Antes de redactar cualquiera (validar)

- **Constancia conjunta con la referente, antes de la defensa (19 o 20/11/2026):** problema reformulado y criterios del 22/10; cambios R-01 a R-22 del registro (`01-relevamiento/validacion/registro-cambios-referente.md`), incluidos la vía administrada (R-20), la comparación, el filtro y el historial (R-21) y el código 3 de RF-03 (R-22); anterioridad de Charles; pedido de lectura de la configuración real del equipo; autorización para publicar nombre y rol; conformidad con `v1.0.0` y el resultado de la medición final (lo exige el OE-4). Sin esa conformidad, el OE-4 queda no alcanzado.
- **Datos que no se tienen** y no deben reaparecer como marcadores: canal y fecha de creación de Charles; canal del pedido del 09/10.
- **El informe no menciona al «ingeniero» ni la estructura de agentes;** la IA se declara en la bitácora y en el README (herramienta, función, archivo o commit, fecha y verificación).

## Cap. VI · Metodologías de gestión (marco efectivamente aplicado)

El Cap. V quedó como plan fechado; la ejecución se cuenta aquí:
- Fechas efectivas frente al plan: v1 publicado el 15/10 (el plan preveía el recorrido vertical en la iteración 1, cerrada el 01/10), v2 y v3 con sus desvíos y **motivos** (hoy sin dato), versión congelada `0df6cb7` del 03/11 retirada el 13/11 y `v1.0.0` (`606fb04`, 13/11/2026) como versión final.
- **Dedicación real por iteración** (no hay registro: decidir si se reconstruye o se declara como límite) y cómo se absorbieron las 12 h de precisiones posteriores a la línea de base (202 h frente a 190 h; X.1 y X.3 las dejan sin imputar).
- **Prueba de clonado** por un tercero: quién, en qué equipo y con qué resultado (condición de aceptación de V.2).
- **Registro de riesgos**, al que remiten I.1.4 e I.3.5: obsolescencia por la cadencia de versiones de OpenCode (II.3.4), divergencia entre RIGE y OpenCode, corrección nativa que reduzca el diferencial (I.1.5).
- **Estrategia de pruebas:** el conjunto de aceptación versionado sin retiros (ADR-080), las referencias regeneradas con OpenCode 1.18.25 (ADR-029) y el canal de CI.
- **Debilidades del plan que la crítica del 16/11 señaló y que el Cap. V conserva sin reformular** (el plan es el entregado en la AE2): la iteración 1 asigna 35 h sobre 28 h de capacidad (+7 h) y la 2, 60 sobre 59 (+1 h), compensadas con holguras posteriores a sus hitos; el traslado de 7 h supera el umbral de 6 h que activa la contingencia, sin activación registrada; la contingencia calcula el tercio sobre 136 h y deja 18 h sin cubrir respecto de las 190 h (A.III.3). Contar cómo se resolvió en la ejecución.
- Las capacidades incorporadas más allá del compromiso (comparación, filtro, historial, matriz por sujeto; Should RF-10, RF-11, RF-12, RNF-08) y la decisión que las autorizó.

## Pendientes del Cap. VI (borrador del 16/11/2026)

**Aplicado el 16/11/2026 (fichas cap6-3 y cap6-4):** `v1.0.0+docs.1` en VI.2, VI.4 y VI.5 (sin la salvedad de `apply_patch`, recuentos y CI de la etiqueta); RNF-06 acreditado en Ubuntu y pendiente en Windows en VI.5, VI.6, VII, XI.4, XIII.3, Conclusiones, A.III.4, A.III.6 y A.III.9; I.3 lectura preregistrada; A.I.11 fechas y ensayo del manual. **Sigue pendiente:** prueba por un tercero (VI.2, VI.6, Conclusiones) y RNF-06 en Windows 11 con cuenta común y CA-1.

- **VI.2:** agregar la oración de la prueba por un tercero cuando el autor traiga `00-gestion/constancia-prueba-manual.md` completa (sobre `v1.0.0+docs.1`). Si no se hace, declararla no cumplida.
- **VI.2 y VI.4:** la revisión de entrega `v1.0.0+docs.1` (T7-01, `d7c9add`, mismo código que `v1.0.0`) corrige el README y el MANUAL (marcadores, «etiqueta prevista», recuento, §2 sobre RNF-06), regenera la referencia de `apply_patch` y elimina el Instrumento 35 del 03/11. Reducir el párrafo de excepciones del README de VI.2 a «corregidas en `v1.0.0+docs.1`», sumar la etiqueta a VI.4 y quitar la salvedad de `apply_patch` de VI.5 (RF-02 y RNF-02 ahora se comparan con el binario en esas consultas). Agregar a A.III.9 la corrida del CI sobre la etiqueta (número que trae el autor).
- **VI.5:** el ensayo del 16/11 acredita la mitad Linux de RNF-06, CA-3 (`01-relevamiento/evidencia/ensayo-manual-v1.0.0_20261116.md`); Windows con cuenta común sigue pendiente (autor).
- **VI.4:** si el autor rehízo el commit de T7-01 con su correo, la firma con correo de ejemplo queda solo en `v1.0.0` y en los commits del 10 al 13/11.

## Cap. VIII · Propiedad intelectual

- Licencia MIT de RIGE y código incorporado de OpenCode con atribución (RNF-10; Anexo II, A.II.5).
- Marca «RIGE»: la constancia de búsqueda en el INPI figura como pendiente en el Anexo III (catálogo de integración marcaria).

## Pendientes de las Conclusiones y el Resumen (borrador del 16/11/2026)

- Revisión final de coherencia: I.3:74 dice que los cinco problemas de E2 se sostienen en la lectura preregistrada; A.I.8 registra seis (suma N-21) más C-6 en E1 y S-3 en E4. VI.5 deja ambigua la plataforma de la cobertura (el LEEME la registra solo en Windows). A.I.11 fecha las tandas «el 14 y el 15/11»: se ejecutan el 14/11 (LEEME §8). VII.3:7 habla del manual «que integra `v1.0.0`»: es el de `v1.0.0+docs.1`.
- Si la referente da su conformidad o se hace la prueba del manual por un tercero: actualizar la Tabla 61, «Alcance y límites» y el Resumen (el OE-4 sigue no alcanzado por la salvaguarda de E1).
- `tools/armar.py` ya incluye `informe/conclusiones.md` después del Cap. XIII.

## Pendientes del Cap. XIII (borrador del 16/11/2026): control antes de la carga

El capítulo describe la entrega en su estado de carga. Antes de cargar, comprobar que exista cada elemento que inventaría:
- **Hecho el 16/11/2026:** vías de RF-04 precisadas en README y MANUAL (T7-02, `4b014df`); constancia de prueba del manual apuntada a `v1.0.0+docs.1`.
- **Hecho el 16/11/2026:** etiqueta anotada `v1.0.0+docs.1` sobre `4b014df`, publicada; CI exitoso sobre la etiqueta (43955620014), la rama y `main`; registrado en A.III.9 y XIII.1. El commit de T7-01 ya tenía el correo del autor.
- Existencia de: `informe/cap-12/`, Conclusiones, la planilla `CatalogoRequisitos` en `03-requisitos/`, Instrumentos 38 y 40, plan de implantación y acta de cierre (Portafolio c), los cuatro PDF de carga.
- **Coherencia con `+docs.1` fuera del XIII** (con los datos del Cap. VI que trae el autor): VI.2 y VI.5 describen el README, el MANUAL y la referencia de `apply_patch` de `v1.0.0` sin decir que `+docs.1` los corrige; VI.5, A.III.9, A.III.4 y XI.4 no recogen el ensayo en Ubuntu del 16/11 (RNF-06, mitad Linux de CA-3); recuentos de pruebas de `+docs.1` (Windows 1665; Ubuntu 1656 o 1658 según la fuente: unificar). `informe/00-resumen.md:13`, VI.1, A.I.11 y A.III.4 llaman a `v1.0.0` «entrega» o «versión final»: alinear en la revisión final.

## Pendientes del Cap. VIII (borrador del 16/11/2026)

- **Hecho el 16/11/2026:** capturas del INPI (todas las clases, clase 9, clase 42, ficha de RIGEL) y de NIC Argentina, figuras 9 a 13 en A.III.10; antecedentes vencidos RIGE LIGHTING (clase 9) y RIGE 2000 (clase 42) en VIII.3 y VIII.4.
- **Instrumento 38:** redactarlo en la tanda de alineación de los Instrumentos 36, 37 y 39, desde la evidencia `inpi-busqueda-rige_20261116.md` y el Cap. VIII.
- **ADR-057** dice que la licencia MIT propia está en el repositorio desde `v1`; IX.4 y VIII.1 declaran su ausencia en `v1.0.0` (decisión del autor del 16/11). Modificar el ADR con `/aceptar` o una nota del autor.
- A.I.11 no registra la constancia de búsqueda marcaria; agregarla en la revisión final.

## Cap. XI · Oportunidades del proyecto

- Escalabilidad técnica: núcleo independiente con adaptadores (RNF-03); otras herramientas diferidas (III.3, III.4).
- Escalabilidad de negocio: sostenimiento sin financiamiento (IV.1, IV.2.2), punto de equilibrio (X.3), amenaza de corrección nativa o regla léxica (I.1.5, FODA de II.5.4, IV.3).
- **Experimento de adopción E-03, retirado del Cap. VII el 16/11** (consta en el Instrumento 39): ventana de 14 días, reclutamiento y elegibilidad, umbrales y repetición, plazo de nueve meses, tratamiento de causas y salida conservadora, condiciones de integración con el agente externo, protocolo de cobertura recurrente. VII.4 conserva solo la métrica del canal y remite aquí.
- **Escalabilidad del patrocinio, retirada de VII.5:** costo marginal de infraestructura nulo frente al mantenimiento periódico, la readaptación como primera restricción y la dependencia circular entre adopción y financiamiento.
- **Evolución técnica, retirada de IX.2 el 16/11:** pivotes de los experimentos E-01 y E-02, optimización mediante índice por agente y sujeto, y escenarios futuros (formato 3 del documento para relaciones, consultas históricas por elemento, varias herramientas).
- El Instrumento 39 conserva mediciones históricas y pendientes técnicos que difieren de la evidencia de `v1.0.0` (A.I.11): alinearlo antes de volcarlo al Cap. XI.

## Pendientes del Cap. XI (borrador del 16/11/2026)

- **Instrumentos 36, 37 y 39:** alinearlos con el Cap. XI y con `v1.0.0` (decisión del autor: tanda aparte). El capítulo corrige respecto de ellos: mediciones del 15/11; medida para `hallazgos` (perfilado por etapa y optimización de resolución y lectura, o cota declarada; el índice por agente y sujeto no alcanza porque la serie concentra las reglas en un agente y un sujeto); comparación de resoluciones fuera de la hoja de ruta (ya implementada); ciencia de datos descartada; contraste económico de H2 (unas 42 h por año); guía de invocación acotada a permisos en «Próximo»; integración con el agente postergada por la condición de la medición final.
- **XI.4 y RNF-06:** hoy dice «por acreditar con cuenta común (VI.5)». Cuando VI.5 incorpore el ensayo Linux del 16/11, revisar que XI.4 siga coherente.
- **Conclusiones:** remiten a XI.4 para la hipótesis de consultar RIGE solo cuando el cambio toca permisos (no repetirla como trabajo futuro).
- **Cap. XII:** las oportunidades del campo profesional del Ingeniero en Sistemas (contenido 7 de la consigna) van allí, no en el XI.
- III.3 y III.5 remiten a III.4 por la comparación pendiente de validación, pero III.4 solo lo explicita para la matriz general (detectado por el redactor; corregir en la revisión final).
- **Datos de la referente:** el 17/11/2026 el autor confirma que la referente autoriza publicar nombre y rol y que obtiene la constancia firmada antes de la carga; el informe pasa a «autorización otorgada» (II.5, II.6.2, VIII.1, Anexo I). Si la firma no llega, anonimizar en todo el informe.

## Cap. XII · Lecciones aprendidas (individual, en primera persona, firmado por el autor)

Lo escribe el autor. Hechos que pueden servir: la reorientación desde la atribución hacia la verificación del efecto (D-66); las decisiones posteriores al dato y su declaración; el límite de costo de E1 que el autor endureció de +25 % a +10 % y que define el veredicto; que la instrucción de probar iguala la meta y el aporte de RIGE queda en diagnóstico y costo.

## Cap. XIII · Entregables

- Inventario con `v1.0.0` (`606fb04`, versión medida) y `v1.0.0+docs.1` (versión entregada: misma versión de producto 1.0.0; SemVer 2.0.0, §10), manual de despliegue y ubicación de cada artefacto.
- Mediciones de cierre del 15/11/2026 sobre `v1.0.0` (RNF-05, RNF-07, E-01; Anexo I, A.I.11) y RNF-06 sin acreditar en Windows con instalación sin privilegios.
- Visibilidad del repositorio y acceso de la cátedra (marcador en X.4).
- `src/README.md` y `src/MANUAL.md` conservan «etiqueta prevista» y «versión congelada», y el README omite el código 3 de `hallazgos --estricto` en la lista de códigos de salida (ficha del escritor).
- El contenedor con Bun 1.3.14 usado para medir RNF-07 no tiene receta versionada (el `Dockerfile` reproduce solo el entorno del oráculo y de la línea de base); IX.3 lo declara como límite.
- **Criterio de versionado semántico** (Instrumento 36.4): VI.4 remite aquí.
- `src/README.md` §8 y `src/MANUAL.md` §11 de `v1.0.0` conservan marcadores `[AUTOR: …]` y el README §2 afirma la operación sin privilegios en Windows 11, que RNF-06 no acredita (VI.2 lo declara). El Instrumento 35 del 03/11 en `src/` atribuye la prueba de clonado a un rol genérico, no a un tercero: aclararlo en el inventario.
- La etiqueta `v1.0.0` y su commit llevan el correo de ejemplo `tu-mail@ejemplo.com` de la configuración local (VI.4 lo declara).
- Licencia: `v1.0.0` no tiene `src/LICENSE` ni `src/NOTICE`; la atribución de OpenCode está en `vendor/` (decisión del autor del 16/11: la licencia MIT propia se agrega al publicar tras la aprobación del TIF). Declararlo así en el inventario.

## Conclusiones

- **Estado de cada objetivo** (I.2 e I.3.4 remiten aquí): OE-1 a OE-3 según la verificación sobre `v1.0.0`; **OE-4 no alcanzado** con el criterio de ADR-098, punto 27: la meta se cumple (5 de 5, cuatro atribuibles, sin regresión) pero la salvaguarda de E1 se excede (1,153 frente a 1,10), y la conformidad de la referente está pendiente.
- **Aporte frente a la alternativa de probar:** el brazo con instrucción de probar también alcanza la meta; el aporte de RIGE se acredita en diagnóstico y costo (cocientes 0,726 en E2 y 0,655 en E1). Sin réplica con Charles (cuota).
- **ODS 8.2:** la productividad no muestra un aumento medible (costo por pedido resuelto 0,98 en E2 y 1,08 en E1); la contribución queda como esperada.
- Trabajo futuro, como hipótesis: consultar RIGE solo cuando el cambio toca permisos, para bajar el sobrecosto en pedidos comunes.

## Instrumentos de la AE4 (revisión del Cap. X, 16/11)

- Instrumento 36 (hoja de ruta) conserva la etiqueta final como pendiente, menciones a «congelada» y marcadores de etiqueta, fecha, resultado de la medición final y umbrales: alinearlo con `v1.0.0` y con los resultados de A.I.8 antes de entregarlo.
- Instrumento 24 conserva el marcador del registro de dedicación por iteración: resolverlo junto con la dedicación real del Cap. VI.
- Las horas de ejecución desatendida de la línea de base y de la medición final quedan fuera de las 190 h (A.III.3): contarlas en el Cap. VI si hay registro.
- `informe/bibliografia.md` registra Claude Code 2.1.286 sin sus términos de uso; X.4 declara esa ausencia. Completar si se consulta la fuente.

## Al terminar todos los capítulos

- Renumeración correlativa de tablas y figuras de todo el informe, incluido el glosario del Libro de trabajo.
- Regenerar el `.xlsx` del Libro de trabajo.
- Crítica final del informe completo con Claude Opus 5.5 vía `agy`.
- Borrar las figuras reemplazadas (`figura-contexto-rige.png`, `figura-mapeo-competencia.png`, `figura-cronograma-gantt.png`) si no se borraron en los commits.

## Revisión final (16/11/2026, en curso)

- Remisiones de todo el informe: verificadas con un guion, ninguna rota.
- Lanzados: ficha `.trabajo/fichas-redaccion/20261116-final-1.md` (Codex: marcadores, bibliografía, cifras, remisiones a A.I.11, estilo) y numeración «página X de Y» de los anexos en `tools/armar.py` (Antigravity). Revisar sus resultados con `git diff` antes de commitear.
- Pendiente: crítica global del informe completo con Claude Opus vía `agy` (no corrió por cuota); renumeración de tablas y figuras; regenerar el `.xlsx`; ADR-057 (licencia MIT «desde v1») a corregir por el autor.
- Lo hace el autor en Word: índices de capítulos, anexos, tablas y figuras; logo de la UCP en la carátula; exportar a PDF con los nombres `AE4_Sanchez_*.pdf`. Cap. XII.
- Siguiente tarea de Antigravity, después de la de los anexos: que `tools/informe.lua` asigne estilos distintos a las leyendas de tablas («Leyenda tabla») y de figuras («Leyenda figura»), para que el autor arme en Word un índice de tablas y otro de figuras con «Insertar tabla de ilustraciones» por estilo.
- Corrección de contenido aplicada por Codex el 16/11 (16 archivos de `informe/`; revisar con `git diff`). Quedan fuera de `informe/` y los corrige el ingeniero o el autor: en `00-gestion/anexo-III.md`, D-58 («siete tipos de entrada» → ocho vías), D-25 (14 Must → aclarar el paso a 18), la tabla de fronteras de ingeniería (ocho frente a diez de III.4 y A.II.1) y leyenda o fuente de las tablas de adaptaciones de Charles y de entregas; en el Libro, `catalogo/RF-04.md` figura Validado pese a R-20 pendiente; en el registro de cambios ante la referente falta un punto para `core.worktree`.
- Hecho el 16/11: anexos con sección propia y pie «página X de Y» (`armar.py`), estilos «Leyenda tabla» y «Leyenda figura» (`informe.lua`, `reference.docx`); D-58 y D-25 aclarados; RF-04 del Libro en Pendiente (R-20). Falta: la tabla de fronteras de ingeniería de A.III.3 (ocho filas frente a diez en III.4 y A.II.1), leyenda y fuente de las tablas de adaptaciones de Charles y de entregas en `00-gestion/anexo-III.md`, y un punto para `core.worktree` en el registro de cambios ante la referente. En Word, el autor actualiza los campos (F9) para ver «página X de Y» y arma los índices: Tabla de contenido (capítulos y anexos) y dos «Insertar tabla de ilustraciones» por estilo («Leyenda tabla» y «Leyenda figura»); agrega el logo de la UCP.
