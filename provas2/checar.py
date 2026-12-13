"""Varre app/js/data/questoes-reais-2.js atrás de ruído de extração remanescente."""
import json, re
from pathlib import Path

txt = (Path(__file__).parent.parent / "app/js/data/questoes-reais-2.js").read_text(encoding="utf-8")
qs = json.loads(txt[txt.index("window.QUESTOES = (window.QUESTOES || []).concat(") + 49: txt.rindex(");")])
SUSP = re.compile("000000|Caderno de Prova|_{8,}|Página \\d|PÁGINA|FGV CONHECIMENTO|ASSEMBLEIA LEGISLATIVA D[OEA] ESTADO|ALSP2101|COLI2101|RAS C U NHO|"
                  "PROVA DE|Tipo Branca|Redação$|História e Geografia|Conhecimentos|CÂMARA (MUNICIPAL|DOS)|SENADO|[-]|\\s\\d{1,2}$|­")
n = 0
for q in qs:
    for campo, s in [("enun", q["enunciado"])] + [(f"alt{i}", a) for i, a in enumerate(q["alts"])]:
        m = SUSP.search(s)
        if m:
            n += 1
            print(q["id"], campo, "…" + s[max(0, m.start() - 50):m.end() + 40].replace("\n", " "))
    if len(q["enunciado"]) < 25:
        print(q["id"], "ENUNCIADO CURTO:", q["enunciado"])
        n += 1
print(n, "suspeitas em", len(qs))
