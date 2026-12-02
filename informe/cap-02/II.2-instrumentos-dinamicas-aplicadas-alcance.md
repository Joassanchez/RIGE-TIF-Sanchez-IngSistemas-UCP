## II.2 · Instrumentos, dinámicas aplicadas y alcance

- Relevamiento técnico: código del tag 1.18.25 y escenarios controlados; guía del 21/09/2026, corrección de subagentes del 13/10/2026 (Anexo I, A.I.3).

- Contraste: soluciones publicadas y utilizables; pruebas del 17/09 y corte del 01/10/2026 (Anexo I, A.I.4).

- Antecedentes de ruta absoluta: búsqueda complementaria del 19/10/2026 sobre reportes completos de OpenCode (Anexo I, A.I.6).

- Versiones: conteo del 01/10/2026 sobre publicaciones y notas de OpenCode (II.3.4).

### II.2.1 · Instrumento 1 · Medición con agentes de la línea de base

La medición propia se ejecuta el 20 y el 21/10/2026 mediante el arnés. El agente modifica la configuración de OpenCode 1.18.25 dentro del proyecto a pedido del desarrollador y declara si termina el cambio (Anexo I, A.I.8). Se miden cambios y detección de defectos, con un contraste descriptivo fuera del árbol del proyecto (Anexo I, A.I.8).

La unidad es el problema: escenario, pedido, objetivo comprobable, guardas que se preservan y forma correcta de referencia. Una forma ingenua comprueba el contraste. La inclusión exige:

- C1: necesidad real de configuración.

- C2: fuente independiente del mecanismo.

- C3: reproducción nativa sin agente.

- C4: oráculo determinista.

- C5: pedido que omite el nombre del mecanismo.

La admisión nativa precede a la ejecución de los agentes; la composición del banco consta en I.3.2, Tabla 4. Los ejecutores son `build` y una variante declarada de Charles, con `gpt-6.1-sol` y tres repeticiones por problema. El brazo base tiene documentación local de OpenCode 1.18.25 y acceso web, sin hoja de referencia; las adaptaciones de Charles constan en el Anexo III, D-41.

El oráculo ejecuta OpenCode sobre el estado final y contrasta objetivo y guardas; el colateral se define en A.I.7. Credencial, `webfetch`, trazas y correcciones del análisis constan en A.I.8. Se eligen agentes por la delegación acreditada; se descarta medir personas porque corresponde al procedimiento manual (Anexo III, D-41).

Los términos lectura principal y prerregistrada, exceso de alcance, brazo y ejecución ecológica se definen en el glosario del Anexo II, A.II.6.

### II.2.2 · Instrumento 2 · Relevamiento documental de incidencias

La consulta del 17/09/2026 cubre aperturas del 28/11/2025 al 16/09/2026. El criterio se registra antes del conteo: títulos de todo el historial público de OpenCode que combinan `config` con `permission`, `override`, `merge` o `precedence` (Anexo I, A.I.6). Se descarta clasificar el cuerpo completo por el volumen de revisión manual (Anexo III, D-13).

### II.2.3 · Instrumento 3 · Entrevista semiestructurada a la referente

Se entrevista a Valeria Areco, desarrolladora del equipo de Sistemas de EMSA. Se descarta el cuestionario colectivo porque el relato individual recoge la experiencia directa (Anexo III, D-01).

- 29/08/2026: entrevista presencial, unos 30 minutos, sobre la práctica del equipo y la maqueta v0.

- 24/09/2026: seguimiento presencial, unos 30 minutos, sobre episodios y consultas de configuración.

- 26/09/2026: validación presencial, 35 minutos, sobre definiciones, entorno, límites, catálogo y dominio, con recorrido de la maqueta reformulada (Anexo II, A.II.1).

La constancia v2, firmada el 15/10/2026, ratifica las respuestas y distingue práctica propia, episodios y estimaciones (Anexo I, A.I.5). El 17/11/2026 responde por correo electrónico las consultas finales de validación sobre el catálogo, las fronteras y el caso observado en su equipo (Anexo II, A.II.1).

### II.2.4 · Alcance y límites del relevamiento

- Sesgo del diseñador: una persona diseña banco y referencias, administra la medición y desarrolla RIGE, sin instancia ciega independiente del diseño. Admisión nativa y oráculo atenúan el sesgo; las decisiones posteriores conservan la lectura anterior (Anexo I, A.I.8).

- Banco construido sobre mecanismos documentados: incluye la familia de ruta absoluta conociendo la falla del agente, sin muestreo de la práctica (I.3.2). Se informan resultados sin intervalos de confianza por tratarse de un banco definido. Cuatro de los cinco problemas con éxito declarado falso pertenecen a esa familia; además, la precisión de RF-02 CA-9 se acepta después de la línea de base. Ambas condiciones constituyen amenazas a la validez de la medición final (Anexo I, A.I.8).

- Herramienta y modelo: una versión fija y un único modelo compartido por `build` y la variante de Charles; sensibilidad a otro modelo pendiente (Anexo III, D-41).

- Contraste fuera del árbol: conserva contenedor, arnés y modelo; persiste un posible efecto del laboratorio (Anexo I, A.I.8).

- Incidencias: título y codificador único producen subcobertura; el corpus es un piso de ocurrencia, con prevalencia sin estimar (Anexo I, A.I.6).

- Entrevista: única informante, registro retrospectivo sin grabación y pregunta 4 cerrada. Quedan fuera los demás integrantes, configuraciones, historial y trazas del equipo (Anexo I, A.I.5).

- Cobertura técnica: incluye el directorio administrado accesible y excluye configuración remota, preferencias gestionadas de macOS, archivos administrados con privilegios elevados y modificaciones por plugins (Anexo I, A.I.3).

- Soluciones: corte documental al 01/10/2026, sin exhaustividad (Anexo I, A.I.4).

- Sujeto humano: quedan fuera la persona receptora, el tiempo humano y el costo del retrabajo y de descubrir el cambio sin efecto (Anexo III, D-41).

- Cobertura regional: faltan datos sectoriales propios de adopción agéntica en el Nordeste argentino.

- Observación directa: el diseño excluye observar el trabajo y la configuración del equipo (Anexo I, A.I.5).

- Contactos pendientes: autores de las incidencias y desarrolladores de OpenCode.
