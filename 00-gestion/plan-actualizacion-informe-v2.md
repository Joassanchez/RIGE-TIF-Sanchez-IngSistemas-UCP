# Plan maestro de actualización del informe (`v1.0.0` → `v2.0.0`)

- **Rama de trabajo:** `docs/actualizacion-informe` (sobre `main` en `c94cb84`)
- **Decisión marco:** [ADR-118](decisiones/ADR-118-consolidacion-arquitectura-v2.md) (aceptado el 11/12/2026)
- **Regla narrativa central (dos cortes):**
  1. **Corte 1 (`v1.0.0`, 13–17/11/2026):** base empírica congelada (mediciones OE-4 del 14/11, `RNF-07` y `RNF-05` del 15/11, búsqueda marcaria del 16/11, validación de tercera parte en Windows 11 y correo de la referente del 17/11). No se alteran cifras ni fechas históricas.
  2. **Corte 2 (`v2.0.0`, diciembre de 2026):** consolidación arquitectónica (`@rige/contratos`, `@rige/rige` en 6 capas internas, `@rige/ui` SPA React `19.3.1` offline), API `/api/v1/*` + OpenAPI 3.1 + SSE + detección heurística de credenciales + `POST /api/v1/resoluciones`, caché LRU en memoria y pirámide de 5 niveles + `test:e2e`, manteniendo paridad CLI `--json` (`esquema: 2`) byte a byte contra `f085d3d`.

---

## 1. Ya completado y verificado

- **Código `src/` unificado en `2.0.0`:** manifiestos (`package.json` raíz, `contratos`, `rige`, `ui`), `bun.lock`, `aplicacion/respuestas.ts`, `version.test.ts` y `cli-json-byte-a-byte.test.ts` normalizando solo `"versionRige"`. Suites verificadas (`verificar`, `test:unidad`, `test:arquitectura`, `test:integracion`).
- **ADRs actualizados:** `ADR-118` aceptado; `ADR-110` y `ADR-113` reemplazados; `ADR-058`, `ADR-062`, `ADR-109`, `ADR-115` y `ADR-117` marcados como parcialmente reemplazados en `INDICE.md`.
- **Fuentes registradas en `01-relevamiento/fuentes.md`:** dadas de alta `meta-react` (`19.3.1` MIT), `microsoft-playwright` (`1.65.2` Apache-2.0), `openapi-31` (`3.1.0`) y `w3c-wcag21` (WCAG 2.1); actualizado `Citada en` de `iso250102023` y `nodejs-licencia`.
- **Capítulo IX (`IX.1`–`IX.4`) completo y verificado (`tools/estilo.py` con 0 violaciones):**
  - `tools/sensibilidad_matriz.py` actualizado con criterios `C1`–`C6` (Entorno y Estilo) y `W1`–`W4` (Interfaz web local, Opción B).
  - `tools/figura_arquitectura.py` actualizado y generada `informe/figuras/cap-09/figura-arquitectura-v4.png` (reutilizando `figura-modelo-datos-v2.png`).
  - Precisiones de seguridad HTTP incorporadas en `IX.3` (`Host`, `Origin`/`Sec-Fetch-Site` opcionales si faltan, `64 KiB`, CSP completa, eventos SSE sin tope de conexiones, frontera monousuario `I.6.4` y alcance real de `RNF-05`).
- **`RNF-09 CA-2` alineado:** actualizado en `03-requisitos/libro/catalogo/RNF-09.md`, `informe/anexos/anexo-III-catalogo-integracion-marcaria.md` (`Tabla A.III.35`) y título del test en `src/pruebas/aceptacion/RNF-09.test.ts` (5 pass, 0 fail).

