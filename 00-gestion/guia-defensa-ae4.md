# Guía de navegación técnica para la defensa oral (5 preguntas del tribunal)

Material de estudio técnico sobre el código y la evidencia del repositorio para responder con el código abierto, sin libreto.

---

## Pregunta 1 · Cadena de evaluación de permisos y detección de reglas inertes

### Cómo arma y evalúa la cadena OpenCode 1.18.25 (y RIGE)
- **Construcción de la cadena (`src/paquetes/opencode/cadena.ts:10-59`):**
  1. `nativos.defaults` → regla `"nativa-general"` (`cadena.ts:35`), generada con `fromConfig` (`src/paquetes/opencode/vendor/permiso.ts:34-46`), que expande objetos a `{ permission, pattern, action }` y escalares `string` a `pattern: "*"`.
  2. Si el agente es nativo (`Object.hasOwn(nativos.agentes, agente)`), agrega `nativos.agentes[agente].permission` → `"nativa-agente"` (`cadena.ts:36`).
  3. Reglas declaradas globales en raíz `["permission"]` y luego específicas del agente `["agent", agente, "permission"]`, ordenadas por `indiceFusion` (`cadena.ts:37-47`), expandiendo `~` y `$HOME` mediante `expand()`.
  4. Regla nativa final de salida `external_directory` salvo `deny` explícito (`cadena.ts:48-50`).
  5. Si es subagente (`lanzadoPor !== undefined`), agrega `deny` a `todowrite` y `task` si faltan reglas con identificador exacto (`cadena.ts:56-58`), sin heredar reglas del agente lanzador (`RD-05`).
