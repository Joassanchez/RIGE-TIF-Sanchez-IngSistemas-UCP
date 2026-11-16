# Ensayo del manual de despliegue sobre `v1.0.0` (16/11/2026)

**Qué es:** ensayo previo a la prueba por un tercero (V.2). Lo ejecuta el ingeniero (Claude Code, `claude-opus-5-5`) siguiendo solo `src/MANUAL.md` de la etiqueta `v1.0.0` (`606fb04`). **No sustituye la prueba por una persona ajena al desarrollo.** Su objetivo es detectar fallas del manual antes de esa prueba.

## Entornos

| Entorno | Detalle | Límite |
|---|---|---|
| Ubuntu 26.04 | Contenedor `ubuntu:26.04` limpio. Requisitos del §2 (`curl`, `unzip`, `git`) instalados como administrador; todo lo demás (Bun 1.3.14 con el instalador oficial, clonado, instalación, ejecución y pruebas) como usuario `probador`, **sin sudo ni privilegios** | Clonado desde un `git bundle` de la etiqueta, porque el repositorio es privado y el contenedor no tiene credenciales |
| Windows 11 | Equipo del autor, clon nuevo desde GitHub en una carpeta nueva, PowerShell | Bun 1.3.14 y Git ya instalados: el §2 no se prueba; cuenta del autor, no una cuenta común |

## Resultados por sección del manual

| Sección | Ubuntu 26.04 (cuenta sin privilegios) | Windows 11 |
|---|---|---|
| §2 Requisitos | Bun 1.3.14, Git 2.53.0, SQLite 3.53.0: código 0 | No probado (ya instalados: Bun 1.3.14, Git 2.56.0) |
| §3 Obtención | Código 0; `bun install --frozen-lockfile`: 14 paquetes | **Falla en una carpeta larga** (ver H-2); en `C:\Users\Joa\AppData\Local\Temp\re`, código 0 |
| §4 Configuración | Código 0 | Código 0 |
| §5 Base de datos | `bun run esquema`: `versionRige` 1.0.0, `versionEsquema` 2 | Igual |
| §5 Prueba de humo | Código 0; `valor` 0.3, determinante `proyecto/opencode.jsonc:6:7`, desplazadas 0.1 y 0.2 en ese orden | Código 0 |
| §5 `--preparar` | Código 0; imprime `raiz`, `proyecto`, `almacen`, `versionFicticia` | — |
| §6 `bun link` y `rige` | Código 0; `rige valores`, `permiso --explicar`, `hallazgos --estricto` (0, sin hallazgos), `estado`, `--version` (`RIGE 1.0.0 · OpenCode 1.18.25`) | — |
| §6 `bun run servir` | En la misma terminal del §5: `{"esquema":2,"direccion":"http://127.0.0.1:4747"}` e inicio «Inicio · RIGE». **En una terminal nueva falla** con `almacen-sin-esquema` (H-3). Utilidad con copia conservada en el puerto 4848: HTTP 200 | — |
| §8 Matriz, RF-08 | Código 0; `motivoSinDecision: comando-compuesto`, advertencia `tuberia` | Código 0 |
| §9 `bun run verificar` | Código 0 | Código 0 |
| §9 `bun test` | **1656 aprobadas, 2 omitidas, 23 pendientes, 0 fallidas** (1681 pruebas, 160 archivos) | **1663 aprobadas, 2 omitidas, 15 pendientes, 0 fallidas** (1680 pruebas) |
| §9 `bun run cobertura` | Código 0; 70 criterios, 24 requisitos, `errores: []` | Código 0; `errores: []` |

## Hallazgos sobre el manual

| ID | Gravedad | Hallazgo | Corrección propuesta |
|---|---|---|---|
| H-1 | Alta para el tercero | El repositorio es privado: el `git clone` del §3 falla sin una cuenta con acceso | Dar acceso de colaborador a quien prueba (autor); el manual indica que el clonado requiere una cuenta con acceso mientras el repositorio sea privado |
| H-2 | Media | En Windows, la ruta más larga del repositorio tiene 168 caracteres; con una carpeta padre de más de unos 92 caracteres se supera el límite de 260 y el clonado queda incompleto; el `checkout` posterior aborta | §3 y §10: clonar en una carpeta corta (por ejemplo `C:\Users\<usuario>\Documents`) o ejecutar antes `git config --global core.longpaths true` |
| H-3 | Media | El §6 (`bun run servir`) depende de seguir en la terminal del §5; en una terminal nueva el almacén predeterminado no tiene esquema | §6: indicar que se usa la misma terminal o ejecutar antes `bun run esquema` |
| H-4 | Baja | El §6 cita «¿Qué configuración rige en este proyecto?»; la web muestra «¿Qué configuración rige en tu proyecto?» | Alinear el texto |
| H-5 | Baja | §1: «etiqueta prevista `v1.0.0`»; §9: recuento del 10/11 (1364) | Actualizar a la etiqueta publicada y a los recuentos de este ensayo o del 13/11 |
| H-6 | Baja | §2 Ubuntu usa `sudo` para `curl`, `unzip` y `git`: los requisitos previos necesitan administrador; RIGE no | Aclarar que los requisitos del sistema los instala un administrador y que Bun, RIGE y su ejecución no requieren privilegios |

## Aporte a RNF-06

En Ubuntu 26.04, la instalación de Bun y de RIGE, la ejecución y la suite se completan con una cuenta sin privilegios administrativos (CA-3, mitad Linux). Falta la mitad Windows con una cuenta común y la comparación de CA-1 entre plataformas.