- **Capítulo VII (`VII.1` a `VII.5`) cerrado el 11/12/2026** con el método de la sección 2. Quedan dos marcas que dependen de otras tareas: `[DATO PENDIENTE: valor visible en la web]` en VII.2 (S-06 de `src/`) y la paridad, que VII.2 remite a VI.5.
- **Capítulo XI (`XI.1` a `XI.5`) cerrado el 12/12/2026** con el método de la sección 2 (modo autónomo). Decisiones D-79 y D-80. Queda `[DATO PENDIENTE: valor visible en la web]` en la Tabla XI-1, y las remisiones a VI.5 por la paridad, los seis flujos y el contraste esperan al Cap. VI.
- **Resumen, Conclusiones y renumeración de tablas cerrados el 12/12/2026** (crítico y consistencia aplicados).
- **Cap. XIII, anexos, bibliografía e Instrumentos 36 y 39 cerrados el 12/12/2026** (modo autónomo; crítico y consistencia aplicados).
- **Cap. VI cerrado el 12/12/2026** (método completo, modo autónomo; crítico y consistencia aplicados; XI.1.2, E-01 y A.I.10 alineados).
- **Cap. IX cerrado el 12/12/2026** (pendientes del cierre de `src/`, crítico y consistencia aplicados; D-82 y D-83).
- **Capítulos X, IX (auditoría), IV, VIII, I, III, V, II y XII actualizados el 12/12/2026** con el método de la sección 2 (modo autónomo). Decisión D-81 (web con API y React; reemplaza a D-43 en «sin framework») y ADR-119 propuesto (recalibración de la matriz web, sin aplicar). Marcas: `[DATO PENDIENTE: horas y desembolso de la consolidación de 2.0.0]` (X.3 y V.4; el método de sesiones por commits no la mide), `[DATO PENDIENTE: plan y costo de Antigravity]` (X.4) y `[DATO PENDIENTE: valor visible en la web]` (IX.1).
- **Paridad precisada en todo el informe:** el comparador iguala `versionRige` antes de comparar; IV.1, V.2, VII.2, XI.2, XI.4 y A.I.10 dicen «idéntica salvo el número de versión declarado».

---

## 2. Método por capítulo (fijado al cerrar el Cap. VII)

**Modos de trabajo.** El autor elige el modo al empezar cada capítulo o tanda. Si no lo dice, se usa el intermediado.

- **Intermediado:**
  - el ingeniero presenta la propuesta (paso 3) y las decisiones intermedias, y espera la respuesta antes de redactar;
  - después de cada cambio, informa y espera.
- **Autónomo (libertad absoluta):**
  - el ingeniero aplica los seis pasos uno tras otro, sin cortes ni preguntas;
  - decide él las alternativas, con el criterio de la sección y su recomendación;
  - corrige lo que encuentran los críticos y pasa al capítulo siguiente si el autor lo pidió.
  - Al final informa en un solo mensaje:
    - las decisiones tomadas, cada una con su alternativa descartada;
    - los cambios de ADR y de D-nn;
    - las palabras antes y después;
    - las marcas que quedan.
  - Lo que solo decide el autor sigue reservado a él: estados de ADR, datos que no están en el repositorio, commits. Queda como pendiente en la sección 4 sin frenar el resto.

Cada capítulo pasa por seis pasos. En el modo intermediado, los pasos 3 y 6 esperan al autor.

1. **Inventario** (Claude, solo lectura):
   - qué pide la consigna, la guía o la plantilla para el capítulo, en texto literal;
   - el texto actual y sus palabras por apartado;
   - remisiones entrantes y salientes (`grep` de «X.n» en `informe/` y en `00-gestion/anexo-III.md`);
   - pendientes de la sección 4 asignados al capítulo.
2. **Mapa de responsabilidades:**
   - una tabla por apartado con tres columnas: qué responde, qué no incluye y qué remite;
   - una tabla de contenido repetido con su ubicación y el lugar donde queda;
   - cada afirmación en presente, contrastada con `src/` en `2.0.0` o con la evidencia;
   - lo que el código no cumple, a `.trabajo/sugerencias-src.md`.
3. **Propuesta general del capítulo:**
   - **Rumbo y enfoque:** si el capítulo responde a lo que pide la consigna o hay que cambiarle el rumbo, y con qué enfoque queda más sólido ante el tribunal.
   - **Alternativas y decisiones:** mejores alternativas a las adoptadas. Los ADR y las D-nn pueden cambiarse, y se propone el reemplazo con su fundamento.
   - **Redacción y legibilidad:** frases más cortas y claras, tablas que reemplacen prosa cuando ordenan mejor, y menciones innecesarias eliminadas.
   - **Extensión:** meta de palabras por apartado, en general por debajo de la actual. Lo que no hace falta se quita o pasa a un anexo.
   - **Forma:** diagnóstico breve, estructura por apartado, borrador de las tablas y decisiones intermedias, cada una con su alternativa y una recomendación.
   - En el modo intermediado se espera la respuesta.
