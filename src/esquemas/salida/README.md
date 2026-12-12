# Salida de RIGE · esquema 2

Contratos JSON Schema draft 2020-12: `valores.json`, `permiso.json`, `reglas.json`,
`agentes.json`, `entradas.json`, `hallazgos.json`, `comparacion.json`,
`proyectos-recientes.json`, `historial-proyecto.json`, `estado.json`, `error.json`,
`advertencia.json`, `tiempos.json`, `estado-esquema.json` (respuesta de `rige esquema`),
`version.json` (respuesta de `rige --version`) y `servidor.json` (mensaje inicial de
`rige servir`). Cada objeto raiz exige `esquema: 2`.
Los objetos de estructura fija rechazan campos extra; los diccionarios de
reglas y valores JSON admiten nombres libres con contenido tipado.

Estos esquemas son la fuente de verdad de los tipos publicos. El comando
`bun herramientas/tipos-salida.ts` genera `paquetes/contratos/salidas.ts` y
`paquetes/contratos/http.ts` (desde `esquemas/http/*.json`) y
`paquetes/contratos/esquemas-salida.ts` (los esquemas con un `$id` propio, que
OpenAPI publica en `components`); una prueba exige
que los archivos versionados coincidan con la generacion. No se editan a mano.

`pruebas/utilidades/validar-esquema.ts` valida el subconjunto utilizado sin
dependencias y lanza ante keywords desconocidas. `$ref` solo admite punteros
locales al mismo documento. `explicacion` en permisos es `null` sin
`--explicar` y una lista de textos al solicitarla. El listado de agentes
declara sus eliminaciones y si es incompleto por vias no observadas.

`advertencia.json` describe cada linea del canal de error con codigo de salida
0 cuando la version instalada no es determinable (ADR-102). Contiene
`advertencia: { codigo, mensaje }`. Los codigos y sus textos tambien figuran
en `declaraciones` y `reglas` de la respuesta de valores, permiso o agentes;
esos contratos conservan su estructura y version.

En `declaraciones`, el codigo de motivo sigue inmediatamente a
`version-no-determinada` y es su causa: `ejecutable-no-encontrado`,
`paquete-no-encontrado` o `paquete-ilegible`. Las dos lineas de advertencia
de la CLI conservan ese orden: primero la version no determinada y despues
su causa. Los codigos no cambian.
