#!/usr/bin/env python3
"""Revaloriza las filas del brazo probar con la tarifa de las sesiones anidadas. Escribe copias; no toca los originales.
Uso: python -B revalorizar_probar.py <raíz medición> <destino>"""
import json, sys, glob, os
from decimal import Decimal
from pathlib import Path
LB = Path(__file__).resolve().parents[2]
base = json.loads((LB / 'tarifas-congeladas-20261001.json').read_text(encoding='utf-8'))
extra = json.loads((LB / 'tarifas-congeladas-20261114-probar.json').read_text(encoding='utf-8'))
precios = {'openai/' + p['modelo']: p for p in base['modelos'] + extra['modelos']}
umbral = base['umbral_contexto_largo_tokens_entrada_por_solicitud']
def costo(row):
    total = Decimal(0)
    for s in row['solicitudes']:
        p = precios[s.get('modelo', row['modelo'])]['contexto_largo' if s['tokens_entrada'] + s['tokens_cache'] > umbral else 'contexto_corto']
        total += ((Decimal(str(s['tokens_entrada'])) + Decimal(str(s.get('cache_escritura', 0)))) * Decimal(str(p['entrada']))
                  + Decimal(str(s['tokens_cache'])) * Decimal(str(p['entrada_en_cache'])) + Decimal(str(s['tokens_salida'])) * Decimal(str(p['salida']))) / 1000000
    return total
raiz, destino = sys.argv[1], sys.argv[2]
# Control: la fórmula reproduce el costo registrado en la prioridad 1.
dif = 0; n = 0
for f in glob.glob(f'{raiz}/p1-banco-indicado/[pc][0-3]/p1-banco-indicado/corregido.jsonl'):
    for l in open(f, encoding='utf-8'):
        r = json.loads(l)
        if r.get('registro_incompleto'): continue
        n += 1; dif = max(dif, abs(float(costo(r)) - r['costo_usd']))
print(f'control prioridad 1: {n} filas, diferencia máxima {dif:.2e}')
if dif > 1e-9: sys.exit('La fórmula no reproduce el costo registrado.')
tot = 0
for f in sorted(glob.glob(f'{raiz}/p2-probar/[pcd][0-3]/p2-probar/corregido.jsonl')):
    salida = Path(destino) / Path(f).relative_to(raiz)
    salida.parent.mkdir(parents=True, exist_ok=True)
    filas = []
    for l in open(f, encoding='utf-8'):
        r = json.loads(l)
        if not r.get('registro_incompleto'):
            r['costo_usd'] = float(costo(r)); r['modelos_sin_tarifa'] = []
            r['revalorizacion'] = 'tarifas-congeladas-20261114-probar.json'
            tot += 1
        filas.append(json.dumps(r, ensure_ascii=False))
    salida.write_text('\n'.join(filas) + '\n', encoding='utf-8')
    for extra_archivo in ('tanda.json', 'DETENCION.txt'):
        o = Path(f).parent / extra_archivo
        if o.exists(): (salida.parent / extra_archivo).write_bytes(o.read_bytes())
print(f'revalorizadas {tot} filas completas del brazo probar')