4. **Redacción:**
   - el redactor (subagente de Claude) trabaja con una ficha en `.trabajo/fichas-redaccion/`;
   - un ajuste puntual lo hace Claude si el autor lo pide.
5. **Control:**
   - `wc -w` y `python tools/estilo.py --detalle`;
   - un crítico por apartado y un verificador de consistencia (subagentes de Claude);
   - Claude contrasta las cifras con la evidencia;
   - Gemini, solo para capítulos largos o con riesgo de error de hecho, porque su cuota es baja.
6. **Cierre:**
   - las menciones de otros capítulos que haya que ajustar pasan a la sección 4, con su capítulo de destino;
   - las decisiones nuevas o modificadas, a A.III.1 (D-nn);
   - informe al autor: palabras antes y después, y marcas que quedan.

**Criterios de contenido** (aprendidos en el Cap. VII):

- **Lo justo y necesario:** cada apartado cumple su función y un dato aparece una sola vez; los demás remiten.
- **Lugar de cada contenido:** las decisiones técnicas van a IX y al Anexo III, la validación a VI y los costos a X. Un capítulo no técnico no las desarrolla.
- **Evidencia útil:** no se presenta evidencia que el mismo texto desacredita (como el uso propio presentado como uso de un interesado).
- **Lenguaje:** sin jerga interna («sin orden», «oportunidad»); los términos coinciden con el glosario («skill», no «habilidad»).
- **Concreción:** lo concreto con evidencia reemplaza a lo «sin definir».
- **Peso de lo pendiente:** si el procedimiento no cambió, una prueba de `v1.0.0` sigue valiendo y no se marca como pendiente.
- **Aportes de la referente:** se reconocen completos (problema, requisitos, validación y conformidad), no solo el último pedido.
- **Limitaciones:** las de un cálculo o de una medición se declaran donde está ese cálculo o esa medición.

---

## 3. Orden de trabajo

Primero, los capítulos que no dependen de cerrar `src/`; después, los que llevan cifras nuevas.

| # | Capítulo | Depende de | Motivo del orden |
|---|---|---|---|
| 1 | XI (XI.1 a XI.5) | — | Tiene la mayor cantidad de pendientes concretos del Cap. VII |
| 2 | X (X.3 a X.5) | — | Costos y tecnología de `2.0.0` |
| 3 | IX (IX.1 a IX.4), auditoría con el método | S-06 decidida | Se actualizó antes del método; tiene la contradicción en W2 |
| 4 | IV y VIII | — | Socios clave, canales y activos de `2.0.0` |
| 5 | I y III | — | La descripción del producto (I.6) es la base que VII.2 remite |
| 6 | V y II | — | Iteraciones y consolidación de `2.0.0`; II casi sin cambios |
| — | **Cierre de `src/`** | S-01 a S-06 | Aplicar los cambios, medir RNF-07 y RNF-05 y repetir la paridad sobre la etiqueta final |
| 7 | VI (VI.1 a VI.6) | Cierre de `src/` | Resultados de `2.0.0` y paridad |
| 8 | XIII y anexos (A.I.10, A.III.3, A.III.9, A.III.44, A.III.45), bibliografía | Etiqueta final | Inventario y corridas de CI |
| 9 | XII | — | Individual; solo menciones técnicas |
| 10 | Resumen y Conclusiones | Todo lo anterior | Último |
| 11 | Renumeración de tablas y exportación | Todo lo anterior | Cierre |

---

## 4. Pendientes por capítulo de destino

Cada capítulo toma sus pendientes en el paso 1 del método. Al cerrarlo, se tachan aquí.

