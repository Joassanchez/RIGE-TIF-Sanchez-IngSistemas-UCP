## I.2 · Misión, visión y objetivos del proyecto

### I.2.1 · Misión del proyecto

El proyecto desarrolla RIGE, una plataforma local de solo lectura para consultar el valor efectivo de la configuración de OpenCode 1.18.25 y su procedencia. Se dirige al desarrollador que configura su propio entorno de trabajo con agentes y al agente en el que delega esa tarea. Ante un cambio de configuración, ambos verifican con RIGE la decisión resultante y los hallazgos antes de darlo por hecho, dentro del alcance declarado (I.6.5).

### I.2.2 · Visión del proyecto

En un horizonte de dos años desde su puesta en marcha, se aspira a que los cambios de configuración delegados en agentes se verifiquen antes de darlos por hechos. RIGE se proyecta como punto habitual de consulta del estado efectivo en las herramientas de mayor adopción, con las capacidades hoy diferidas (III.4).

### I.2.3 · Objetivo general

Desarrollar RIGE para resolver el estado efectivo de la configuración de OpenCode 1.18.25, explicar la decisión de permiso y detectar declaraciones sin efecto, sin fallas sobre el conjunto de aceptación de `v1.0.0`. Alcanzar antes de la defensa el veredicto «Criterio cumplido» de la medición final, con la conformidad de la referente (I.3.4; Tabla 1).

### I.2.4 · Objetivos específicos

El objetivo general se descompone en cuatro objetivos específicos, OE-1 a OE-4. Los tres primeros se verifican con pruebas propias por ambas interfaces y exigen cero fallas y cobertura completa sobre el conjunto de aceptación versionado de `v1.0.0` (Anexo III, D-02). El OE-4 mide el efecto sobre la versión que cumple los tres primeros y se evalúa por separado. La Tabla 1 detalla cada objetivo con su indicador, plazo y sustento.

| **Cód.** | **Objetivo específico** | **Indicador de verificación** | **Plazo** | **Sustento** |
|----------|-------------------------|-------------------------------|-----------|--------------|
| OE-1 | Resolver: determinar valor efectivo por agente, procedencia, desplazadas, implícitos y localización | Valor efectivo coincidente con la resolución por agente de OpenCode (`debug agent`, D-02); procedencia coincidente con la referencia de cada escenario; RF-01 (A.III.5) | 14/11/2026 (`v1.0.0`) | Consulta del valor efectivo y su procedencia (I.3.5; RF-01) |
| OE-2 | Explicar: determinar decisión de permiso por agente y acción, cadena aplicada y regla determinante | Decisión coincidente en 100 % con OpenCode 1.18.25 dentro de III.4; regla determinante y cadena coincidentes con la referencia de cada escenario; RF-02 (A.III.5) | 14/11/2026 (`v1.0.0`) | Decisión efectiva frente a supuesta (I.3.1; RF-02) |
| OE-3 | Verificar: detectar seis tipos de hallazgo con cero falsos positivos | Detección total de los defectos sembrados de los seis tipos de RF-07, incluida la regla con ruta absoluta, con controles verificados contra el binario o sus referencias versionadas (D-03) y cero falsos positivos (A.III.5) | 14/11/2026 (`v1.0.0`) | Reglas sin efecto y sin aviso (I.3.1; RF-07) |
| OE-4 | Validar: medir el efecto con agentes y recoger conformidad; `build` define el veredicto y Charles actúa como réplica (I.3.4) | Veredicto «Criterio cumplido» (I.3.4) y conformidad de la referente sobre `v1.0.0` y resultados, informados por separado | Cierre, antes de la defensa | Éxito declarado falso (I.3.1) y criterio de línea de base (I.3.4) |

*Tabla 1. Objetivos específicos con indicador de verificación, plazo y sustento. Fuente: elaboración propia.*

Los objetivos se fijan y se miden sobre `v1.0.0`; su extensión a `2.0.0`, la versión entregada, y el cumplimiento de cada uno se informan en VI.5 y en las Conclusiones (Tabla 66).
