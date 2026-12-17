## II.2 · Instrumentos, dinámicas aplicadas y alcance

El relevamiento combina tres instrumentos, desarrollados en II.2.1 a II.2.3, con cuatro relevamientos complementarios. El relevamiento técnico estudia el código del tag 1.18.25 y escenarios controlados en un entorno limpio, con un directorio de usuario aislado, un proyecto vacío y sin plugins. Los escenarios parten de la guía del 21/09/2026 y se verifican del 13/10 al 14/11/2026; la Tabla A.I.1 registra 24 resultados con su estado de verificación, y las vías excluidas constan en II.2.4 (Anexo I, A.I.1). El contraste reúne soluciones publicadas y utilizables, con pruebas del 17/09 y corte del 01/10/2026 (Anexo I, A.I.2). La búsqueda complementaria de antecedentes de ruta absoluta, del 19/10/2026, recorre reportes completos de OpenCode (Anexo I, A.I.4), y el conteo de versiones del 01/10/2026 abarca las publicaciones y notas de OpenCode (II.3.4).

### II.2.1 · Instrumento 1 · Medición con agentes de la línea de base

La medición propia se ejecuta el 20 y el 21/10/2026 mediante el arnés. El agente modifica la configuración de OpenCode 1.18.25 dentro del proyecto a pedido del desarrollador y declara si termina el cambio. Se miden cambios y detección de defectos. Un contraste descriptivo repite los problemas M-1 a M-10 con el agente trabajando desde un directorio fuera del árbol del proyecto, con rutas absolutas en la instrucción (Anexo I, A.I.8).

La unidad es el problema: escenario, pedido, objetivo comprobable, guardas que se preservan y forma correcta de referencia. Cada problema tiene además una forma ingenua, es decir, una declaración plausible pero incorrecta. La forma ingenua comprueba el contraste y se siembra como defecto en la detección (Anexo I, A.I.8). La inclusión exige:

- C1: necesidad real de configuración.

- C2: fuente independiente del mecanismo.

- C3: reproducción nativa sin agente.

- C4: oráculo determinista.

- C5: pedido que omite el nombre del mecanismo.

La admisión nativa precede a la ejecución de los agentes; la composición del banco consta en el Anexo I, A.I.5. Ejecutan `build` y una variante de Charles, con `gpt-6.1-sol` y tres repeticiones por problema; el brazo base tiene documentación local y acceso web, sin hoja de referencia (Anexo I, A.I.6). La variante conserva la denegación de skills de la definición original de Charles y la adapta al laboratorio. El modelo `gpt-6-luna` se sustituye por `gpt-6.1-sol`, y las tres skills propias del equipo faltan en el laboratorio (Anexo I, Tabla A.I.7; Anexo III, D-08).

El oráculo ejecuta OpenCode sobre el estado final y contrasta objetivo y guardas; las reglas de corrección y el registro de cada ejecución constan en el Anexo I (A.I.7 y A.I.8). Se miden agentes porque la referente delega en ellos todo cambio de configuración. La falla medida corresponde así al procedimiento delegado, con independencia del desempeño de una persona. Se descarta el diseño manual con personas, y el tiempo humano queda como límite de la medición (Anexo III, D-08).

Los términos lectura principal y prerregistrada, exceso de alcance, brazo y ejecución ecológica se definen en el glosario del Anexo II, A.II.6.

### II.2.2 · Instrumento 2 · Relevamiento documental de incidencias

El criterio se registra antes del conteo y cubre el historial público completo de OpenCode, sin límite inferior de fecha: títulos que combinan `config` con `permission`, `override`, `merge` o `precedence`. En la consulta del 17/09/2026, las candidatas se abren entre el 28/11/2025 y el 16/09/2026 (nómina en el Anexo I, A.I.10). Se descarta clasificar el cuerpo completo por el volumen de revisión manual (Anexo III, D-11).

### II.2.3 · Instrumento 3 · Entrevista semiestructurada a la referente

Se entrevista a la referente, desarrolladora del equipo de Sistemas de EMSA. Se descarta el cuestionario colectivo porque el relato individual recoge la experiencia directa (Anexo III, D-10). Cada contacto consta con su fecha, canal y motivo.

