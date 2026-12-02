## XI.5 · Responsabilidad social y sostenibilidad

La contribución a la meta 8.2, sin acreditar al cierre, se desarrolla en I.4 y en VI.5. RIGE muestra la decisión de permiso y la declaración que la determina antes de que el agente actúe sobre código o datos de terceros, dentro de los límites de predicción estática de III.4.

### XI.5.1 · Privacidad y seguridad por diseño

Las sustituciones `{env:}` y `{file:}` se representan por tipo, origen, condición de definición y posición; su contenido permanece excluido de las respuestas y del almacén (RNF-04). En `v1.0.0`, un valor escrito en forma literal en una declaración se informa y se conserva como cualquier otro valor declarado. Ante el pedido de la referente por correo del 17/11/2026, la hoja de ruta incorpora para `v1.x` un aviso cuando un literal cumple un criterio de detección de credencial y conserva el valor visible (XI.4; Anexo II, A.II.1). La operación de solo lectura, la ausencia de conexiones salientes y los controles del servidor local se verifican en VI.5; los controles se describen en IX.3. Los datos de la referente se tratan con su consentimiento, conforme a la normativa de datos personales (Ley N.º 25.326, 2000), documentada en II.6.2 y el Anexo II.

### XI.5.2 · Accesibilidad y continuidad

Las pruebas unitarias automatizadas de estilos de la interfaz web comprueban contraste de nivel AA en los tres temas, con relaciones mínimas de 4,5:1 para texto y 3:1 para bordes de controles. Se verifica la presencia de la regla de foco visible en la hoja de estilos. El color se acompaña de texto o símbolo. Las pruebas de regresión de la línea de comandos verifican `NO_COLOR`, incluso definida con valor vacío (Anexo I, A.I.10). La navegación por teclado y la inspección visual en el navegador quedan sin acreditar y se incorporan como condición de cierre en el rediseño previsto para `v1.x` (XI.4).

En el plano energético, RIGE ejecuta sus consultas en forma local sobre la estación de trabajo, con un consumo estimado de 10 a 20 W (Anexo III, A.III.3). La arquitectura prescinde de servidores dedicados, de llamadas a modelos de lenguaje remotos (H1 descartada en XI.3) y de procesos residentes en segundo plano mientras el servidor web permanece cerrado.

La licencia MIT adoptada sostiene el acceso al código; su incorporación propia acompaña la publicación posterior a la aprobación del TIF. La atribución del código de OpenCode ya integra las copias de terceros (IX.4).

La continuidad del mantenimiento ante la falta de patrocinio se sujeta a S-10 (XI.1.1). La licencia MIT habilita que terceros adopten o continúen el repositorio, mientras RIGE conserva la última versión soportada de OpenCode, advierte cualquier diferencia de versión y rechaza los resultados (RF-05).
