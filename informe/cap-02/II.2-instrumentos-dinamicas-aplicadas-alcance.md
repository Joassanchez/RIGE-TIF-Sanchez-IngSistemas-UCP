## II.2 · Instrumentos, dinámicas aplicadas y alcance

Los tres instrumentos de II.2.1 a II.2.3 se complementan con los relevamientos siguientes.

- Relevamiento técnico: código del tag 1.18.25 y escenarios controlados en un entorno limpio, con un directorio de usuario aislado, un proyecto vacío y sin plugins. Los escenarios parten de la guía del 21/09/2026 y se verifican del 13/10 al 14/11/2026. La ejecución del 13/10/2026 corrige la lectura anterior sobre las reglas que rigen a un subagente. La Tabla A.I.4 registra 23 resultados, dos de ellos pendientes. Quedan fuera la configuración remota y el efecto de los plugins, entre otras vías delimitadas en II.2.4 (Anexo I, A.I.3).

- Contraste: soluciones publicadas y utilizables; pruebas del 17/09 y corte del 01/10/2026 (Anexo I, A.I.4).

- Antecedentes de ruta absoluta: búsqueda complementaria del 19/10/2026 sobre reportes completos de OpenCode (Anexo I, A.I.6).

- Versiones: conteo del 01/10/2026 sobre publicaciones y notas de OpenCode (II.3.4).

### II.2.1 · Instrumento 1 · Medición con agentes de la línea de base

La medición propia se ejecuta el 20 y el 21/10/2026 mediante el arnés. El agente modifica la configuración de OpenCode 1.18.25 dentro del proyecto a pedido del desarrollador y declara si termina el cambio. Se miden cambios y detección de defectos. Un contraste descriptivo repite los problemas M-1 a M-10 con el agente trabajando desde un directorio fuera del árbol del proyecto, con rutas absolutas en la instrucción (Anexo I, A.I.8).

La unidad es el problema: escenario, pedido, objetivo comprobable, guardas que se preservan y forma correcta de referencia. Cada problema tiene además una forma ingenua, es decir, una declaración plausible pero incorrecta. La forma ingenua comprueba el contraste y se siembra como defecto en la detección (Anexo I, A.I.8). La inclusión exige:

- C1: necesidad real de configuración.

- C2: fuente independiente del mecanismo.

- C3: reproducción nativa sin agente.

- C4: oráculo determinista.

- C5: pedido que omite el nombre del mecanismo.

La admisión nativa precede a la ejecución de los agentes; la composición del banco consta en el Anexo I, A.I.1. Ejecutan `build` y una variante de Charles, con `gpt-6.1-sol` y tres repeticiones por problema; el brazo base tiene documentación local y acceso web, sin hoja de referencia (Anexo I, A.I.2). La variante conserva la denegación de skills de la definición original de Charles y la adapta al laboratorio. El modelo `gpt-6-luna` se sustituye por `gpt-6.1-sol`, y las tres skills propias del equipo faltan en el laboratorio (Anexo III, D-41).

El oráculo ejecuta OpenCode sobre el estado final y contrasta objetivo y guardas; las reglas de corrección y el registro de cada ejecución constan en el Anexo I (A.I.7 y A.I.8). Se miden agentes porque la referente delega en ellos todo cambio de configuración. La falla medida corresponde así al procedimiento delegado, con independencia del desempeño de una persona. Se descarta el diseño manual con personas, y el tiempo humano queda como límite de la medición (Anexo III, D-41).

Los términos lectura principal y prerregistrada, exceso de alcance, brazo y ejecución ecológica se definen en el glosario del Anexo II, A.II.6.

### II.2.2 · Instrumento 2 · Relevamiento documental de incidencias

El criterio se registra antes del conteo y cubre el historial público completo de OpenCode, sin límite inferior de fecha: títulos que combinan `config` con `permission`, `override`, `merge` o `precedence`. En la consulta del 17/09/2026, las candidatas se abren entre el 28/11/2025 y el 16/09/2026 (nómina en el Anexo I, A.I.10). Se descarta clasificar el cuerpo completo por el volumen de revisión manual (Anexo III, D-13).