### Cap. I y III (cerrado el 12/12/2026)
- ~~I.2, I.5 e I.6: menciones de la web sin JavaScript y de la versión. I.6 tiene que sostener lo que VII.2 remite: no edita, no ejecuta acciones y cubre solo OpenCode 1.18.25.~~
- ~~III.1 y III.3 a III.5: coherencia con RNF-09 y con la frontera de la interfaz. III.4 dice que en `v1.0.0` el pedido sobre credenciales queda diferido; agregar que `2.0.0` lo incorpora.~~
- ~~Desde XI: III.1 (l. 17), III.4 (l. 13) y III.5 (l. 5) dicen que el pedido de credenciales «pasa a `v1.x` (XI.4)»: pasa a «se incorpora en `2.0.0` (XI.4, Tabla XI-1)».~~
- ~~Desde XI: I.3 (l. 17) remite la prevalencia a «XI.2; XI.4»: queda solo XI.4 (D-80). Unificar «la caché» → «el caché» (I.3 y A.I).~~

### Cap. II (cerrado el 12/12/2026)
- ~~Sin pendientes del Cap. VII.~~
- ~~Desde XI: II.6 (l. 38) dice «el estudio de campo y el experimento propuestos en XI.2 y XI.4»: la prevalencia es medición descriptiva en XI.4 (D-80); E-06 sigue en XI.2.~~

### Cap. IV (cerrado el 12/12/2026)
- ~~IV.1: «RIGE `v1.0.0` entrega…» pasa a `2.0.0`, con el corte medido aparte.~~
- ~~IV.1, Tabla 22, socios clave: «comunidades de difusión» se contradice con D-73. Pasa a canal dirigido a las incidencias de OpenCode (A.I.6), como en VII.4.~~

### Cap. V (cerrado el 12/12/2026)
- ~~Registro de iteraciones o nota de la consolidación de `2.0.0`.~~
- ~~Desde X: V.4 (l. 84) remite las corridas desatendidas a «X.3»; constan en X.2 y A.III.3.~~
- Desde X (abierto): las horas de `2.0.0` las aporta el autor, porque el método de sesiones por commits no las mide (dos commits de código); V.4 y X.3 reemplazan la marca (X.3 lleva `[DATO PENDIENTE: horas y desembolso de la consolidación de 2.0.0]`).

### Cap. VI (cerrado el 12/12/2026)
- ~~Paridad «idéntica salvo el número de versión declarado», 716/716 y 1867/1867, ayuda, OE-4 extendido a la línea de comandos (acotado a lo que el agente lee en JSON).~~
- ~~Pirámide de cinco niveles (Tabla VI-1), verificación de `2.0.0` (Tabla VI-2) y requisitos repetidos (Tabla VI-3: RNF-07, RNF-05, RNF-09, RNF-06 sin repetir, E-01, aviso, accesibilidad, inyección).~~
- ~~VI.1 con la fila de la consolidación; VI.2, VI.3, VI.4 y VI.6 con el corte de `2.0.0`.~~
- Marcas del autor: `[DATO PENDIENTE: fecha y commit de la etiqueta v2.0.0]` y `[DATO PENDIENTE: corrida de la CI sobre la etiqueta v2.0.0]` (VI.4); `[DATO PENDIENTE: entradas de la bitácora de la consolidación de 2.0.0]` (VI.2, se resuelve en `/cerrar`).
- Desde VI (al autor): RNF-09 CA-2 cambió en `2.0.0` (R-24 del registro de cambios, Pendiente). Por la regla del registro, su estado pasa a «Pendiente» si el cambio modifica el compromiso; decidir si es así antes de tocar el conteo de validados.
- ~~Desde VI: `bun run cobertura` sobre `2.0.0` (0 errores, 70 criterios), en VI.5 y en la evidencia.~~
- Desde VI (a XIII.1): VI.4 y XI.4 remiten a XIII.1 la etiqueta `v2.0.0` y el criterio de numeración (ya listado en Cap. XIII).

### Cap. VIII (cerrado el 12/12/2026)
- ~~VIII.1: menciones de `vendor/` y licencias MIT de `@rige/ui`.~~
- ~~VIII.1 (l. 15): «los valores literales permanecen visibles en `v1.0.0` (XI.5.1)»: precisar los dos cortes (en `2.0.0` la web agrega el aviso).~~

