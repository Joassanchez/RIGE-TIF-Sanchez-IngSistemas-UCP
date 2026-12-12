## XIII.3 · Inventario de la documentación y del cierre

La Tabla 65 detalla los cuatro PDF con nombre fijo de la carga en el aula virtual sobre `v2.0.0` [DATO PENDIENTE: instancia y fecha de la carga sobre v2.0.0]. Un cuadro de texto los acompaña, y la evidencia de proceso va al Portafolio Digital.

| **Archivo** | **Contenido** | **Fuente en el repositorio** | **Versión** |
|---|---|---|---|
| `AE4_Sanchez_Informe.pdf` | Informe final con trece capítulos, resumen, conclusiones, bibliografía y anexos sobre `v2.0.0`, con el corte medido de `v1.0.0` | `informe/` y `00-gestion/anexo-III.md` (A.III.1 a A.III.11) | Versión de la carga |
| `AE4_Sanchez_Manual.pdf` | Manual de despliegue, copia exacta del archivo de la etiqueta | `src/MANUAL.md` | `v2.0.0` |
| `AE4_Sanchez_CapXII.pdf` | Capítulo XII, individual y firmado | `informe/cap-12/` | Versión de la carga |
| `AE4_Sanchez_Bitacora.pdf` | Bitácora individual | `00-gestion/bitacora.md`, fuera de Git | Versión de la carga |

*Tabla 65. Carga en el aula virtual. Fuente: elaboración propia sobre la consigna AE4.*

El cuadro de texto reúne enlaces al repositorio con la etiqueta `v2.0.0` (commit y corrida en XIII.1) y, como antecedente, a la entrega de la AE4 `v1.0.0+docs.1` (`4b014df`, corrida n.º 43955620014). Suma el tablero (Anexo III, A.III.4), el Portafolio, el protocolo de contingencia (Instrumento 40) y la declaración de IA (sección 8 del archivo de lectura y bitácora). La Tabla 66 organiza el contenido del Portafolio Digital según los puntos (a) a (g) de la consigna AE4.

| **Punto** | **Contenido** | **Fuente en el repositorio** | **Versión o etiqueta** |
|---|---|---|---|
| (a) | Instrumentos 36 a 39 | `instrumentos/` (fuentes en Markdown; los documentos se generan para el Portafolio) | Versión de la carga |
| (b) | Actas de revisión y retrospectiva de las iteraciones 1 a 3 | `00-gestion/actas-revision-retrospectiva.md` | Rama principal |
| (c) | Plan de implantación y acta de cierre | `00-gestion/acta-cierre.md` y `05-entregas/portafolio-ae4/20261118_ActaCierre_Sanchez_v1.docx`; plan de implantación alojado en el Portafolio Digital | Acta de cierre de la AE4 sobre `v1.0.0+docs.1`; la consolidación de `2.0.0` es posterior y se registra en VI.1 y en ADR-118 |
| (d) | Corridas de la CI con resultado y fecha, constancia de la prueba del manual y verificación de `2.0.0` | Anexo III, A.III.9, y `01-relevamiento/evidencia/constancia-prueba-manual-tercero_20261117.docx`; verificación: VI.5 y Anexo I, A.I.10 | Corridas de `v1.0.0`, `v1.0.0+docs.1` y `v2.0.0` (XIII.1); constancia firmada sobre `v1.0.0+docs.1`, del 17/11/2026, sin repetición sobre `2.0.0` (VI.2); verificación del 12/12/2026 |
| (e) | Versiones sucesivas del informe | `05-entregas/20261002_InformeAE2_Sanchez_v1.docx`, `05-entregas/20261117_InformeAE4_Sanchez_v1.docx`, `05-entregas/20261202_InformeAE4_Sanchez_v6.docx` y el informe entregado (`AE4_Sanchez_Informe.pdf`) | `v1` de la AE2, `v1` y `v6` de la AE4 y versión de la carga |
| (f) | Devoluciones docentes y constancia de correcciones | `catedra/originales/DEV-AE2_14_2026_Sanchez.pdf` y `catedra/AE2/DEV-AE2_14_2026_Sanchez_SegundaRevision.pdf`; constancia: alojada en el Portafolio Digital | Devoluciones de la AE2 y constancia de la carga |
| (g) | Guion de la demostración y protocolo de contingencia (Instrumento 40) | `instrumentos/` (fuentes en Markdown; los documentos se generan para el Portafolio) | Versión de la carga |

*Tabla 66. Portafolio Digital. Fuente: elaboración propia sobre los puntos (a) a (g) de la consigna AE4.*

En el repositorio se conservan además el Libro de trabajo, en `03-requisitos/libro/` y en la planilla `CatalogoRequisitos`. Se conservan los instrumentos de la AE2 (24 en `00-gestion/`, 32 y 33 en `02-analisis/`, 27 y 34 en `03-requisitos/` y 35 en `src/`, con fuentes en `instrumentos/`). Se conservan también la evidencia de relevamiento y mediciones (`01-relevamiento/`, inventariada en A.I.10), las decisiones de arquitectura (`00-gestion/decisiones/` y Anexo III, A.III.1 a A.III.3) y el enlace al tablero de gestión (Anexo III, A.III.4).
