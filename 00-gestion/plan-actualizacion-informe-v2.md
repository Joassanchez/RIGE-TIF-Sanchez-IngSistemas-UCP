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

### Cap. I y III
- I.2, I.5 e I.6: menciones de la web sin JavaScript y de la versión. I.6 tiene que sostener lo que VII.2 remite: no edita, no ejecuta acciones y cubre solo OpenCode 1.18.25.
- III.1 y III.3 a III.5: coherencia con RNF-09 y con la frontera de la interfaz. III.4 dice que en `v1.0.0` el pedido sobre credenciales queda diferido; agregar que `2.0.0` lo incorpora.
- Desde XI: III.1 (l. 17), III.4 (l. 13) y III.5 (l. 5) dicen que el pedido de credenciales «pasa a `v1.x` (XI.4)»: pasa a «se incorpora en `2.0.0` (XI.4, Tabla XI-1)».
- Desde XI: I.3 (l. 17) remite la prevalencia a «XI.2; XI.4»: queda solo XI.4 (D-80). Unificar «la caché» → «el caché» (I.3 y A.I).

### Cap. II
- Sin pendientes del Cap. VII.
- Desde XI: II.6 (l. 38) dice «el estudio de campo y el experimento propuestos en XI.2 y XI.4»: la prevalencia es medición descriptiva en XI.4 (D-80); E-06 sigue en XI.2.

### Cap. IV
- IV.1: «RIGE `v1.0.0` entrega…» pasa a `2.0.0`, con el corte medido aparte.
- IV.1, Tabla 22, socios clave: «comunidades de difusión» se contradice con D-73. Pasa a canal dirigido a las incidencias de OpenCode (A.I.6), como en VII.4.

### Cap. V
- Registro de iteraciones o nota de la consolidación de `2.0.0`.

### Cap. VI
- VI.5 recibe la paridad que salió de VII.2:
  - 716 de 716 en los escenarios;
  - 1867 de 1867 en el banco de la medición;
  - consultas de datos del agente en JSON;
  - ayuda con la misma sintaxis (Anexo I, A.I.10).

  Con eso, el resultado de OE-4 medido en `v1.0.0` se extiende a la línea de comandos de `2.0.0`. VII.2 remite aquí.
- Pirámide de cinco niveles más `test:herramientas`. Las cifras de `v1.0.0` (13 a 17/11, prueba del tercero, CI `43955620014`) se separan de las de `2.0.0`.
- RNF-06: no se repite la prueba del tercero, porque el procedimiento no cambia (VII.3).
- Desde XI: VI.5 tiene que contener lo que XI remite: paridad (716/716, 1867/1867, ayuda con la misma sintaxis), seis flujos de `test:e2e`, contraste AA en dos temas, RNF-05 y RNF-09 sobre `2.0.0` y la prueba de los diez sobre `2.0.0` si se mide.
- VI.1 (l. 25): el pedido de credenciales «pasa a la hoja de ruta (XI.4)» → incorporado en `2.0.0`.
- Menciones de RNF-09 actualizado.

### Cap. VIII
- VIII.1: menciones de `vendor/` y licencias MIT de `@rige/ui`.
- VIII.1 (l. 15): «los valores literales permanecen visibles en `v1.0.0` (XI.5.1)»: precisar los dos cortes (en `2.0.0` la web agrega el aviso).

### Cap. IX
- IX.1, criterio W2: «enmascarado reactivo» de credenciales se contradice con S-06, que deja el valor visible.
- D-78: IX.1 tiene que decir que la API sirve solo a la web y que el contrato del agente es la línea de comandos en JSON.
- Desde XI: IX.1 (l. 22 y 76) habla de «enmascarado» de credenciales; alinear con D-76 y la Tabla XI-1 (aviso con el valor visible). XI.3 afirma que el aviso usa patrones fijos sin modelo: IX.3 o IX.1 tiene que describirlo para poder remitir.
- IX.4: avisos de licencia de React, react-dom y scheduler en la web compilada (XI.5.2 remite aquí; S-09).

### Cap. X
- X.3:
  - el punto de equilibrio cubre solo las 88 h anuales de readaptación;
  - declarar que quedan sin estimar la atención de incidencias, la revisión de contribuciones y el mantenimiento de la web y la API de `2.0.0`;
  - declarar que el patrocinio por hito carece de presupuesto propio.
- X.4:
  - retirar «sin marco de trabajo»;
  - incorporar `react` y `react-dom` 19.3.1 y `playwright-core` 1.65.2;
  - actualizar las rutas.