### Cap. IX (cerrado el 12/12/2026; matriz web sujeta a ADR-119 propuesto)
- ~~Figura 7 regenerada sin «enmascarado» (`figura-arquitectura-v5.png`).~~
- ~~IX.1: W2 y Tabla 42 con valor visible y aviso (D-76, D-82); D-78 y D-81 citados; IX.1.3 describe la detección por patrones fijos y nombre de clave (XI.3 puede remitir).~~
- ~~IX.4: avisos MIT de React, react-dom y scheduler dentro de la interfaz compilada.~~
- ~~IX.3: compilación en la instalación e `interfaz-sin-compilar`; almacén 0700/0600; receta versionada del contenedor y su límite; e2e en la CI de Ubuntu; 64 KiB, método antes de `Origin`, `no-store`/`no-cache`/300 s, 8 conexiones SSE, API sin autenticación (D-83).~~
- Desde IX (a Anexos): Tablas A.III.44 (web de `v1.0.0`; faltan filas de observación pasiva y detección de credenciales), A.III.45 (`playwright-core`, Chrome), A.III.46 (React) y A.III.3 (matriz W1 a W4) siguen desactualizadas.

### Cap. X (cerrado el 12/12/2026)
- ~~X.3:~~
  - el punto de equilibrio cubre solo las 88 h anuales de readaptación;
  - declarar que quedan sin estimar la atención de incidencias, la revisión de contribuciones y el mantenimiento de la web y la API de `2.0.0`;
  - declarar que el patrocinio por hito carece de presupuesto propio.
- ~~X.4:~~
  - retirar «sin marco de trabajo»;
  - incorporar `react` y `react-dom` 19.3.1 y `playwright-core` 1.65.2;
  - actualizar las rutas.
- ~~Desde XI: X.3 y X.5 tienen que declarar que las 22 h y los USD 44,25 cubren núcleo, línea de comandos y adaptador, sin la web ni la API (XI.1, S-07; XI.2, E-04).~~

### Cap. XI (cerrado el 12/12/2026)
- ~~XI.1 (S-09a): cita el uso propio del 11/11; revisar que no lo presente como uso de un interesado.~~
- ~~XI.2: E-03 remite a VII.4 por el evento de valor; ya está definido allí.~~
- ~~XI.4, cambios en la tabla:~~
  - las filas «Ahora, v1.x» del aviso de credenciales y del rediseño de la web pasan a incorporadas en `2.0.0`, y la del rediseño conserva el uso propio como evidencia;
  - la fila «Ahora, v2.0» (actualizar OpenCode) se renombra, porque `2.0.0` ya existe sin esa readaptación (VII.1 la cita como «primera evolución»).
- ~~XI.4, cambios en la prosa:~~
  - el párrafo posterior a la Tabla 55 remite a VII.5 por la reducción del éxito declarado falso; pasa a VI.5;
  - «habilidad» pasa a «skill»;
  - «consultas sin orden sobre oportunidades definidas» pasa a «consultas sin pedido sobre cambios de configuración encargados al agente», como en VII.4.
- ~~XI.4: marcar como incorporados en `2.0.0` la interfaz React, el caché LRU de lecturas inmutables y las pruebas de extremo a extremo.~~
- ~~XI.1.3, XI.5: diferidos (RF-13 a RF-15, macOS, H1 y H2, segundo adaptador con la clave de retención).~~

### Cap. XIII (cerrado el 12/12/2026)
- ~~XIII.1: MAYOR ampliado a «cambio incompatible en datos, interfaz o integración»; `2.0.0` por el retiro de `/resolver` y `/resoluciones/<id>` (documentadas en el manual de `v1.0.0`); `v1.1.0` y `1.0.0+…` descartadas; la readaptación a otra versión de OpenCode pasa a `3.0.0`.~~
- ~~Tabla 56 con los tres paquetes; `activos-ui.ts` generado fuera de Git; OpenAPI en esquemas.~~
- ~~Tablas 57 y 58: entrega sobre `v2.0.0`, acta de cierre sobre `v1.0.0+docs.1`, constancia sin repetir, v6 del informe.~~
- Marcas del autor: `[DATO PENDIENTE: fecha y commit de la etiqueta v2.0.0]` y `[DATO PENDIENTE: corrida de la CI sobre la etiqueta v2.0.0]` (XIII.1); `[DATO PENDIENTE: instancia y fecha de la carga sobre v2.0.0]` (XIII.3).

