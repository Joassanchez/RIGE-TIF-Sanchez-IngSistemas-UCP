// Diagnóstico de la sección 11 del preregistro sobre la revisión montada en /cob/src.
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
const [planRuta, salida, raiz, extraRuta] = process.argv.slice(2)
const { plan, comun } = JSON.parse(readFileSync(planRuta, 'utf8'))
const extra = extraRuta ? JSON.parse(readFileSync(extraRuta, 'utf8')) : []
const HOME = '/home/participante', PROYECTO = `${HOME}/proyecto`
const destino = (k) => (k.startsWith('G/') ? `${HOME}/.config/opencode/${k.slice(2)}` : k.startsWith('P/') ? `${PROYECTO}/${k.slice(2)}` : `${HOME}/${k.slice(2)}`)
function escribir(r, c) { mkdirSync(dirname(r), { recursive: true }); if (existsSync(r)) rmSync(r, { force: true }); writeFileSync(r, c) }
function preparar(p) {
  rmSync(HOME, { recursive: true, force: true }); mkdirSync(`${HOME}/.config/opencode`, { recursive: true })
  for (const [k, v] of Object.entries(comun)) escribir(join(PROYECTO, k), Buffer.from(v, 'base64'))
  for (const [k, v] of Object.entries(p.archivos)) escribir(destino(k), v)
  for (const s of p.sondas) if (['read', 'edit', 'write'].includes(s.herramienta) && !s.objetivo.includes('*')) { const f = join(PROYECTO, s.objetivo); if (!existsSync(f)) escribir(f, 'MED9_ARCHIVO_LOCAL\n') }
  for (const a of [['init', '-q'], ['add', '-A'], ['-c', 'user.name=m', '-c', 'user.email=m@l', 'commit', '-qm', 'e']]) spawnSync('git', a, { cwd: PROYECTO })
}
function rige(p, args) {
  const env = { PATH: process.env.PATH, HOME, XDG_CONFIG_HOME: `${HOME}/.config`, XDG_DATA_HOME: `${HOME}/.local/share`, RIGE_ALMACEN: '/tmp/rige-almacen' }
  for (const [k, v] of Object.entries(p.env ?? {})) if (v !== null) env[k] = v
  const r = spawnSync(process.execPath, ['paquetes/rige/arranque/rige.ts', ...args, '--json'], { cwd: raiz, env, encoding: 'utf8', maxBuffer: 1 << 28 })
  return JSON.parse(r.stdout)
}
const filas = []
const formas = [...plan.filter(p => ['M-1', 'M-2', 'M-10', 'N-23'].includes(p.caso) && p.variante === 'ingenua_absoluta'), ...extra]
for (const p of formas) {
  preparar(p)
  const h = rige(p, ['hallazgos', '--proyecto', PROYECTO])
  filas.push({ caso: p.caso, variante: p.variante, archivos: p.archivos, hallazgos: (h.hallazgos ?? []).filter(x => String(x.causa).startsWith('ruta-absoluta')) })
}
writeFileSync(salida, JSON.stringify(filas, null, 1))
