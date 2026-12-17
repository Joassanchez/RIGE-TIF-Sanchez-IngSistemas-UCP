"""Índice y análisis de sensibilidad de las matrices ponderadas de ADR-109, ADR-118 y ADR-119.

Índice = suma(peso x puntaje) / 100. En las matrices de plataforma y estilo (C1..C6),
un puntaje 1 en C1 (fidelidad) descarta la alternativa sin ponderarla (veto). En la matriz
de interfaz web local (W1..W4), las tres opciones conservan C1 = 5 y compiten en sus cuatro
criterios específicos. Gana el índice mayor; se informa cada diferencia.

Sensibilidad:
1. de pesos, de a uno: cada peso se mueve de -30 a +30 puntos; los demás se
   reescalan para sumar 100. Se informa el primer desplazamiento que cambia el
   ganador;
2. de pesos, de a pares: un peso sube y otro baja la misma cantidad (de 1 a 30
   puntos). Se informa, para cada par, el menor desplazamiento que cambia el
   ganador (empate incluido);
3. de puntajes: para cada alternativa no ganadora, el menor aumento de un solo
   puntaje (hasta 5) que iguala o supera al ganador.

Uso: python tools/sensibilidad_matriz.py
"""
import itertools
import sys

sys.stdout.reconfigure(encoding="utf-8")

MATRICES = {
    "Matriz 1 · Entorno de ejecución (ADR-032)": {
        "criterios": ["C1", "C2", "C3", "C4", "C5", "C6"],
        "pesos": [30, 20, 20, 15, 10, 5],
        "alternativas": {
            "Bun 1.3.14": [5, 5, 5, 4, 5, 2],
            "Node.js 24.21.0": [4, 5, 5, 4, 5, 4],
        },
        "vetadas": {
            "Otro lenguaje (Python, Go o Rust)": "C1 = 1: obliga a portar el evaluador",
        },
    },
    "Matriz 2 · Estilo arquitectónico (ADR-058 / ADR-118)": {
        "criterios": ["C1", "C2", "C3", "C4", "C5", "C6"],
        "pesos": [30, 20, 20, 15, 10, 5],
        "alternativas": {
            "Capas acopladas": [5, 2, 5, 4, 5, 5],
            "Procesos separados": [5, 5, 3, 3, 2, 4],
            "Monolito modular con núcleo puro": [5, 5, 5, 4, 4, 4],
        },
        "vetadas": {},
    },
    "Matriz 3 · Interfaz web local (ADR-117 / ADR-118 / ADR-119)": {
        "criterios": ["W1", "W2", "W3", "W4"],
        "pesos": [35, 25, 25, 15],
        "alternativas": {
            "HTML en servidor sin JS": [2, 5, 3, 5],
            "API REST y SPA en DOM puro": [5, 4, 2, 5],
            "API REST y SPA React offline": [5, 5, 4, 4],
        },
        "vetadas": {},
    },
}


MAX_DESPLAZAMIENTO = 30


def indice(pesos, puntajes):
    return sum(p * s for p, s in zip(pesos, puntajes)) / 100


def reescalar(pesos, i, delta):
    nuevo = pesos[i] + delta
    resto = 100 - pesos[i]
    return [nuevo if j == i else pesos[j] * (100 - nuevo) / resto for j in range(len(pesos))]


def orden(pesos, alternativas):
    return sorted(((indice(pesos, s), n) for n, s in alternativas.items()), reverse=True)


def ganadores(pesos, alternativas):
    """Conjunto de alternativas con el índice máximo (más de una si empatan exactamente)."""
    o = orden(pesos, alternativas)
    return {n for v, n in o if abs(v - o[0][0]) < 1e-9}


def f(x):
    return f"{x:.2f}".replace(".", ",")


for titulo, spec in MATRICES.items():
    criterios = spec["criterios"]
    pesos = spec["pesos"]
    assert sum(pesos) == 100, f"Los pesos de {titulo} deben sumar 100"
    alternativas = spec["alternativas"]
    vetadas = spec["vetadas"]

    print(f"\n## {titulo}\n")
    print("| Alternativa | " + " | ".join(f"{c} ({p})" for c, p in zip(criterios, pesos)) + " | Índice |")
    print("|---|" + "---|" * (len(criterios) + 1))
    for nombre, s in alternativas.items():
        print(f"| {nombre} | " + " | ".join(map(str, s)) + f" | {f(indice(pesos, s))} |")
    for nombre, motivo in vetadas.items():
        print("| " + nombre + " | vetada | " + " | ".join("—" for _ in criterios[1:]) + f" | — ({motivo}) |")

    o = orden(pesos, alternativas)
    base = ganadores(pesos, alternativas)
    print(f"\nGanador con los pesos fijados: {' = '.join(sorted(base))}")
    print("Diferencias con el primero:")
    for v, n in o[1:]:
        print(f"- {n}: {f(o[0][0] - v)}")

    print(f"\nPesos de a uno (±{MAX_DESPLAZAMIENTO}):\n")
    print("| Criterio | Peso | Primer cambio de ganador |")
    print("|---|---|---|")
    for i, c in enumerate(criterios):
        cambio = "ninguno"
        for paso in range(1, MAX_DESPLAZAMIENTO + 1):
            for d in (-paso, paso):
                if pesos[i] + d < 0:
                    continue
                g = ganadores(reescalar(pesos, i, d), alternativas)
                if g != base:
                    q = reescalar(pesos, i, d)
                    cambio = f"{d:+d} (peso {pesos[i] + d}): {' = '.join(sorted(g))} ({', '.join(f'{n} {f(indice(q, alternativas[n]))}' for n in sorted(alternativas))})"
                    break
            if cambio != "ninguno":
                break
        print(f"| {c} | {pesos[i]} | {cambio} |")

    print(f"\nPesos de a pares (uno sube y otro baja de 1 a {MAX_DESPLAZAMIENTO} puntos; menor desplazamiento que cambia el ganador):\n")
    hubo = False
    for a, b in itertools.permutations(range(len(pesos)), 2):
        for d in range(1, MAX_DESPLAZAMIENTO + 1):
            if pesos[b] - d < 0:
                break
            p = list(pesos)
            p[a] += d
            p[b] -= d
            g = ganadores(p, alternativas)
            if g != base:
                hubo = True
                print(f"- {criterios[a]} +{d}, {criterios[b]} -{d}: {' = '.join(sorted(g))} ({', '.join(f'{n} {f(indice(p, alternativas[n]))}' for n in sorted(alternativas))})")
                break
    if not hubo:
        print("- ningún par cambia el ganador")

    print("\nPuntajes: menor aumento de un solo puntaje que iguala o supera al ganador:\n")
    ref = o[0][0]
    for v, n in o[1:]:
        if ref - v < 1e-9:
            print(f"- {n}: ya empata con el primero")
            continue
        mejor = None
        for i in range(len(criterios)):
            s = list(alternativas[n])
            for nuevo in range(s[i] + 1, 6):
                s[i] = nuevo
                if indice(pesos, s) >= ref - 1e-9:
                    cand = (nuevo - alternativas[n][i], criterios[i], alternativas[n][i], nuevo)
                    mejor = min(mejor, cand) if mejor else cand
                    break
        if mejor:
            print(f"- {n}: +{mejor[0]} en {mejor[1]} ({mejor[2]} → {mejor[3]})")
        else:
            print(f"- {n}: ningún puntaje solo alcanza; hacen falta dos o más")