### Anexos y bibliografía (cerrado el 12/12/2026)
- ~~A.I.10: 51 escenarios, paridad permanente, fila de la verificación de `2.0.0`, rutas de evidencia del código y del contenedor.~~
- ~~RNF-04 (libro, A.II.1, ficha del Anexo III): aviso incorporado en `2.0.0` (D-76).~~
- ~~A.III.3: matriz C1 a C6 con el paso de C6 de 3 a 4 justificado, sensibilidad (cede si C2 pierde 15 puntos), matriz web estable hasta ±25, retención ilimitada y por antigüedad.~~
- ~~ADR-118 anota que las credenciales siguen a D-76 (ADR-117, parcialmente reemplazado, conserva su texto histórico).~~
- ~~A.III.44 (aviso de cambios y posibles credenciales), A.III.45 (`playwright-core`, tipos de React, Chrome), A.III.46 (React con D-81; fila de Antigravity), A.III.47 (API local solo para la web, D-78; perfilado con la cota de 1000 reglas).~~
- ~~Anexo II (l. 52) y Anexo III: credenciales incorporadas en `2.0.0`.~~
- ~~Instrumentos 36 y 39 alineados con XI y XIII.1 (horizontes por plazo, tabla de incorporadas, versionado `v2.x → v3.0.0`, E-02 con `POST /api/v1/resoluciones`, E-06 con la regla de XI.2 y D-78, prevalencia fuera de experimentos, Tabla 51, E-01 sobre `2.0.0`, S-06 y S-07).~~
- ~~Bibliografía: Meta Platforms (React), Microsoft (s. f.-c, `playwright-core`; TypeScript pasa a -d y WSL a -e), OpenAPI Initiative (2021) y W3C (2025).~~
- A.III.9: corrida de la CI sobre `v2.0.0` (autor, tras la etiqueta).
- Minutos de Actions por corrida: sin medir (repositorio privado, la API devuelve 404); X.4 declara costo cero sin estimación.
- Marca del autor: `[DATO PENDIENTE: plan y costo de Antigravity]` (X.4 y A.III.46).
- Conclusiones (l. 53 y 59): pasa al apartado «Resumen y Conclusiones».
- Instrumento 36: las remisiones a «Conclusiones» por la medición final quedan; revisar al cerrar las Conclusiones.

### Cap. XII (cerrado el 12/12/2026)
- ~~XII.6 y XII.8: menciones técnicas vigentes.~~

### Resumen y Conclusiones (cerrado el 12/12/2026)
- ~~Reflejar `2.0.0` con el corte medido de `v1.0.0`: paridad acotada a la línea de comandos en JSON, verificación del 12/12, lo que queda sin medir sobre `2.0.0`, credenciales incorporadas, prevalencia en XI.4, E-06 en XI.2, maqueta reemplazada por W1 a W4, readaptación a `3.0.0`.~~
- ~~Resumen dentro de las 600 palabras (596 según `armar.py`).~~

### Documentación del repositorio (`src/`)
- ~~`04-diseno/README.md`: retirado por el autor el 17/11/2026 (`0b7ea47`); el contenido consta en IX y el Anexo III. Menciones quitadas de `AGENTS.md`, `aceptar`, `decidir` y `estado.md` el 12/12/2026.~~
- `src/README.md`, `src/MANUAL.md` y `src/pruebas/README.md`: versión `2.0.0`, API, SPA, caché y scripts. El manual hoy sigue en `1.0.0`. Sus secciones de instalación tienen que mantener los pasos de `v1.0.0`; si cambian, se revisa VII.3.
- ~~ADR-102 contra `src/MANUAL.md`: el manual coincide con el código; ADR-102 lleva una nota del 12/12/2026 con el límite de Windows.~~