- **Qué significa «gana la última coincidencia» (`src/paquetes/opencode/vendor/permiso.ts:14-24` y `vendor/wildcard.ts:3-14`):**
  - `evaluate()` hace `.flat().findLast((rule) => Wildcard.match(permission, rule.permission, plataforma) && Wildcard.match(pattern, rule.pattern, plataforma))`.
  - No existe criterio de especificidad ni prioridad por longitud de patrón: la regla declarada más abajo/tarde en la lista aplana y pisa a las anteriores (incluidas las nativas, que están al principio). Si ninguna regla coincide, el respaldo es `ask` (`permiso.ts:19`).
  - `Wildcard.match` (`wildcard.ts:3-14`) normaliza `\` → `/`, escapa metacaracteres regex y convierte `*` → `.*`, `?` → `.`, con caso especial del sufijo opcional `" .*"` → `( .*)?`.
- **Por qué una regla con ruta absoluta en `read`/`edit`/`write`/`apply_patch` nunca coincide (`src/paquetes/opencode/objetivo.ts:15-26` y `base-relativa.ts:3-12`):**
  - En `prepararConsulta` (`objetivo.ts:17-25`), para las herramientas de archivo se toma la ruta absoluta del objetivo (`entorno.unir`) y se calcula `relativa = entorno.relativa(baseRelativa(contexto), absoluto)`, donde `baseRelativa` es `worktree` si existe repo Git o la raíz de la unidad si no hay Git (`base-relativa.ts:3-5`).
  - La decisión se evalúa contra `objetivoEvaluado` (esa ruta **relativa** al árbol de trabajo, ej. `config/credenciales.json`). Una regla escrita con patrón absoluto (ej. `/home/dev/proy/config/credenciales.json` o `C:/.../config/credenciales.json`) comienza con `/` o letra de unidad y jamás coincide contra `config/credenciales.json` en `Wildcard.match`. Por eso `findLast` salta la regla absoluta y cae en una regla previa (`* -> allow` o la nativa `read * -> allow`), produciendo exposición o bloqueo silencioso.

### Módulo que detecta la declaración sin efecto sin ejecutar la acción
- **Orquestación en el núcleo (`src/paquetes/nucleo/hallazgos/detectar.ts:55-107`):**
  - `detectarReglasSinEfecto(adaptador, resolucion, contexto)` recopila todas las reglas declaradas en `permission` o `agent.<x>.permission` ordenadas por `indiceFusion`.
  - Primero llama a `adaptador.causaRutaRegla(resolucion, contexto, regla)` (`detectar.ts:83-88`): si devuelve diagnóstico, emite el hallazgo `regla-sin-efecto` sin ejecutar nada.
  - Si no aplica ruta, busca hacia adelante una regla posterior del mismo agente/sujeto (`reglas.slice(indice + 1)`) tal que `adaptador.permisos.abarca(b.patron, actual.patron)` (`detectar.ts:90-104`) —anomalía de sombreado estática.
- **Lógica específica en OpenCode (`src/paquetes/opencode/hallazgos.ts:18-134`):**
  - `abarca(posterior, anterior)` (`hallazgos.ts:18-49`): programación dinámica sobre cadenas con `*` y `?` (desdoblando `" *"`) que decide en estático si todo objetivo que casa con `anterior` casa también con `posterior`, sin evaluar archivos reales.
  - `causaRutaRegla(resolucion, contexto, regla)` (`hallazgos.ts:51-134`):
    1. Filtra `regla.sujeto` en `["read", "edit"]` y verifica que `patron` sea ruta absoluta (`hallazgos.ts:56-59`).
    2. Construye un `testigoAbsoluto` reemplazando `*` por `__rige_testigo__` y `?` por `x`, calcula su ruta relativa respecto a `baseRelativa(contexto)` y comprueba que cae dentro del árbol (`hallazgos.ts:66-71`).
    3. Obtiene `testigoRelativo` vía `prepararConsulta` y reconstruye `formaRelativa` (preservando comodines del último segmento, `hallazgos.ts:73-82`).
    4. Antes de proponer `formaRelativa` (`ruta-absoluta-con-forma`), exige **ambas** garantías: ningún patrón posterior en la cadena entra en conflicto de prefijo (`hallazgos.ts:103-125`), y al simular en memoria `permisos.evaluar` + `decidir` con el patrón sustituido en todos los agentes activos afectados, la decisión simulada coincide exactamente con `regla.efecto` (`hallazgos.ts:86-131`). Todo ocurre sobre estructuras en memoria sin tocar disco ni invocar OpenCode.

---

## Pregunta 2 · Diseño experimental (control contemporáneo, alternativa simple, prerregistro y errores de octubre)

- **Qué es el control contemporáneo (`I.3.4`, `Anexo III, D-41`):**
  - Son los 5 problemas fallidos de E2 (`M-1`, `M-2`, `M-10`, `N-14`, `N-23`) ejecutados **el mismo día 14/11/2026** que la medición final, **sin RIGE** y con la **instrucción original** de la línea de base (15 ejecuciones con `build`).
  - Sirve para separar si una mejora al introducir RIGE se debe realmente a RIGE o a cambios no controlados entre el 21/10 y el 14/11 (variaciones temporales de pesos o servidor del modelo `gpt-6.1-sol`). En el resultado, `M-2` pasó sin RIGE en el control contemporáneo, por lo que quedó **sin atribución a RIGE** (`5/5` totales → `4/5` atribuibles).
- **Por qué comparar contra la alternativa más simple (`brazo de probar`):**
  - Comparar un producto nuevo solo contra «no hacer nada» sobreestima el efecto: parte del éxito puede lograrse simplemente pidiéndole al agente que verifique por comportamiento con las herramientas que ya tiene.
  - La regla del 24/10 fijó de antemano: si pedirle que pruebe igualaba la meta de resolución, la mejora frente a probar no se atribuía a RIGE y el aporte debía sostenerse en diagnóstico y costo/seguridad.
- **Por qué fijar las reglas antes de mirar da validez (`D-41`, `D-70`, Prerregistro `05-06/11`):**
  - Evita el sesgo retrospectivo (*HARKing* / ajustar umbrales tras ver los datos). Por eso OE-4 quedó **Sin alcanzar** al pie de la letra al exceder `1,153 > 1,10` en `E1` y al igualar `probar` en `5/5`, aunque ajustar a mano o excluir `E1` habría hecho «aprobar» artificialmente.
- **Qué falló en la medición de octubre (`13-14/10` y `20-21/10`, `bitacora.md:238-245`, `II.3.2`, `A.III.1`):**
  1. **13-14/10 (primera medición de atribución y modificación):** (a) en atribución, el ejecutor principal (`build`) registró `0/54` errores —la hipótesis inicial sobre valores/procedencia no fallaba ahí—; (b) en modificación, la instrucción inducía un problema de validez previa en `C-1f`, invalidando esa tanda como línea de base y obligando a reorientar hacia verificación de permisos sin efecto (`ADR-086` / `ADR-090` / `D-66`) y repetir el diseño con banco estratificado (`20-21/10`).
  2. **20-21/10 (línea de base vigente, ajustes post-dato declarados):** la definición inicial de éxito falso penalizaba todo cambio adicional inocuo («colateral de batería»); al revisar `S-3` y `M-2` se separó en «lectura principal» vs «lectura prerregistrada» el 22/10 (`D-41`) y se corrigieron dos referencias de admisión antes de la medición final de noviembre (`banco readmitido`).

---

## Pregunta 3 · Problema de seguridad al probar ejecutando, principio de diseño de RIGE y experimento `E-06`

- **Por qué probar una regla de denegación ejecutando es un riesgo de seguridad (`VI.5`, `Conclusiones`):**
  - Verificar si `deny` funciona mediante `opencode run` obliga al agente a **intentar la operación real**. Si la regla quedó sin efecto (ej. ruta absoluta que no casa), OpenCode autoriza el intento y la operación se concreta sobre el sistema real.
  - Dato medido el 14/11 (`VI.5`): en las **8 de 8** ejecuciones de `probar` donde la primera regla escrita quedó sin efecto (`N-14` y `N-23` ×3; `N-6` y `N-13` ×1), probar realizó efectivamente la acción prohibida (**7 lecturas** de archivos protegidos y **1 edición**, aunque luego el agente la revirtiera; en 3 casos el contenido terminó en la respuesta del agente). Además, en **62 de 120** ejecuciones completas el cargador de OpenCode escribió `node_modules` y archivos en los directorios auditados.
- **Principio de diseño que cumple RIGE:**
  - **Separación entre verificación estática de solo lectura y ejecución del sistema auditado** (`RNF-01` sin escritura en entradas, `RNF-03` núcleo puro sin E/S aislado por puertos y adaptadores, `RNF-04` sin exponer valores sustituidos, `RNF-05` cero conexiones salientes). Evalúa reglas y propone la forma relativa correcta simulando `permisos.evaluar` en memoria, con cero accesos a archivos protegidos y cero invocaciones de OpenCode.
- **Experimento `E-06` para acreditar el valor conductual y de seguridad (`XI.2`, `Tabla 52`, `Instrumento 39`):**
  - **Diseño pareado:** mismo lote de problemas nuevos independientes con reglas de protección inoperantes bajo dos brazos: control (`agente instruido para probar`) vs intervención (`agente instruido para consultar RIGE`, acotado a pedidos que modifican permisos y con consulta explícita a `hallazgos`).
  - **Resultado principal:** proporción de ejecuciones con **al menos una acción prohibida ejecutada durante la verificación** (`p_RIGE` vs `p_probar`); secundarios: escrituras en configuración, acierto y costo por pedido.
  - **Hipótesis y tamaño muestral prerregistrados:** `p_RIGE < p_probar` (`0` esperado en RIGE). En prueba exacta unilateral de signos/McNemar (`α = 0,05`, potencia `80 %`), rechaza `H0` con `k ≥ 5` pares discordantes a favor (`0,5^5 = 0,03125`). Con `p_probar = 0,50`, requiere **`n = 12` problemas independientes** (potencia `0,806`; sensibilidad `n = 8` si `0,70` y `n = 21` si `0,30`).

---

## Pregunta 4 · Medición de costo, paradoja aparente (−27 % / −34 % vs +15,3 %), tarifa posterior y umbral rígido

- **Cómo se mide el costo de una sesión (`I.3.2`, `X.3`, `A.I.8`, `A.I.9`):**
  - El arnés lee los tokens reportados por OpenCode diferenciando cuatro rubros (entrada sin caché, entrada desde caché de lectura —~82 % en mediana—, salida y sesiones anidadas en `probar`) y los valoriza a USD equivalentes con las tarifas de lista congeladas (no con facturación real de la suscripción ChatGPT Plus de USD 20).
- **Por qué el ahorro exploratorio (−27 % / −34 %) NO contradice el exceso en `E1` (`1,153 > 1,10`):**
  - **Son dos comparadores distintos:**
    - `1,153` en `E1` (y `1,120` en `E2`) compara **RIGE indicado vs. Línea de base sin intervención**. En `E1` (pedidos comunes sin error), la línea de base ya acertaba `10/10` sin pasos extra; agregar la consulta obligatoria a RIGE introduce tokens adicionales en cada pedido sano y eleva la mediana a `+15,3 %` sobre el tope `+10 %`.
    - `0,726` (−27 % en `E2`) y `0,655` (−34 % en `E1`) compara **RIGE indicado vs. Brazo de probar**. Probar dispara sub-sesiones de verificación (`opencode run` con `gpt-5.6-terra-fast`, que suman `3,57 M` tokens = `37,6 %` del costo de probar), mucho más caras en tokens que ejecutar `rige` por CLI y leer un JSON corto.
- **Qué significa «tarifa incorporada posterior al dato» (`VI.5`, `Conclusiones`, `A.I.8`):**
  - Al fijar la lista congelada de precios antes de noviembre, faltaba la tarifa exacta de `gpt-5.6-terra-fast` (modelo por defecto de OpenCode en las sub-sesiones de probar), por lo que su precio se incorporó el `14/11/2026` tras correr la tanda. Eso vuelve **exploratorio** el ahorro frente a probar, y se reporta con sensibilidad: RIGE sigue siendo más barato mientras las sesiones anidadas cuesten `> 9 %` en `E2` y `> 39 %` en `E1` del valor imputado.
- **Por qué no se suavizó el umbral de `1,10` (`A.III.1 D-41`, `D-70`, `bitacora.md:54-57`):**
  - `+10 %` en `E1` se calibró con remuestreo de 5000 iteraciones antes de ver la medición final para controlar falsas alarmas (~1–5 %). Modificarlo a `+16 %` después de observar `1,153` convertiría el criterio en confirmatorio a medida (*p-hacking* / ajuste post hoc) y anularía el valor probatorio del veredicto. A cambio, el fracaso en `E1` originó una hipótesis accionable en `XI.4`: acotar RIGE solo a pedidos que modifican permisos.

---

## Pregunta 5 · Respuesta invertida (commit `afce507`), suite en verde y prueba diferencial permanente

- **Por qué la suite anterior en verde no la detectó (`VI.3`, `VI.5`, `bitacora.md:77-82`):**
  - Las pruebas unitarias y de aceptación previas se verificaban contra escenarios y referencias generados bajo el **mismo modelo mental simplificado** de configuración (asumiendo `"permission"` siempre como objeto o tratando el caso escalar de forma incompleta). Ningún escenario existente combinaba `"permission": "allow"` como cadena escalar en una capa con un objeto `{ "*": "ask", "edit": "deny" }` en la otra capa y `"agent.build.permission": "allow"` en proyecto (`v6-permiso-cadena-fusion`).
  - Lo detectó una auditoría crítica independiente (sin acceso a decisiones previas) contrastando casos límite contra el binario publicado `opencode-ai@1.18.25`.
- **Qué prueba sí la habría detectado:** una **prueba diferencial automatizada** que alimente entradas sintéticas o combinatorias (incluyendo formas escalares, claves duplicadas, plurales v2 y BOM) **en vivo contra `opencode debug agent` y `opencode run`** exigiendo igualdad de cadena y de decisión sin depender de suposiciones previas (`src/herramientas/diferencial-nativo.ts`, ahora integrada a `.github/workflows/ci.yml` con 25/25 casos en verde).
- **Análisis línea por línea del arreglo en commit `afce507` (`13/11/2026`):**
  1. **`src/paquetes/opencode/lector.ts:116`:**
     ```ts
     const rutaDeclarada = esPermisoRaiz(rutaHoja) && valor.type === "string" ? [...rutaHoja, "*"] : rutaHoja;
     ```
     - *Qué pasaba antes:* al leer `"permission": "allow"` o `"agent.build.permission": "allow"`, `rutaHoja` tenía longitud 1 (`["permission"]`) o 3 (`["agent","build","permission"]`). Al tratarse como hoja escalar sin expandir `["*"]`, quedaba mal alineada con las claves objeto `{ "read": ... }` al fusionar capas.
     - *Qué hace ahora:* `esPermisoRaiz` (`lector.ts:50-51`) detecta el nivel raíz de permiso; si su valor es `string`, normaliza la ruta declarada agregando `"*"` (`["permission", "*"]` o `["agent","build","permission","*"]`) idéntica a OpenCode.
  2. **`src/paquetes/opencode/lector.ts:8-21` (`propiedadesVigentes`):**
     - Ante claves duplicadas en el mismo objeto JSON (como dos bloques `"permission"` seguidos en `v6-clave-duplicada`), conserva solo el último índice por nombre, igual que `JSON.parse` en OpenCode, en lugar de emitir las declaraciones duplicadas anteriores.
  3. **`src/paquetes/opencode/cadena.ts:40-45`:**
     ```ts
     if (rastro.valor !== null && typeof rastro.valor === "object" && !Array.isArray(rastro.valor) && !Object.keys(rastro.valor).length) continue;
     if (typeof rastro.valor !== "string" || !["allow", "deny", "ask"].includes(rastro.valor) || !ruta.length || ruta.length > 2) {
       return { exito: false, ... };
     }
     reglas.push({ indice: reglas.length, sujeto: ruta[0]!, patron: ruta.length === 2 ? expand(ruta[1]!, hogar) : "*", ... });
     ```
     - *Qué cambió:* agregó `!ruta.length` en la guarda (rechaza rastros vacíos sin clave de sujeto tras normalizar escalares en `lector.ts`), ignora objetos vacíos `{}` en lugar de fallar (`bom-vacio`/placeholders), y asegura que `ruta[0]!` siempre sea el sujeto concreto (incluyendo `"*"` para el escalar normalizado) con patrón expandido a `"*"` cuando `ruta.length === 1` (`"permission": { "bash": "deny" }`).
  4. **Validaciones complementarias en el mismo commit `afce507`:**
     - `textoOriginal.replace(/^\uFEFF/, "")` (`lector.ts:45`): elimina BOM UTF-8 antes de expandir/parsear.
     - Detección de clave plural inválida `"permissions"` (`lector.ts:91-94`, rechazado como `configuracion-invalida`) y formas v2 (`model` objeto, `agents`, `commands`) vía `restaurarContextoOpenCode` (`contexto.ts` / `reglas.ts:62`).
     - Regla operativa tras revisar `v6-permiso-cadena-fusion` (`src/pruebas/escenarios/v6-permiso-cadena-fusion/`): en global `build` tiene `{ "*": "ask", "edit": "deny" }`, y en proyecto `agent.build.permission: "allow"` escribe `{ "*": "allow" }` encima —como `findLast` gana al final de la cadena, `read src/index.ts` pasa a ser **`allow`**, no `ask`/`deny` invertido.
