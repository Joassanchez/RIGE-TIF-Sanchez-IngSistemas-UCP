## IV.1 · Definición de negocios

RIGE `v1.0.0` entrega al desarrollador que configura su entorno en OpenCode 1.18.25 una comprobación local del efecto de lo escrito, con fundamento rastreable. El único usuario identificado corresponde al uso propio del desarrollo. Las capacidades constan en I.5, su síntesis en III.5 y sus criterios de aceptación en el Anexo III, A.III.6.

El acceso es sin costo de uso, bajo autoservicio y con licencia MIT al publicarse tras la aprobación del TIF. El sostenimiento es académico hasta la defensa, con la dedicación presupuestada en V.4. La continuidad posterior depende de aportes voluntarios, cuya cobertura del mantenimiento se desconoce. La reutilización del evaluador conserva la atribución exigida por la licencia de OpenCode (Anexo III, D-06 y D-44).

Tras la aprobación del TIF se prevén donaciones recurrentes mediante GitHub Sponsors, disponible para mantenedores residentes en Argentina (GitHub, s. f.-a). El patrocinio por hito contempla desarrollos acotados, como otro adaptador. El cálculo propio del sostenimiento con intervenciones trimestrales estima el equilibrio en unos USD 531 anuales, con las notas de versiones de enero a septiembre de 2026 como base (X.3).

Se descartan el núcleo abierto con funciones pagas, el servicio alojado y la licencia dual por las alternativas libres y las restricciones de uso local. El soporte pago y la inversión carecen de una base de usuarios o de exclusividad que los sostenga. Aportar la función a OpenCode sujeta su continuidad al proveedor y queda como salida estratégica ante una incorporación nativa (Anexo III, D-31).

El proyecto carece de persona jurídica beneficiaria y de explotación comercial para aplicar el régimen promocional (Ley N.º 27.506, 2019; II.5.5).

La Tabla 22 vincula los bloques del lienzo con el alcance comprometido (Osterwalder y Pigneur, 2010/2019).

| **Bloque del lienzo**       | **Contenido**                                                                                                                                                                                                                                                                                                                        | **Implicancia sobre el alcance comprometido**                                                                                                 |
|-----------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------|
| Segmentos de clientes | Desarrollador que configura su entorno y decide la adopción (I.2.1); agente externo como consumidor técnico | Consulta organizada por agente para uso directo y delegado |
| Propuesta de valor | Verificación estática con la semántica de OpenCode en solo lectura, sin ejecutar la acción regulada ni el binario; procedencia y regla determinante (sin acreditar impacto conductual y con `hallazgos` usado en 1 de 5 casos, VI.5) | RF-02 (CA-8 y CA-9), RF-06 y RF-09 en prioridad Must; RF-07 propone forma equivalente, sin evitar pruebas prohibidas por instrucción (VI.5) |
| Canales | Repositorio privado con el docente; instalación local sin privilegios acreditada en Ubuntu 26.04 y Windows 11 (VI.5); CLI para agentes y publicación MIT tras el TIF | Salida CLI estructurada y esquema versionado; RNF-06 en Ubuntu y Windows (sin macOS, L-11); adopción externa pendiente (VII.4) |
| Relaciones con clientes | Autoservicio con registro de incidencias en el repositorio | Explicaciones deterministas autocontenidas, sin soporte directo (I.6.2) |
| Fuentes de ingreso | Sin ingresos en el período; luego donaciones y patrocinio por hito voluntarios e inciertos | Operación local sin servidor externo ni modelo de lenguaje (RNF-05) |
| Recursos clave | Mecanismo efectivo de resolución (A.I.3), escenarios verificados y evaluador MIT de OpenCode | Fidelidad semántica (RNF-02) y núcleo independiente del adaptador (RNF-03; IV.3) |
| Actividades clave | Mantener y verificar automáticamente la fidelidad del adaptador con OpenCode 1.18.25 | Verificación automática contra OpenCode 1.18.25 como condición de cada versión |
| Socios clave | OpenCode (esquema y evaluador MIT); referente de EMSA solo para validación; comunidades de difusión | EMSA fuera de implantación (I.1.2); atribución MIT conservada (VIII.1; IX.4) |
| Estructura de costos | Horas planificadas y suscripciones, más readaptación anual en cortes trimestrales (X.3) | Cada herramienta agregada suma mantenimiento recurrente (A.III.3) |

*Tabla 22. Lienzo de modelo de negocio de RIGE, con la implicancia de cada bloque sobre el alcance comprometido. Fuente: elaboración propia sobre Osterwalder y Pigneur (2010/2019).*

Antes del contraste de la propuesta de valor con las fuerzas, RF-02 exige procedencia sin un criterio que la verifique. Se incorpora CA-8 y se reescribe el motivo de prioridad Must para fundarlo en la combinación vacante de decisión y procedencia por declaración (Anexo III, D-59). El mismo contraste orienta el descarte comercial hacia MIT y autoservicio por la falta de exclusividad, los ingresos inciertos y el mantenimiento recurrente (Anexo III, D-31).
