## XI.5 · Responsabilidad social y sostenibilidad

La contribución a la meta 8.2, sin acreditar al cierre, se desarrolla en I.4 y en VI.5. RIGE muestra la decisión de permiso y la declaración que la determina antes de que el agente actúe sobre código o datos de terceros, dentro de los límites de predicción estática de III.4.

### XI.5.1 · Privacidad y seguridad por diseño

Las sustituciones `{env:}` y `{file:}` se representan por tipo, origen, condición de definición y posición; su contenido permanece excluido de las respuestas y del almacén (RNF-04). En la línea de comandos, un valor escrito en forma literal se informa como cualquier otro valor declarado. `2.0.0` agrega en la web un aviso cuando el valor coincide con un patrón de credencial, a pedido de la referente (XI.4, Tabla 62). La lectura sin modificar la configuración ni el proyecto, la escritura limitada al almacén propio, la ausencia de conexiones salientes y los controles del servidor local se verifican en VI.5 (RNF-05 y RNF-09). Los controles se describen en IX.3. Los datos de la referente se tratan con su consentimiento, conforme a la normativa de datos personales (Ley N.º 25.326, 2000), documentada en II.6.2 y el Anexo II.

### XI.5.2 · Accesibilidad y continuidad

Las pruebas automatizadas comprueban contraste de nivel AA en los dos temas, claro y oscuro, con relaciones mínimas de 4,5:1 para texto y 3:1 para bordes de controles. Las pruebas de extremo a extremo recorren ocho flujos en el navegador, entre ellos atajos de teclado, el cambio de tema, una pantalla de 390 × 844 px sin desborde horizontal y el foco visible en los dos temas (VI.5). El color se acompaña de texto o símbolo. Las pruebas de regresión de la línea de comandos verifican `NO_COLOR`, incluso definida con valor vacío (Anexo I, A.I.10). La navegación completa por teclado y el uso con lector de pantalla quedan sin verificar.

En el plano energético, RIGE ejecuta sus consultas en la estación de trabajo, cuya potencia se supone entre 10 y 20 W (X.2; Anexo III, A.III.3); el consumo propio de RIGE queda sin medir. La arquitectura prescinde de servidores dedicados, de llamadas a modelos de lenguaje remotos (H1 descartada en XI.3) y de procesos residentes en segundo plano mientras el servidor web permanece cerrado.

La licencia MIT adoptada sostiene el acceso al código; su incorporación propia acompaña la publicación posterior a la aprobación del TIF. La atribución del código de OpenCode ya integra las copias de terceros; la de los componentes de la web se trata en IX.4.

La continuidad del mantenimiento ante la falta de patrocinio se sujeta a S-10 (XI.1.1). La licencia MIT habilita que terceros adopten o continúen el repositorio, mientras RIGE conserva la última versión soportada de OpenCode, advierte cualquier diferencia de versión y rechaza los resultados (RF-05).
