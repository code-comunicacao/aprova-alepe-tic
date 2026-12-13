"""Lista caudas suspeitas (cabeçalhos de página/seção grudados) nas alternativas e enunciados extraídos."""
import json, re, collections
from pathlib import Path

c = collections.Counter()
for f in sorted(Path(__file__).parent.joinpath("extraidas").glob("*.json")):
    d = json.loads(f.read_text(encoding="utf-8"))
    for q in d["questoes"]:
        if q.get("dup") or q.get("anulada") or q.get("erro"):
            continue
        for campo, s in [("alt", a) for a in q["alts"]] + [("enun", q["enunciado"])]:
            m = re.search(r"[.;:!?)%\d]\s+([A-ZÁÉÍÓÚÂÊÔÃÕÇ][^.;:!?]{3,120})$", s)
            if m and campo == "alt":
                c[(f.stem, m.group(1)[:70])] += 1
            for r in (r"000000", r"Caderno", r"_{3,}", r"Página \d", r"Tipo \w+ – Página", r"FGV CONHECIMENTO", r"PG\.\d"):
                if re.search(r, s):
                    c[(f.stem, campo + ":" + r)] += 1
for k, v in sorted(c.items()):
    print(v, k)
