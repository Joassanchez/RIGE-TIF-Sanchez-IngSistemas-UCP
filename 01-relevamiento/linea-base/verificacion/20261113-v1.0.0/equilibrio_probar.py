#!/usr/bin/env python3
"""Sensibilidad del cociente de costo RIGE indicado / probar al precio de las sesiones de prueba anidadas.
Lectura posterior al dato (17/11/2026), descriptiva; no cambia el veredicto. Solo lee; no escribe archivos.
Uso: python -B -I equilibrio_probar.py <raíz medición original> <raíz revalorizada>
  p. ej. C:/Users/Joa/medicion-final-v1.0.0 C:/Users/Joa/medicion-final-v1.0.0-revalorizada
1. Reproduce los cocientes por problema y su mediana de analisis-final/analisis-final.json (control).
2. Escala por un factor k solo el costo de las solicitudes anidadas (modelo distinto del agente) y busca
   el k de equilibrio (mediana = 1) por estrato.
3. Valoriza los mismos tokens anidados con la tarifa congelada de gpt-6.1-sol (cambio de precio, no
   estimación de lo que habría gastado ese modelo).
4. Informa tokens por modelo del brazo probar."""
import json, glob, sys
from decimal import Decimal as D
from statistics import median
from pathlib import Path

sys.stdout.reconfigure(encoding='utf-8')
AQUI = Path(__file__).resolve().parent
LB = AQUI.parents[1]
base = json.loads((LB / 'tarifas-congeladas-20261001.json').read_text(encoding='utf-8'))
extra = json.loads((LB / 'tarifas-congeladas-20261114-probar.json').read_text(encoding='utf-8'))
precios = {'openai/' + p['modelo']: p for p in base['modelos'] + extra['modelos']}
umbral = base['umbral_contexto_largo_tokens_entrada_por_solicitud']
SOL = 'openai/gpt-6.1-sol'


def c_sol(s, p):
    pp = p['contexto_largo' if s['tokens_entrada'] + s['tokens_cache'] > umbral else 'contexto_corto']
    return ((D(str(s['tokens_entrada'])) + D(str(s.get('cache_escritura', 0)))) * D(str(pp['entrada']))
            + D(str(s['tokens_cache'])) * D(str(pp['entrada_en_cache']))
            + D(str(s['tokens_salida'])) * D(str(pp['salida']))) / 1000000


def partes(r, sustituir=None):
    own = nest = D(0)
    for s in r['solicitudes']:
        m = s.get('modelo', r['modelo'])
        if m == r['modelo']:
            own += c_sol(s, precios[m])
        else:
            nest += c_sol(s, precios[sustituir or m])
    return own, nest


def cargar(pat):
    rows = []
    for f in glob.glob(pat):
        rows += [json.loads(l) for l in open(f, encoding='utf-8') if l.strip()]
    return [r for r in rows if not r.get('registro_incompleto') and r.get('dimension') == 'ecologica']


orig, reval = sys.argv[1], sys.argv[2]
ind = [r for r in cargar(f'{orig}/p1-banco-indicado/*/p1-banco-indicado/corregido.jsonl') if r['brazo'] == 'indicado']
prb = [r for r in cargar(f'{reval}/p2-probar/*/p2-probar/corregido*.jsonl') if r['brazo'] == 'probar']
ref = json.load(open(AQUI / 'analisis-final' / 'analisis-final.json', encoding='utf-8'))['ejecutores']['principal']['probar']['costo_indicado_sobre_probar']


def rep(rows, caso):
    d = {}
    for r in rows:
        if r['caso'] == caso:
            d.setdefault(r['repeticion'], r)
    return d


def medianas(k, sustituir=None):
    out = {}
    for est, v in ref.items():
        pares = {}
        for caso in v['por_problema']:
            ri, rp = rep(ind, caso), rep(prb, caso)
            ci = median(sum(partes(ri[n])) for n in (1, 2, 3))
            cp = median(partes(rp[n], sustituir)[0] + D(str(k)) * partes(rp[n], sustituir)[1] for n in (1, 2, 3))
            pares[caso] = float(ci / cp)
        out[est] = (median(pares.values()), pares)
    return out


print(f'filas: indicado {len(ind)}, probar {len(prb)}')
m1 = medianas(1)
for est in ref:
    dif = max(abs(m1[est][1][c] - ref[est]['por_problema'][c]) for c in ref[est]['por_problema'])
    print(f'control {est}: mediana {m1[est][0]:.4f} (análisis final {ref[est]["mediana"]:.4f}), '
          f'diferencia máxima por problema {dif:.1e}, n = {len(ref[est]["por_problema"])}')
    if dif > 1e-9:
        sys.exit('No reproduce el análisis final.')
own_t = nest_t = D(0)
tok = {}
for r in prb:
    o, n = partes(r)
    own_t += o
    nest_t += n
    for s in r['solicitudes']:
        m = s.get('modelo', r['modelo'])
        papel = 'agente' if m == r['modelo'] else 'sesiones de prueba'
        t = tok.setdefault((papel, m), [0, 0, 0])
        t[0] += s['tokens_entrada']; t[1] += s['tokens_cache']; t[2] += s['tokens_salida']
print(f'peso de las sesiones de prueba en el costo del brazo probar: {float(nest_t / (own_t + nest_t)):.3f}')
for (papel, m), t in tok.items():
    print(f'tokens {papel} ({m}): entrada sin caché {t[0]}, en caché {t[1]}, salida {t[2]}')
for est in ref:
    lo, hi = 0.0, 1.0
    for _ in range(40):
        mid = (lo + hi) / 2
        if medianas(mid)[est][0] >= 1:
            lo = mid
        else:
            hi = mid
    print(f'equilibrio {est}: factor sobre el costo de las sesiones de prueba = {hi:.3f}')
ms = medianas(1, SOL)
for est in ref:
    print(f'{est} con la tarifa de gpt-6.1-sol sobre los tokens de las sesiones de prueba: mediana {ms[est][0]:.3f}')
print('curva (factor: mediana E2, E1)')
for k in (0, 0.25, 0.5, 0.75, 1):
    mk = medianas(k)
    print(f'  {k:.2f}: {mk["E2"][0]:.3f}, {mk["E1"][0]:.3f}')
