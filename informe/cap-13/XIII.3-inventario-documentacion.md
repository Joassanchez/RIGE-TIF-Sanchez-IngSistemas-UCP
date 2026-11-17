## XIII.3 · Inventario de la documentación y del cierre

Los cuatro PDF de carga tienen nombres fijos. El informe y el Capítulo XII corresponden a la versión de la carga, con sus fuentes en la rama principal; la bitácora se mantiene fuera de Git. El manual reproduce el archivo de la etiqueta de entrega. La Tabla 60 distingue esos destinos del repositorio y del Portafolio Digital.

| Elemento | Fuente en el repositorio | Entrega | Versión o etiqueta |
|---|---|---|---|
| Informe final, trece capítulos, resumen, conclusiones, bibliografía y anexos | `informe/` y `00-gestion/anexo-III.md` (A.III.1 a A.III.5) | `AE4_Sanchez_Informe.pdf` | Versión de la carga; fuente en la rama principal |
| Manual de despliegue | `src/MANUAL.md` | `AE4_Sanchez_Manual.pdf` | `v1.0.0+docs.1` |
| Capítulo XII, individual y firmado | `informe/cap-12/` | `AE4_Sanchez_CapXII.pdf` | Versión de la carga |
| Bitácora individual | `00-gestion/bitacora.md`, fuera de Git | `AE4_Sanchez_Bitacora.pdf` | Versión de la carga individual |
| Libro de trabajo | `03-requisitos/libro/` | Planilla del catálogo de requisitos, nombre de la exportación no registrado | Versión de la carga |
| Instrumento 24 de la AE2 | `instrumentos/instrumento-24-presupuesto-horas.md` | `00-gestion/20261016_Instrumento24_Sanchez_v2.docx` | Entregado en la AE2, v2 |
| Instrumentos 32 y 33 de la AE2 | `instrumentos/instrumento-32-lienzo.md`, `instrumentos/instrumento-33-rivalidad.md` | `02-analisis/20261002_Instrumento32_Sanchez_v3.docx`; `02-analisis/20261016_Instrumento33_Sanchez_v1.docx` | Entregados en la AE2, v3 y v1 |
| Instrumentos 27 y 34 de la AE2 | `instrumentos/instrumento-27-delimitacion.md`, `instrumentos/instrumento-34-recursos.md` | `03-requisitos/20261002_Instrumento27_Sanchez_v1.docx`; `03-requisitos/20261016_Instrumento34_Sanchez_v1.docx` | Entregados en la AE2, v1 |
| Instrumento 35 de la AE2, ficha del prototipo `v1` | `instrumentos/instrumento-35-ficha-v1.md` | `src/20261015_Instrumento35_Sanchez_v1.docx`; `src/20261015_Instrumento35_Sanchez_v2.docx` | Entregados en la AE2, v1 y v2 |
| Instrumentos 36 a 40 de la AE4 | `instrumentos/` | Portafolio Digital, puntos (a) y (g) | Versión de la carga |
| Evidencia del CI | Anexo III, A.III.9 | Portafolio Digital, punto (d) | Corridas de `v1.0.0` y `v1.0.0+docs.1` |
| Constancia de la prueba del manual | `00-gestion/constancia-prueba-manual.md` | Portafolio Digital, punto (d) | Sobre `v1.0.0+docs.1`; pendiente de ejecución por un tercero (VI.2) |
| Actas de revisión y retrospectiva | `00-gestion/actas-revision-retrospectiva.md` | Portafolio Digital, punto (b) | Rama principal |
| Plan de implantación y acta de cierre | Portafolio | Portafolio Digital, punto (c) | Versión de la carga |
| Versiones sucesivas del informe | `05-entregas/20261002_InformeAE2_Sanchez_v1.docx` | Portafolio Digital, punto (e) | Entrega anterior de la AE2, v1 |
| Devoluciones docentes y constancia de correcciones | `catedra/originales/DEV-AE2_14_2026_Sanchez.pdf`, `catedra/AE2/DEV-AE2_14_2026_Sanchez_SegundaRevision.pdf`; constancia de correcciones en el Portafolio | Portafolio Digital, punto (f) | Devoluciones de la AE2 y constancia de la carga |
| Evidencia del relevamiento, línea de base y medición | `01-relevamiento/`; ubicaciones en el registro de la evidencia del Anexo I, A.I.11 | Repositorio y capturas de gran tamaño para el Portafolio Digital | Versiones y fechas identificadas en A.I.11 |
| Decisiones de arquitectura y diseño | `04-diseno/README.md`, `00-gestion/decisiones/` | Repositorio | Rama principal |
| Tablero de gestión | Enlace del Anexo III, A.III.4 | Tablero en línea | Estado de la entrega |

*Tabla 60. Inventario de la documentación y del cierre. Fuente: elaboración propia sobre las fuentes y los destinos de la consigna AE4.*

Los documentos `.docx` de los instrumentos 24, 27 y 32 a 35 son los entregados en la AE2; sus fuentes vigentes se conservan en `instrumentos/`.

Los resultados de pruebas y el estado de RNF-06 constan en VI.5; la prueba del manual por un tercero, en VI.2. Las mediciones se registran en A.I.11, y la medición final se interpreta en las Conclusiones. El alcance comprometido frente al entregado se contrasta en VI.1 y VI.5. El cuadro de texto de la carga consigna el enlace al repositorio, la etiqueta y su commit, la última corrida del CI, el tablero, el Portafolio, el protocolo de contingencia y la declaración de IA.
