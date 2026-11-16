## XI.5 · Responsabilidad social y sostenibilidad

La contribución a la meta 8.2 y su mecanismo se desarrollan en I.4. Las Conclusiones valoran el resultado del indicador. La responsabilidad sobre código y datos de terceros introduce otra consideración: conocer los permisos antes de delegar reduce el riesgo de actuar bajo una configuración distinta de la prevista (I.1.5). RIGE hace visible la decisión y la declaración determinante antes de la acción; esa consulta conserva los límites de predicción estática definidos en III.4.

### XI.5.1 · Privacidad y seguridad por diseño

La configuración se trata en solo lectura, conforme a RNF-01. El contenido de las sustituciones `{env:}` y `{file:}` queda fuera de las respuestas y del almacén propio según RNF-04. Su representación registra tipo, origen, condición de definición y posición, con el contenido reservado fuera del contrato. Las pruebas controlan marcadores en las salidas y en los archivos de SQLite (VI.5).

La ausencia de conexiones salientes se verifica para el análisis por línea de comandos en Linux; su alcance y evidencia constan en VI.5 y en el Anexo I, A.I.11. El servidor web escucha solo en la dirección local y aplica los controles de RNF-09 (IX.3).

El tratamiento de los datos de la referente y su consentimiento se remiten a II.6.2 y al Anexo II, conforme a la Ley N.º 25.326.

### XI.5.2 · Accesibilidad y continuidad

Las pruebas automatizadas comprueban contraste de nivel AA en los tres temas, con relaciones mínimas de 4,5:1 para texto y 3:1 para bordes de controles. Se verifica la presencia de la regla de foco visible en la hoja de estilos. El color se acompaña de texto o símbolo. Por línea de comandos se respeta `NO_COLOR`, incluso definida con valor vacío. La navegación por teclado y la inspección visual en el navegador quedan sin acreditar.

La licencia MIT adoptada sostiene el acceso al código; su incorporación propia acompaña la publicación posterior a la aprobación del TIF. La atribución del código de OpenCode ya integra las copias de terceros (IX.4). La ejecución local prescinde de servidores propios y servicios remotos para resolver consultas; el costo energético permanece en el equipo que las ejecuta. La continuidad depende de readaptación y patrocinio, con los supuestos y límites de XI.1.

Sin patrocinio, RIGE conserva la resolución de OpenCode 1.18.25 y advierte la diferencia de versión mediante RF-05. Esa salida conservadora mantiene la oferta dentro de lo verificado y rechaza presentar una resolución de otra versión como válida. La ampliación a otra herramienta conserva el requisito de financiamiento y mantenimiento explícitos de XI.4.