- Desde XI: X.3 y X.5 tienen que declarar que las 22 h y los USD 44,25 cubren núcleo, línea de comandos y adaptador, sin la web ni la API (XI.1, S-07; XI.2, E-04).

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

### Cap. XIII
- XIII.1: el criterio reserva MAYOR a roturas del esquema de salida o de datos. `2.0.0` se justifica por el retiro de las rutas de la web anterior (ADR-118): ampliar el criterio a la interfaz web o justificar el salto.
- Tabla 56 con la estructura de `2.0.0`, la versión, la CI y la entrega.
- Desde XI: XI.4 remite a XIII.1 la etiqueta de `2.0.0`, su fecha y el criterio; XIII.1 tiene que fijar qué número aumenta la readaptación a otra versión de OpenCode (la Tabla 55 la deja «según XIII.1»).

### Anexos y bibliografía
- RNF-04: trazabilidad en el libro, en A.II.1 (párrafo de R-18) y en la ficha del Anexo III. El aviso de R-18 se incorpora en `2.0.0` (D-76) sin cambiar el compromiso del requisito.
- A.III.3: matrices nuevas (C1 a C6, W1 a W4) con su sensibilidad.
- A.III.44: retirar «HTML generado en el servidor, sin JS».
- A.III.45: `playwright-core` 1.65.2, `@types/react` 19.3.3 y `@types/react-dom` 19.3.0.
- A.III.9: corridas de CI sobre `2.0.0`.
- A.I.10: rutas de evidencia del código; la paridad repetida sobre la etiqueta final.
- Desde XI: Tabla A.III.47, agregar la API local como canal del agente (reapertura de D-78), o decir que la cubre «Integración con el agente»; ajustar el conteo de once en XI.4 si se agrega fila. A.I.10 (l. 562): rutas de pruebas de la web anteriores a ADR-118. Anexo II (l. 52) y Anexo III (l. 161 y 223): el pedido de credenciales queda incorporado en `2.0.0`.
- Conclusiones (l. 53 y 59): credenciales incorporadas en `2.0.0`; prevalencia en XI.4 y E-06 en XI.2.
- Instrumentos 36 y 39 (portafolio): alinear con XI de `2.0.0` (horizontes sin `v1.x`/`v2.0`, Tabla XI-1, E-02 con `POST /api/v1/resoluciones`, E-06 con la regla exacta, prevalencia fuera de experimentos, «Tabla 65» → Tabla 51).
- Bibliografía: `meta-react`, `microsoft-playwright`, `openapi-31` y `w3c-wcag21`; sufijos de Microsoft (s. f.-a a -e) en orden alfabético.

### Cap. XII
- XII.6 y XII.8: menciones técnicas vigentes.

### Resumen y Conclusiones
- Reflejar `2.0.0` con el corte medido de `v1.0.0`.

### Documentación del repositorio (`src/` y `04-diseno/`)
- `04-diseno/README.md`: tres paquetes, seis capas y figuras vigentes.
- `src/README.md`, `src/MANUAL.md` y `src/pruebas/README.md`: versión `2.0.0`, API, SPA, caché y scripts. El manual hoy sigue en `1.0.0`. Sus secciones de instalación tienen que mantener los pasos de `v1.0.0`; si cambian, se revisa VII.3.
- ADR-102 contra `src/MANUAL.md`: lanzadores de pnpm y bun. Verificar contra el código y corregir el que esté mal.

### Cierre de `src/` (antes de VI)
- Cambios S-01 a S-06 de `.trabajo/sugerencias-src.md`:
  - S-06 está aprobada y resuelve la marca de VII.2;
  - S-01 sostiene lo que afirman los Caps. VI y VII.
- RNF-07, contenedor: elegir entre receta versionada y nueva medición, receta sin medir, o deuda documentada en IX.3. S-03 recomienda la receta.
- Medir RNF-07 y RNF-05 sobre `2.0.0`. RNF-06 no se repite.
- Repetir los dos comparadores de paridad sobre la etiqueta final y actualizar la evidencia y A.I.10.
- Repetir la prueba de los diez (`medir:rnf07 --escala`) sobre `2.0.0` en el mismo contenedor; XI.1.2 la declara pendiente y E-01 tiene veredicto solo sobre `v1.0.0`.
- Aplicar S-07 (alcance completo de S-06), S-08 (prueba de foco visible) y S-09 (avisos MIT de la web).

### Cierre del informe
- Renumerar las tablas (las nuevas llevan leyenda provisoria, `Tabla VII-n.`) y actualizar las remisiones.
- `bun run verificar`, todas las suites y una CI limpia; exportar el libro y armar el informe con `tools/armar.py`.
