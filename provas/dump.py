"""Imprime questões em formato compacto para revisão: python dump.py prova ini fim"""
import json, sys, re

d = json.load(open(f"extraidas/{sys.argv[1]}.json", encoding="utf8"))
ini, fim = int(sys.argv[2]), int(sys.argv[3])
vistos = set()
for q in d["questoes"]:
    if not ini <= q["num"] <= fim:
        continue
    if q.get("texto") and q["texto"] not in vistos and len(sys.argv) < 5:
        vistos.add(q["texto"])
        print("=== TEXTO", q["texto"], "\n" + d["textos"][q["texto"]][:3000])
    code = bool(re.search(r"[{};]|def |print\(|SELECT|=>|</|\bfor\b.*:\s*$", q.get("enun_raw", ""), re.M))
    e = q["enun_raw"] if code else q["enunciado"]
    print(f"### {q['num']} [{q.get('gabarito')}]{' ANULADA' if q.get('anulada') else ''}{' CODE' if code else ''}\n{e}")
    for L, a in zip("ABCDE", q["alts"]):
        print(f" {L}) {a}")
