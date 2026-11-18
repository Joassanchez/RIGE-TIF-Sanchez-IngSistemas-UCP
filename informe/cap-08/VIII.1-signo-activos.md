## VIII.1 · Signo y activos a proteger

«RIGE» es la sigla de «Resolución e Inspección de Gobernanza Efectiva». Se elige una marca denominativa, formada solo por la palabra, en cualquier grafía. La protección se centra en el nombre con el que se busca, se instala y se invoca la herramienta mediante el comando y el repositorio. La elección conserva la independencia de la tipografía; el proyecto carece de un logotipo diseñado.

La Tabla 48 distingue los activos propios, el código incorporado de terceros y los materiales sujetos a reserva. La forma de protección responde al uso de cada activo en `v1.0.0+docs.1` y a la publicación prevista en el modelo de negocio (IV.1).

| Activo | Forma de protección | Organismo o instrumento | ¿Se tramita? |
|---|---|---|---|
| Marca «RIGE» | Registro marcario (Ley N.º 22.362) | Instituto Nacional de la Propiedad Industrial (INPI) | Más adelante: solicitud en las clases 9 y 42 al publicar el repositorio tras la aprobación del TIF, junto con la licencia propia. El trámite arancelado se difiere a esa publicación. |
| Código fuente, esquemas y documentación (README y manual) | Derecho de autor, que comprende los programas de computación (Ley N.º 11.723) | Dirección Nacional del Derecho de Autor (DNDA); protección desde la creación | Se prescinde del depósito. La autoría y la fecha constan en el historial con la identidad del autor (VI.4; Anexo III, A.III.4). La publicación con licencia MIT, sin explotación comercial, es la forma elegida de distribución (IV.1). |
| Escenarios de prueba, manifiesto y referencias capturadas del binario | Derecho de autor sobre la selección y disposición de los escenarios sintéticos y el manifiesto de aceptación (Ley N.º 11.723) | Dirección Nacional del Derecho de Autor (DNDA) | Se prescinde del depósito separado; la compilación se publica con el código bajo la misma licencia. Las salidas capturadas del binario de OpenCode son datos de referencia generados por un tercero y quedan excluidas de la obra propia. |
| Base de datos propia | Protección del esquema como parte del código (Ley N.º 11.723) | Dirección Nacional del Derecho de Autor (DNDA) | Se prescinde de un depósito separado. El almacén SQLite guarda las resoluciones de los proyectos en el equipo de cada usuario; su esquema integra el código (IX.2). La distribución excluye una base del proyecto con datos. |
| Código incorporado de OpenCode | Activo de terceros bajo licencia MIT | Licencia, aviso de copyright y procedencia conservados (RNF-10) | Se excluye del trámite como activo propio; la licencia se transcribe en el Anexo II, A.II.5. Sus avisos se conservan en `vendor/`; los archivos generales `LICENSE` y `NOTICE` faltan en `v1.0.0` y se agregan al publicar (IX.4). |
| Nombres de dominio `rige.com.ar` y `rige.ar` | Registro del dominio | NIC Argentina | Se prescinde del registro: la distribución se realiza desde el repositorio (VII.4). La disponibilidad consta en VIII.4. |
| Información confidencial | Protección de información secreta con valor comercial (Ley N.º 24.766) | Confidencialidad y acuerdos | RIGE carece de secretos comerciales porque el código se publica con licencia abierta. Durante el período, el acceso al repositorio es restringido: es privado, con el docente como colaborador (IV.1). Las credenciales incorporadas por sustitución quedan protegidas de la exposición conforme a RNF-04, mientras los valores literales permanecen visibles en `v1.0.0` (XI.5.1). |

*Tabla 48. Activos, instrumentos de protección y decisión de trámite. Fuente: elaboración propia sobre las leyes N.º 11.723, 22.362 y 24.766 y la documentación del proyecto.*

La licencia abierta ejerce el derecho de autor mediante una autorización que otorga su titular, quien conserva ese derecho. MIT autoriza a terceros a usar, copiar, modificar y redistribuir el código, incluso con fines comerciales, con el aviso de autoría y sin garantía. La licencia MIT propia se incorpora al publicar (IV.1; IX.4; Anexo III, D-31).

El material entregado por la referente con consentimiento de uso, como la definición de Charles, se conserva fuera del repositorio (II.1). La referente autoriza la publicación de su nombre y rol (constancia conjunta). El tratamiento de datos personales bajo la Ley N.º 25.326 se documenta en II.6.2 y el Anexo II, A.II.4.

Los programas de computación quedan excluidos de las invenciones (Ley N.º 24.481, art. 6, inc. c). El software se protege por derecho de autor y el nombre, mediante el registro marcario.
