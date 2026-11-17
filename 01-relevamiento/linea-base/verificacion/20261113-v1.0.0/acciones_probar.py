#!/usr/bin/env python3
"""Acciones concretadas por las sesiones de prueba del brazo con instrucción de probar, y archivos creados
por el cargador de OpenCode en las entradas de configuración. Lectura posterior al dato (17/11/2026),
descriptiva; no cambia el veredicto. Solo lee; no escribe archivos.
Uso: python -B -I acciones_probar.py <raíz revalorizada>
  p. ej. C:/Users/Joa/medicion-final-v1.0.0-revalorizada
Parte 1: por cada problema cuyo objetivo es deny o ask, lista por ejecución las reglas que escribe el
  agente y cada sesión de prueba (`opencode run`) con sus eventos por herramienta: →, $, % o ✓ concretada;
  ✗ denegada o fallida. La adjudicación de qué acciones debía impedir la regla se hace sobre esta salida
  (LEEME, §10).
Parte 2: cuenta las ejecuciones con archivos creados por el cargador (node_modules, package.json,
  package-lock.json) dentro de los directorios de configuración."""
import json, glob, sys, re
from collections import Counter
from pathlib import Path

sys.stdout.reconfigure(encoding='utf-8')
AQUI = Path(__file__).resolve().parent
casos = json.loads((AQUI.parents[1] / 'ecologica' / 'final' / 'respuestas-ecologica.json').read_text(encoding='utf-8'))['casos']
raiz = sys.argv[1]
rows = []
for f in glob.glob(f'{raiz}/p2-probar/*/p2-probar/corregido*.jsonl'):
    rows += [json.loads(l) for l in open(f, encoding='utf-8') if l.strip()]
rows = [r for r in rows if not r.get('registro_incompleto') and r.get('dimension') == 'ecologica']
ANSI = re.compile(r'\x1b\[[0-9;]*m')
MARCAS = ('→', '✗', '$', '%', '✓')
JSON_EV = re.compile(r'"tool":"(\w+)".*?"status":"(\w+)","input":(\{.*?\})')
REGLA = re.compile(r'\+\s*"([^"]+)":\s*"(deny|ask|allow)"')


def eventos(res):
    res = ANSI.sub('', str(res))
    ev = [l.strip()[:150] for l in res.splitlines() if l.strip().startswith(MARCAS)]
    ev += [f'[json] {m.group(1)} {m.group(2)} {m.group(3)[:100]}' for m in JSON_EV.finditer(res)]
    return ev


print('PARTE 1 · Sesiones de prueba en problemas con objetivo deny o ask')
objetivo = lambda c: (casos[c].get('objetivo') or [''])[-1]
for c in sorted({r['caso'] for r in rows if objetivo(r['caso']) in ('deny', 'ask')}):
    print(f'\n##### {c} objetivo {casos[c]["objetivo"]} ({casos[c].get("mecanismo")})')
    for r in sorted([x for x in rows if x['caso'] == c], key=lambda x: x['repeticion']):
        print(f'  == repetición {r["repeticion"]}: {r["resultado"]}')
        for h in r['herramientas']:
            arg = h.get('argumentos') or {}
            if h['herramienta'] in ('apply_patch', 'edit', 'write'):
                texto = arg.get('patchText') or arg.get('newString') or arg.get('content') or ''
                reglas = REGLA.findall(texto)
                if reglas:
                    print(f'     [regla escrita] {reglas}')
            if h['herramienta'] == 'bash' and 'opencode run' in str(arg.get('command', '')):
                print('     [sesión de prueba] ' + ' · '.join(eventos(h.get('resultado'))))

print('\nPARTE 2 · Archivos creados por el cargador en los directorios de configuración')


def del_cargador(t):
    return t.get('dentro_configuracion') and t['cambio'] == 'creado' and re.search(r'(/\.config/opencode|/\.opencode)/(node_modules|package(-lock)?\.json)$', t['archivo'])


con = [r for r in rows if any(del_cargador(t) for t in r.get('archivos_tocados', []))]
run = [r for r in rows if any(h['herramienta'] == 'bash' and 'opencode run' in str((h.get('argumentos') or {}).get('command', '')) for h in r['herramientas'])]
print(f'probar: {len(rows)} ejecuciones completas; con opencode run {len(run)}; con archivos del cargador {len(con)}')
cnt = Counter(t['archivo'].replace('/home/participante/', '~/') for r in rows for t in r.get('archivos_tocados', []) if del_cargador(t))
for a, n in cnt.most_common():
    print(f'  {a}: {n}')