### Cierre de `src/` (antes de VI) (hecho el 12/12/2026, salvo commit, etiqueta y CI del autor)
- ~~Cambios S-01 a S-06 de `.trabajo/sugerencias-src.md`:~~
  - S-06 está aprobada y resuelve la marca de VII.2;
  - S-01 sostiene lo que afirman los Caps. VI y VII.
- ~~RNF-07, contenedor: elegir entre receta versionada y nueva medición, receta sin medir, o deuda documentada en IX.3. S-03 recomienda la receta.~~
- ~~Medir RNF-07 y RNF-05 sobre `2.0.0`. RNF-06 no se repite.~~
- ~~Repetir los dos comparadores de paridad sobre la etiqueta final y actualizar la evidencia y A.I.10.~~
- ~~Repetir la prueba de los diez (`medir:rnf07 --escala`) sobre `2.0.0` en el mismo contenedor; XI.1.2 la declara pendiente y E-01 tiene veredicto solo sobre `v1.0.0`.~~
- ~~Aplicar S-07 (alcance completo de S-06), S-08 (prueba de foco visible) y S-09 (avisos MIT de la web).~~
- Resultado: fichas C-01 a C-08 en `.trabajo/fichas/cierre-src/`; decisiones en `.trabajo/sugerencias-src.md`; evidencia `01-relevamiento/evidencia/verificacion-v200_20261212.md`. Queda del autor: commit de los cambios, etiqueta `v2.0.0`, corrida de CI (con la e2e nueva en Ubuntu) y las marcas de herramientas de los commits `637941e`, `c94cb84` y `143fad9` en README y MANUAL.
- Para el informe (desde el cierre de `src/`):
  - VI.5: verificación de `2.0.0` (Windows 1607/0 en ruta normal y en R: + 8.3; Linux en contenedor; e2e 8 flujos; paridad permanente 716/716 en 51 escenarios contra `cli-606fb04`); RNF-07 sobre `2.0.0` (peor caso 101,05 ms); RNF-05 sobre `2.0.0` (266 sin diferencias, 205 trazados en cero).
  - XI.1.2 y E-01: la prueba de los diez sobre `2.0.0` ya está medida (cociente ≤ 1,95; 10 000 reglas en 23,2 s); reemplazar «pendiente».
  - XI.5.2: el foco visible queda probado (flujo e2e 7) y la inyección de HTML (flujo 8).
  - IX.3 y X.4: la e2e corre en la CI de Ubuntu (ya no «fuera de la CI»); receta versionada del contenedor (`src/herramientas/contenedor-medicion/`); límites nuevos de la web (8 conexiones SSE, `maxRequestBodySize`, `no-store` en respuestas con valores, `no-cache` en las demás, 405 antes que origen); almacén 0700/0600 fuera de Windows; instalación con `postinstall` y error `interfaz-sin-compilar`.
  - VII.2, IX.1, XI.4 y la marca `[DATO PENDIENTE: valor visible en la web]`: resuelta. La web muestra el valor literal completo con aviso en Agentes, Historial y procedencia; Hallazgos lista con vista previa redactada y aviso. Detección ampliada (claves `AIza`, nombres de clave).
  - IX.4 y VIII.1: avisos MIT de React, react-dom y scheduler incorporados al JS compilado.
  - Frontera monousuario (I.6.4, IX.3): la API no autentica; cualquier usuario del equipo que llegue al puerto puede consultarla (declarado en MANUAL).


### Cierre del informe
- ~~Renumerar las tablas y actualizar las remisiones (12/12/2026: 1 a 67 en orden de lectura; VI-1→35, VI-2→38, VI-3→39, VII-2 a VII-5→42 a 45, XI-1→62; remisiones en `informe/`, `00-gestion/anexo-III.md`, Instrumentos 36 y 39 y glosario del libro).~~
- Armado de prueba (`armar.py informe AE4 --prueba`) correcto el 12/12/2026. El armado definitivo queda bloqueado por diez marcas del autor (V.4, VI.2, VI.4, X.3, X.4, XIII.1, XIII.3, A.III.46).
- `bun run verificar`, todas las suites y una CI limpia; exportar el libro y armar el informe con `tools/armar.py`.