### II.2.3 · Instrumento 3 · Entrevista semiestructurada a la referente

Se entrevista a Valeria Areco, desarrolladora del equipo de Sistemas de EMSA. Se descarta el cuestionario colectivo porque el relato individual recoge la experiencia directa (Anexo III, D-01).

- 29/08/2026: entrevista presencial, unos 30 minutos, sobre la práctica del equipo y la maqueta v0.

- 24/09/2026: seguimiento presencial, unos 30 minutos, sobre episodios y consultas de configuración.

- 26/09/2026: validación presencial, 35 minutos, sobre definiciones, entorno, límites, catálogo y dominio, con recorrido de la maqueta reformulada (Anexo II, A.II.1).

- 01/10/2026: extensión presencial del acta, para obtener la conformidad sobre el catálogo de ese día, con siete requisitos nuevos o reformulados; la respalda la constancia v1 (Anexo II, A.II.1).

- 15/10/2026: segunda extensión presencial, para obtener la conformidad sobre once cambios posteriores, que la referente confirma sin correcciones en la constancia v2 (Anexo II, A.II.1).

La constancia v2, firmada el 15/10/2026, ratifica las respuestas y distingue práctica propia, episodios y estimaciones (Anexo I, A.I.5). El 17/11/2026 responde por correo electrónico las consultas finales de validación sobre el catálogo, las fronteras y el caso observado en su equipo (Anexo II, A.II.1).

### II.2.4 · Alcance y límites del relevamiento

- Sesgo del diseñador: una persona diseña banco y referencias, administra la medición y desarrolla RIGE, sin instancia ciega independiente del diseño. Admisión nativa y oráculo atenúan el sesgo. La lectura principal se fija el 22/10/2026, después del dato, y la prerregistrada se informa junto a ella. Ambas lecturas conservan la cobertura de cuatro de los cinco problemas (Anexo I, A.I.8).

- Banco construido sobre mecanismos documentados: la familia de ruta absoluta se incluye conociendo la falla del agente, sin muestreo de la práctica. Por diseño, cuatro de los cinco problemas con éxito declarado falso pertenecen a esa familia. El quinto, N-14, pertenece a la familia `list: deny` y muestra la ruta absoluta como mecanismo observado. Los resultados se informan sin intervalos de confianza por tratarse de un banco definido.

- Criterio posterior a la medición: la precisión de que RIGE evalúa la ruta de un archivo en forma relativa al proyecto, como OpenCode (criterio de aceptación 9 de RF-02), se acepta después de la línea de base. Esta condición y la del banco son amenazas a la validez de la medición final (Anexo I, A.I.8).

- Herramienta y modelo: una versión fija y un único modelo compartido por `build` y la variante de Charles; sensibilidad a otro modelo pendiente (Anexo III, D-41).

- Contraste fuera del árbol: conserva contenedor, arnés y modelo; persiste un posible efecto del laboratorio (Anexo I, A.I.8).

- Sujeto humano: quedan fuera la persona receptora, el tiempo humano y el costo del retrabajo y de descubrir el cambio sin efecto (Anexo III, D-41).

- Incidencias: título y codificador único producen subcobertura; el corpus es un piso de ocurrencia, con prevalencia sin estimar (Anexo I, A.I.6).

- Entrevista: única informante, registro retrospectivo sin grabación y pregunta 4 cerrada. La constancia se redacta el 15/10/2026, un día después de la reorientación, con los registros previos y la memoria del autor, y la referente la firma. El diseño excluye observar el trabajo y la configuración del equipo; quedan fuera los demás integrantes, su historial y sus trazas (Anexo I, A.I.5).

- Cobertura técnica: incluye el directorio administrado accesible y excluye configuración remota, preferencias gestionadas de macOS, archivos administrados con privilegios elevados y modificaciones por plugins (Anexo I, A.I.3).

- Soluciones: corte documental al 01/10/2026, sin exhaustividad (Anexo I, A.I.4).

- Cobertura regional: faltan datos sectoriales propios de adopción agéntica en el Nordeste argentino.

- Contactos pendientes: autores de las incidencias y desarrolladores de OpenCode.
