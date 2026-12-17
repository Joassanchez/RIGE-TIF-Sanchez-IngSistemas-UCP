# RNF-07

| Campo | Valor |
|---|---|
| ID | RNF-07 |
| Enunciado | Una consulta por línea de comandos finaliza en menos de 2 s sobre un proyecto del doble de tamaño que un proyecto real de referencia, en el equipo de referencia del proyecto |
| Tipo | No funcional |
| Categoría (si es no funcional) | Rendimiento |
| Prioridad | Should |
| Motivo de la prioridad | El agente externo invoca RIGE de manera repetida. Se prioriza como Should porque una consulta correcta conserva su utilidad aun si tarda más del umbral; la fidelidad y la seguridad tienen precedencia. Los 2 s son un valor aceptado por la referente y contrastado después con el comando nativo, con margen como decisión (Anexo III, D-20). Las mediciones del comando nativo y de RIGE y sus resultados constan en VI.5 y en el Anexo I, A.I.10. |
| Criterio de aceptación | CA-1: Las consultas de valores de un agente y de decisión de permiso finalizan en menos de 2 s, arranque incluido, en el peor de diez corridas por línea de comandos. Se miden en el contenedor Ubuntu 26.04 de referencia (Anexo III, D-32), sin red, sobre un proyecto sintético del doble del tamaño de openchamber (`fc012ae`: 6 agentes, 9 comandos y 7 servidores LSP; Anexo III, D-20). Cada corrida termina con código 0 y salida válida, sin escribir en el almacén. Las consultas `hallazgos` y la opción `--explicar` quedan fuera de la medición. |
| Trazabilidad | HA-5; acta del 26/09/2026, sección 3.2; medición del comando nativo del 15/10/2026; segunda extensión del acta del 15/10/2026. Redacción validada el 26/09/2026 y precisiones confirmadas el 15/10/2026. La precisión del 16/10/2026 queda confirmada el 17/11/2026 (R-04); la del 24/10/2026, confirmada por delegación el 17/11/2026 (R-11). La referente acepta en C5 la propuesta de conservar el umbral de 2 s (R-15). La precisión del 13/12/2026 en CA-1 (la línea de comandos resuelve en memoria, sin escribir en el almacén) queda pendiente de revalidación ante la referente (R-25) |
| Estado de validación | Validado |
| Iteración prevista | 4 (acreditación en la estabilización) |
| ¿Integra el MVP? | No |

<!-- Migrado de Cap. III, Anexo III, A.III.5. «Categoría» de la Tabla 6; «Iteración prevista» de la Tabla 16 (Cap. V);
«¿Integra el MVP?» por la regla del III.5 (los requisitos Must constituyen el MVP del V.5). -->
