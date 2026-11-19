# Acta de cierre del proyecto

**Proyecto:** RIGE · Plataforma local para la resolución y explicación de la configuración efectiva y su procedencia en OpenCode 1.18.25  
**Autor:** Joaquín Sebastián Sánchez (DNI 45.452.416) — Proyecto individual  
**Asignatura:** Proyecto Final de Grado · Comisión A · Sede Posadas · Universidad de la Cuenca del Plata  
**Docente Titular:** PosDr. Darío Ezequiel Díaz  
**Fecha de cierre:** 17 de noviembre de 2026  

---

## 1. Identificación de la versión entregada

| Campo | Registro |
|---|---|
| Etiqueta de entrega | `v1.0.0+docs.1` (commit `4b014df`, 16/11/2026) |
| Versión de producto | RIGE `1.0.0` (código idéntico al de la etiqueta `v1.0.0`, commit `606fb04` del 13/11/2026) |
| Repositorio | <https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP> |
| Integración continua | Corrida exitosa n.º `43955620014` (`v1.0.0+docs.1`) y n.º `43504990440` (`v1.0.0`), sobre Ubuntu 26.04 y Windows |
| Suite de pruebas | 1665 aprobadas, 0 fallidas en `bun test` (`constancia-prueba-manual-tercero_20261117.docx`) |
| Prueba en máquina limpia | Realizada por Santiago Agustín Nuñez el 17/11/2026 (15:10–15:40), Windows 11 25H2, cuenta Estándar |

---

## 2. Cumplimiento del alcance y cierre de iteraciones

Se completaron las cuatro iteraciones previstas del desarrollo incremental:

| Hito / Iteración | Etiqueta y commit | Fecha | Resultado |
|---|---|---|---|
| Iteración 1 · Prototipo vertical | `v1` (`a57c26b`) | 15/10/2026 | Recorrido vertical completo de valor efectivo, procedencia, SQLite e interfaz web (`375` pruebas). |
| Iteración 2 · Permisos y CLI | `v2` (`be010cf`) | 30/10/2026 | Evaluación de permisos con reglas nativas, salida CLI estructurada y oráculo contra binario (`761` pruebas). |
| Iteración 3 · Vías y hallazgos | `v3` (`d8fa23e`) | 03/11/2026 | Descubrimiento de 8 vías, control de versión `1.18.25`, 6 causas de hallazgos en vivo (`1000` pruebas). |
| Iteración 4 · Estabilización y cierre | `v1.0.0` (`606fb04`) → `v1.0.0+docs.1` (`4b014df`) | 13–16/11/2026 | Estabilización final, mediciones RNF-05/RNF-07/E-01, manual de despliegue y acreditación con tercero (`1665` pruebas). |

El producto entregado satisface el **100 % de los 18 requisitos `Must` del MVP** (14 requisitos funcionales y 10 no funcionales comprometidos en total).

---

## 3. Plan de implantación y continuidad

- **Despliegue reproducible:** documentado paso a paso en `src/MANUAL.md` (entregado como `AE4_Sanchez_Manual.pdf`), sin requerir privilegios administrativos para Bun ni para la ejecución de RIGE, ni conexión a internet para el análisis.
- **Hoja de ruta y versionado posterior:** establecidos en el Instrumento 36 (`instrumentos/instrumento-36-hoja-ruta.md`) y en el apartado `XI.4` del informe, bajo esquema SemVer 2.0.0 (`MAYOR.MENOR.CORRECCIÓN`).
- **Propiedad intelectual:** criterios de resguardo y registro marcario diferido a la publicación abierta documentados en el Instrumento 38 (`instrumentos/instrumento-38-busqueda-marcaria.md`) y en el Capítulo VIII.

---

## 4. Registro de lecciones aprendidas

Por tratarse de un proyecto de autoría individual, no existen lecciones colectivas de un equipo; el registro completo se encuentra individualizado en el **Capítulo XII** del informe (`AE4_Sanchez_CapXII.pdf`) y en las **Actas de revisión y retrospectiva** (`00-gestion/actas-revision-retrospectiva.md`). En síntesis, al cierre se consolidan:

1. **Verificar contra el binario y con evidencia fechada:** no dar por válida ninguna salida ni cifra sin corrida trazable y archivo de respaldo (`XII.5`, `XII.8`, retrospectiva de iteración 3).
2. **Preregistrar las mediciones antes de ejecutarlas:** fijar criterios, tolerancias y muestras antes de correr la comparación para evitar sesgos posteriores (`XII.3`, retrospectiva de iteración 2).
3. **Probar en condiciones reales y por terceros:** repetir pruebas en rutas cortas/8.3 en Windows y validar el manual de despliegue con un usuario externo en máquina limpia (`XII.6`, `VI.2`).
4. **Sostenibilidad acotada y transparente:** no comprometer mantenimiento futuro sin financiamiento; declarar explícitamente la versión soportada (`OpenCode 1.18.25`) y rechazar ejecuciones fuera de versión (`RF-05`, `XII.8`).

---

## 5. Entregables de cierre (AE4)

- **Aula virtual (4 PDF):** `AE4_Sanchez_Informe.pdf`, `AE4_Sanchez_Manual.pdf`, `AE4_Sanchez_CapXII.pdf` (firmado) y `AE4_Sanchez_Bitacora.pdf`.
- **Repositorio GitHub:** rama `main` actualizada, etiqueta fija `v1.0.0+docs.1` (`4b014df`) y acceso de colaborador otorgado a la cátedra.
- **Portafolio Digital (subcarpeta `AE4`):** Instrumentos 36 a 40, Actas de revisión y retrospectiva, Libro de trabajo (`v2`), evidencia de CI y prueba en máquina limpia, devolución AE2 y presente Acta de cierre.

---

Joaquín Sebastián Sánchez  
Firma: ______________________________
