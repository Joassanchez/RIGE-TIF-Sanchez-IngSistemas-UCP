## X.3 · Recursos financieros

El presupuesto distingue costo económico y desembolso, con aportes en especie declarados. Las 136 h técnicas constituyen CAPEX; las 54 h de reserva, la amortización, la energía y las suscripciones integran el OPEX. La readaptación es OPEX posterior. La clasificación es económica, sin análisis de activación contable. La vida útil depende de la vigencia de la versión fija de OpenCode (1.18.25). El presupuesto valoriza el período de `v1.0.0`; la consolidación de `2.0.0`, de diciembre de 2026, queda fuera, y su reconstrucción horaria (7,6 a 10,6 h) consta en VI.1.

Se adopta un factor único de $ 1545 por USD en ambas direcciones, correspondiente a la cotización institucional minorista del billete vendedor del BNA del 01/10/2026 a las 17:00 (Banco de la Nación Argentina, s. f.). Se descartan cotizaciones financieras alternativas y promedios de mercado para sostener una referencia institucional única (Anexo III, D-38).

Se valorizan las horas planificadas del 21/09 al 14/11/2026 y su consumo físico, con suscripciones por meses completos según el servicio.

| **Concepto** | **Clase** | **Pesos** | **USD** | **Quién lo soporta** | **Desembolso** |
|---|---|---|---|---|---|
| Horas técnicas del autor, 136 h | CAPEX | $ 1 207 136 | 781,32 | Autor, costo de oportunidad | No |
| Horas de reserva documental y de validación, 54 h | OPEX | $ 479 304 | 310,23 | Autor, costo de oportunidad | No |
| Amortización del equipo, con 190 h (base septiembre de 2026) | OPEX | $ 83 856 | 54,28 | Autor | No |
| Energía, con 190 h, orden de magnitud | OPEX | $ 597 a $ 1194 | 0,39 a 0,77 | Grupo familiar, aporte en especie | No para el autor |
| ChatGPT Plus, octubre y noviembre | OPEX | $ 61 800 | 40,00 | Autor | Sí |
| Claude Pro, septiembre a noviembre | OPEX | $ 92 700 | 60,00 | Autor | Sí |
| Espacio, agua, conexión y climatización | OPEX | Sin valorizar | Sin valorizar | Grupo familiar, aporte en especie | No para el autor |
| Tiempo de la referente | Aporte de terceros | Sin valorizar | Sin valorizar | Referente u organización consultada | No para el autor |
| Repositorio, integración continua, tablero, contenedores y bibliotecas | Gratuitos | $ 0 | 0,00 | Autor; cuota gratuita supuesta (X.4) | No |
| **Total valorizado** | **CAPEX y OPEX** | **$ 1 925 393 a $ 1 925 990** | **1246,22 a 1246,60** | | |
| **Del cual, inversión en la construcción** | **CAPEX** | **$ 1 207 136** | **781,32** | **Autor** | **No** |
| **Del cual, desembolso** | **OPEX** | **$ 154 500** | **100,00** | **Autor** | **Sí** |

*Tabla 56. Costo y desembolso del período de `v1.0.0`. Fuente: elaboración propia sobre los apartados X.1, X.2 y X.4 y los precios de lista de OpenAI (s. f.-a) y Anthropic (s. f.), consultados el 01/10/2026.*

*Nota.* Los proveedores publican USD 20 mensuales por suscripción individual con facturación mensual, sin impuestos; consulta del 01/10/2026 (Anthropic, s. f.; OpenAI, s. f.-a). La amortización y la energía derivan de la oferta individual del equipo (Tienda oficial MUDI, s. f.) y de las mediciones y supuestos sobre el único equipo y suministro del lugar de trabajo. Sus productores, métodos, universos y períodos, junto con el contraste del cobro real y el flujo mensual, constan en el Anexo III, A.III.2. Cada partida en USD se convierte desde pesos y se redondea a dos decimales; el total suma los importes redondeados.

ChatGPT Plus sostiene la medición con agentes desde OpenCode, que admite esa suscripción como proveedor (anomalyco, s. f.-b), y el uso de Codex (X.4). La línea de base y la medición final usan modelos de OpenAI; el consumo se registra en tokens y se valoriza solo como equivalente informativo; se descarta la API de costo variable para mantener un desembolso fijo (Anexo III, D-36). Claude Pro sostiene Claude Code, declarado en X.4, y se imputa al período.

Quedan fuera de la Tabla 56 las 12 h de precisiones de VI.1, que representan $ 106 512 (USD 68,94), y las 48 h de la fase de cierre, que representan $ 426 048 (USD 275,76). Sumado el cierre, el costo consolidado llega a $ 2 351 441 a $ 2 352 038 (USD 1521,98 a 1522,36) para 238 h, con la amortización y la energía calculadas sobre 190 h (X.2).

El desembolso representa el 8 % del costo del período (6,6 % con la fase de cierre); el resto corresponde al costo de oportunidad y a los aportes en especie.

La contingencia se aplica por alcance, con capacidad fija y sin reserva monetaria, según V.4.

El punto de equilibrio operativo iguala el ingreso anual por patrocinio con el costo de sostener RIGE; la construcción se trata como costo hundido del proyecto académico. Se descarta calcularlo sobre el valor del problema (Anexo III, D-05 y D-38).

Se adoptan cuatro readaptaciones trimestrales con la cota alta de 22 h de X.5 (XI.1, S-07), que suman 88 h anuales; seguir cada versión de OpenCode, con la cadencia de II.3.4, multiplica ese costo (Anexo III, A.III.2). Con amortización y energía, el punto de equilibrio es de $ 820 203 a $ 820 480 por año (USD 530,88 a 531,06), unos USD 44,25 por mes. Cubre solo la readaptación de X.5; quedan sin estimar la atención de incidencias y la revisión de contribuciones. Se supone readaptación sin suscripciones pagas; mantener ChatGPT Plus agrega USD 240 anuales (Anexo III, A.III.2).

El canal previsto es GitHub Sponsors, que admite mantenedores residentes en Argentina, sin comisión sobre aportes de cuentas personales y con niveles mensuales en dólares fijados por el mantenedor (GitHub, s. f.-d), según la consulta del 02/10/2026. Sin una base de usuarios identificada (IV.1), la meta requiere 45 patrocinadores de USD 1, nueve de USD 5 o cinco de USD 10. Se descartan la donación única sin escalones y Open Source Collective (Open Source Collective, s. f.-a, s. f.-b; Anexo III, A.III.2). La meta es bruta: los costos de cobro, conversión e impuestos reducen el ingreso neto que mide E-05 (XI.2). Sin patrocinio, RIGE sigue resolviendo la versión 1.18.25 y rechaza los resultados ante otra versión (RF-05).
