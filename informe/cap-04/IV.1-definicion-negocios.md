## IV.1 · Definición de negocios

RIGE `2.0.0` entrega al desarrollador que configura su entorno en OpenCode 1.18.25 una comprobación local del efecto de lo escrito, con fundamento rastreable. Las capacidades constan en I.5, su síntesis en III.5 y sus criterios de aceptación en el Anexo III, A.III.5.

El modelo distingue el proyecto del producto. El proyecto se sostiene con la dedicación académica presupuestada en V.4 hasta la defensa. El producto se publica con licencia MIT tras la aprobación del TIF, sin costo de uso y bajo autoservicio, y conserva la atribución exigida por la licencia de OpenCode (Anexo III, D-33). Su continuidad depende de donaciones recurrentes y de patrocinio por hito para desarrollos acotados, como otro adaptador, con una cobertura del mantenimiento desconocida. El punto de equilibrio y su base de cálculo constan en X.3.

Se descartan el núcleo abierto con funciones pagas y el servicio alojado, que contradicen la exclusión del uso compartido (L-04) y la operación sin servicios externos (RNF-05). La licencia dual, el soporte pago y la inversión carecen de exclusividad o de demanda que los sostenga. Un convenio de mantenimiento con EMSA carece de base, porque la organización queda fuera de la implantación (I.1.2). Aportar la función a OpenCode sujeta su continuidad al proveedor y queda como salida estratégica ante una incorporación nativa (Anexo III, D-22).

El proyecto carece de persona jurídica beneficiaria y de explotación comercial en el período para aplicar el régimen promocional (Ley N.º 27.506, 2019, modificada por la Ley N.º 27.570, 2020; II.5.5).

La Tabla 22 vincula los bloques del lienzo con el alcance comprometido (Osterwalder y Pigneur, 2010/2019).

| **Bloque del lienzo** | **Contenido** | **Implicancia sobre el alcance comprometido** |
|---|---|---|
| Segmentos de clientes | Desarrollador que configura su entorno y decide la adopción (I.2.1; VII.1); agente externo como consumidor técnico | Consulta organizada por agente para uso directo y delegado |
| Propuesta de valor | Verificación estática con la semántica de OpenCode en solo lectura, sin ejecutar la acción regulada ni el binario; procedencia y regla determinante | RF-02 (CA-8 y CA-9), RF-06 y RF-09 en prioridad Must |
| Canales | Descubrimiento en las incidencias de OpenCode sobre precedencia y permisos, acotado por RF-05 (VII.4); repositorio privado con el docente y publicación MIT tras el TIF; instalación local sin privilegios; línea de comandos y web local | Salida estructurada y esquema versionado; RNF-06 en Ubuntu y Windows (sin macOS, L-11); adopción externa pendiente (VII.1) |
| Relaciones con clientes | Autoservicio con registro de incidencias en el repositorio | Explicaciones deterministas autocontenidas, sin soporte directo (VII.4; Anexo III, D-17) |
| Fuentes de ingreso | Sin ingresos en el período; luego donaciones recurrentes y patrocinio por hito, voluntarios e inciertos | La operación local (RNF-05) evita costos variables de servidor o de modelo de lenguaje |
| Recursos clave | Mecanismo efectivo de resolución (A.I.1), escenarios verificados y evaluador MIT de OpenCode | Fidelidad semántica (RNF-02) y núcleo independiente del adaptador (RNF-03; IV.3) |
| Actividades clave | Mantener y verificar la fidelidad del adaptador con OpenCode 1.18.25 | Pruebas contra referencias de OpenCode 1.18.25 regeneradas al cierre de cada iteración y ejecutadas en el CI (Anexo III, D-03) |
| Socios clave | OpenCode (esquema y evaluador MIT); referente de EMSA solo para validación | EMSA fuera de implantación (I.1.2); atribución MIT conservada (VIII.1; IX.4) |
| Estructura de costos | Horas planificadas y suscripciones, más readaptación anual en cortes trimestrales (X.3) | Compromiso acotado al adaptador de OpenCode 1.18.25; el piso de X.3 excluye incidencias y el mantenimiento de la web y la API de `2.0.0` |

*Tabla 22. Lienzo de modelo de negocio de RIGE, con la implicancia de cada bloque sobre el alcance comprometido. Fuente: elaboración propia sobre Osterwalder y Pigneur (2010/2019).*

El lienzo recoge tres decisiones de alcance originadas en el relevamiento y la línea de base. Son la procedencia verificable de la regla determinante (CA-8 de RF-02; Anexo III, D-23), la normalización de rutas (CA-9 de RF-02) y la forma relativa propuesta para la regla con ruta absoluta (CA-5 de RF-07). Los demás bloques confirman restricciones ya acordadas, sin originar requisitos nuevos. De esos bloques derivan las cinco fuerzas de IV.3.
