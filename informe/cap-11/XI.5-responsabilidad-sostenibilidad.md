## XI.5 · Responsabilidad social y sostenibilidad

La contribución a la meta 8.2 queda sin acreditar al cierre (I.4; Conclusiones). RIGE muestra la decisión de permiso y la declaración que la determina antes de que el agente actúe sobre código o datos de terceros.

### XI.5.1 · Responsabilidad social

Una herramienta que informa permisos asume el riesgo de transmitir una seguridad falsa. RIGE lo acota con cuatro decisiones. Ante otra versión de OpenCode advierte y retira la validez de sus resultados (RF-05). Declara los límites de la predicción estática (III.4) y responde sin ejecutar la acción ni OpenCode (VI.5). Cada decisión muestra la declaración que la determina, y el usuario la verifica en su propia configuración. El falso positivo conocido de `2.0.0`, en el hallazgo de subagente sin uso, consta en la hoja de ruta (XI.4).

La privacidad se resuelve en el diseño. Las sustituciones `{env:}` y `{file:}` se representan por tipo, origen y posición, sin su contenido; RIGE lee sin modificar la configuración, escribe solo en su almacén y prescinde de conexiones salientes. Un valor escrito en forma literal se informa como cualquier otro, con un aviso en la web cuando coincide con un patrón de credencial. Las verificaciones constan en VI.5 (RNF-04, RNF-05 y RNF-09), los controles del servidor local en IX.3 y el riesgo de los valores literales guardados en VI.6. Los datos de la referente se tratan con su consentimiento, conforme a la Ley N.º 25.326 (2000), según II.5.2 (Tabla 11) y el Anexo II, A.II.4.

Las pruebas automatizadas comprueban contraste de nivel AA en los dos temas, claro y oscuro, con relaciones mínimas de 4,5:1 para texto y 3:1 para bordes de controles. Las pruebas de extremo a extremo recorren ocho flujos en el navegador, entre ellos atajos de teclado, el cambio de tema, una pantalla de 390 × 844 px sin desborde horizontal y el foco visible en los dos temas (VI.5). El color se acompaña de texto o símbolo. Las pruebas de regresión de la línea de comandos verifican `NO_COLOR`, incluso definida con valor vacío (Anexo I, A.I.10). La navegación completa por teclado y el uso con lector de pantalla quedan sin verificar.

### XI.5.2 · Sostenibilidad

En el plano energético, RIGE ejecuta sus consultas en la estación de trabajo, con una potencia supuesta de 10 a 20 W (X.2; Anexo III, A.III.2); el consumo propio de RIGE queda sin medir. La arquitectura prescinde de servidores dedicados, de llamadas a modelos de lenguaje remotos (H1 descartada en XI.3) y de procesos residentes en segundo plano mientras el servidor web permanece cerrado.

Ante la falta de patrocinio rige S-11 (XI.1.1): RIGE conserva la última versión soportada de OpenCode y rechaza los resultados ante otra (RF-05). La licencia MIT del código, con la atribución de terceros de VIII.1 e IX.4, habilita que otros lo adopten o lo continúen.