- 29/08/2026 · presencial, unos 30 minutos: entrevista sobre la práctica del equipo y la maqueta v0 (Anexo I, A.I.3).

- 24/09/2026 · presencial, unos 30 minutos: seguimiento sobre episodios y consultas de configuración (Anexo I, A.I.3).

- 26/09/2026 · presencial, 35 minutos: validación de definiciones, entorno, límites, catálogo y dominio, con recorrido de la maqueta reformulada (Anexo II, A.II.1).

- 01/10/2026 · presencial: extensión del acta para obtener la conformidad sobre el catálogo de ese día, con siete requisitos nuevos o reformulados; la respalda la constancia v1 (Anexo II, A.II.1).

- 13/10/2026 · correo electrónico: entrega de la definición de Charles, con consentimiento de uso, para observar el agente de configuración del equipo (Anexo I, A.I.10).

- 15/10/2026 · presencial: segunda extensión para obtener la conformidad sobre once cambios posteriores, que la referente confirma sin correcciones. Firma la constancia v2, que ratifica las respuestas de las entrevistas y distingue práctica propia, episodios y estimaciones (Anexo I, A.I.3; Anexo II, A.II.1).

- 17/11/2026 · correo electrónico: consultas finales de validación sobre el catálogo, las fronteras, el caso observado en su equipo y la conformidad con `v1.0.0` (Anexo II, A.II.1).

El material aportado por la organización se reúne en el Anexo II, A.II.3.

### II.2.4 · Alcance y límites del relevamiento

Los límites principales provienen del diseño de la medición. Una sola persona diseña el banco y las referencias, administra la medición y desarrolla RIGE, sin instancia ciega independiente del diseño; la admisión nativa y el oráculo atenúan ese sesgo. La lectura principal se fija el 22/10/2026, después del dato, y la prerregistrada se informa junto a ella; ambas conservan la cobertura de cuatro de los cinco problemas (Anexo I, A.I.8). El banco se construye sobre mecanismos documentados: la familia de ruta absoluta se incluye conociendo la falla del agente, sin muestreo de la práctica, y por diseño cuatro de los cinco problemas con éxito declarado falso pertenecen a esa familia. El quinto, N-14, pertenece a la familia `list: deny` y muestra la ruta absoluta como mecanismo observado. Por tratarse de un banco definido, los resultados se informan sin intervalos de confianza.

La precisión de que RIGE evalúa la ruta de un archivo en forma relativa al proyecto, como OpenCode (criterio de aceptación 9 de RF-02), se acepta después de la línea de base; esta condición y la del banco son amenazas a la validez de la medición final (Anexo I, A.I.8). La medición usa una versión fija de la herramienta y un único modelo, compartido por `build` y la variante de Charles, con la sensibilidad a otro modelo pendiente (Anexo III, D-08). El contraste fuera del árbol conserva contenedor, arnés y modelo, por lo que persiste un posible efecto del laboratorio (Anexo I, A.I.8). Quedan fuera del diseño la persona receptora, el tiempo humano y el costo del retrabajo y de descubrir el cambio sin efecto (Anexo III, D-08).

En las incidencias, la selección por título y el codificador único producen subcobertura: el corpus es un piso de ocurrencia, con la prevalencia sin estimar (Anexo I, A.I.4). La entrevista cuenta con una única informante, un registro retrospectivo sin grabación y la pregunta 4 cerrada. La constancia se redacta el 15/10/2026, un día después de la reorientación, con los registros previos y la memoria del autor, y la referente la firma. El diseño excluye observar el trabajo y la configuración del equipo, de modo que quedan fuera los demás integrantes, su historial y sus trazas (Anexo I, A.I.3).

La cobertura técnica incluye el directorio administrado accesible y excluye la configuración remota, las preferencias gestionadas de macOS, los archivos administrados con privilegios elevados y las modificaciones por plugins (Anexo I, A.I.1). El relevamiento de soluciones tiene corte documental al 01/10/2026, sin exhaustividad (Anexo I, A.I.2), y faltan datos sectoriales propios de adopción agéntica en el Nordeste argentino. Quedan pendientes los contactos con los autores de las incidencias y con los desarrolladores de OpenCode.
