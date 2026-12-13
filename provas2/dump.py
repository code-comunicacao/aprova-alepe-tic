"""python dump.py prova [ini fim]  — mostra questões não duplicadas/não anuladas (com texto de apoio na 1ª ocorrência)"""
import json, sys, re
d = json.load(open(f"extraidas/{sys.argv[1]}.json", encoding="utf8"))
ini, fim = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (1, 999)
vistos = set()
for q in d["questoes"]:
    if not ini <= q["num"] <= fim or q.get("dup") or q.get("anulada") or q.get("erro"):
        continue
    if q.get("texto") and q["texto"] not in vistos:
        vistos.add(q["texto"]); print("=== TEXTO", q["texto"], ":", re.sub(r"\s+", " ", d["textos"][q["texto"]])[:1800])
    code = bool(re.search(r"[{};]|def |print\(|SELECT|=>|</", q.get("enun_raw", "")))
    e = q["enun_raw"] if code else q["enunciado"]
    print(f"### {q['num']} [{q.get('gabarito')}]{' CODE' if code else ''}\n{e}")
    for L, a in zip("ABCDE", q["alts"]): print(f" {L}) {a}")
