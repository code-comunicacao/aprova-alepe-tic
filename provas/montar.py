"""Junta questões extraídas (extraidas/*.json) + anotações (anotacoes/*.txt) e gera app/js/data/questoes-reais.js.

Regras:
- questões comuns (conhecimentos básicos) de um mesmo concurso são publicadas uma única vez;
- SKIP e anuladas ficam de fora;
- toda questão publicada precisa de comentário; faltas são reportadas e interrompem o build.
"""
import html, json, re, sys
from pathlib import Path

BASE = Path(__file__).parent
APP = BASE.parent / "app" / "js" / "data"

# prova -> (arquivo de anotação específico, faixa comum (ini, fim) ou None, arquivo de anotação comum, sigla curta)
PROVAS = [
    ("aleam25-sistema",     "aleam25-sistema",     (1, 40), "aleam25-comum", "Analista de Sistema"),
    ("aleam25-programador", "aleam25-programador", (1, 40), None,            "Programador"),
    ("aleam25-redes",       "aleam25-redes",       (1, 40), None,            "Analista de Redes"),
    ("alero26-ads",         "alero26-ads",         (1, 40), "alero26-comum", "TI – Análise e Desenv. de Sistemas"),
    ("alero26-bd",          "alero26-bd",          (1, 40), None,            "TI – Banco de Dados"),
    ("alero26-redes",       "alero26-redes",       (1, 40), None,            "TI – Infraestrutura de Redes"),
    ("alego26-dev",         "alego26-dev",         (1, 40), "alego26-comum", "Desenvolvedor de Sistemas"),
    ("alego26-sistemas",    "alego26-sistemas",    (1, 40), None,            "Analista de Sistemas"),
    ("alego26-dados",       "alego26-dados",       (1, 40), None,            "Analista de Ciência de Dados"),
    ("alego26-infra",       "alego26-infra",       (1, 40), None,            "Analista de Infraestrutura"),
    ("alego26-projetos",    "alego26-projetos",    (1, 40), None,            "Gerenciamento de Projetos de TI"),
    ("pvh26-ti",            "pvh26-ti",            None,    None,            "Analista de Tecnologia e Informática"),
    ("alece26-dados",       "alece26-dados",       None,    None,            "Análise de Dados"),
]

CAUDA = re.compile(r"\s+(Raciocínio Lógico[\w\s-]*|Legislação[\w\s,]*|Conhecimentos Específicos.*|Conhecimentos Gerais.*|História e Geografia.*|"
                   r"Prova discursiva.*|PROVA DISCURSIVA.*|RACIOCÍNIO LÓGICO.*|NOÇÕES DE INFORMÁTICA.*|CONHECIMENTOS.*|LEGISLAÇÃO.*|"
                   r"Noções de Informática.*|Legislação e Ética.*|Realidade Étnica.*|QUESTÕES DISCURSIVAS.*)$")


def ler_anotacoes(nome):
    if not nome:
        return {}
    res = {}
    for linha in (BASE / "anotacoes" / f"{nome}.txt").read_text(encoding="utf-8").splitlines():
        if not linha.strip() or linha.startswith("#"):
            continue
        partes = linha.split("|")
        num = int(partes[0])
        if partes[1] == "SKIP":
            res[num] = {"skip": partes[2] if len(partes) > 2 else ""}
            continue
        a = {"t": partes[1], "assunto": partes[2], "com": partes[3]}
        if len(partes) > 4 and partes[4].strip():
            a["enun"] = partes[4].replace("\\n", "\n")
        if len(partes) > 5 and partes[5].strip():
            a["alts"] = [x.strip() for x in partes[5].split(" ;; ")]
        res[num] = a
    return res


def main():
    topicos_validos = {"bd", "engsw", "agil", "redes", "seg", "dev", "arq", "so", "devops", "gov", "lgpd", "bi", "bpm", "alg", "aces",
                       "port", "rlm", "const", "adm", "leg", "legest"}
    saida, textos, faltas, provas_meta, comuns = [], {}, [], [], {}
    for prova, anot_nome, faixa, comum_nome, sigla in PROVAS:
        d = json.loads((BASE / "extraidas" / f"{prova}.json").read_text(encoding="utf-8"))
        meta = d["meta"]
        concurso = prova.split("-")[0]
        if comum_nome:
            comuns[concurso] = ler_anotacoes(comum_nome)
        anot = ler_anotacoes(anot_nome)
        ids_prova = []
        for q in d["questoes"]:
            n = q["num"]
            eh_comum = faixa and faixa[0] <= n <= faixa[1]
            fonte_anot = comuns.get(concurso, {}) if eh_comum else anot
            qid = f"{concurso}-{n:02d}" if eh_comum else f"{prova}-{n:02d}"
            if eh_comum and comum_nome is None:
                if any(x["id"] == qid for x in saida):
                    ids_prova.append(qid)
                continue
            if q.get("anulada") or q.get("erro"):
                continue
            a = fonte_anot.get(n)
            if a is None:
                faltas.append(f"{prova} #{n}")
                continue
            if "skip" in a:
                continue
            if a["t"] not in topicos_validos:
                faltas.append(f"{prova} #{n}: tópico inválido {a['t']}")
                continue
            alts = a.get("alts") or q["alts"]
            alts = [html.escape(x) for x in alts]
            alts[4] = CAUDA.sub("", alts[4])
            enun = a.get("enun") or html.escape(q["enunciado"])
            correta = "ABCDE".index(q["gabarito"])
            cargo = "Conhecimentos básicos (comum aos cargos de TI)" if eh_comum else meta["cargo"]
            item = dict(id=qid, t=a["t"], assunto=a["assunto"], banca=meta["banca"], tipo="me", dif=2, real=True,
                        prova=f"{meta['orgao']} {meta['ano']}", base=f"{meta['banca']} · {meta['orgao']} {meta['ano']} · {cargo} · Questão {n}",
                        enunciado=enun, alts=alts, correta=correta, exp=[], com=html.escape(a["com"]))
            if meta.get("gabarito") == "preliminar":
                item["obs"] = "Gabarito preliminar da banca"
            if q.get("texto"):
                tid = f"{concurso}-{q['texto']}"
                textos[tid] = html.escape(d["textos"][q["texto"]])
                item["texto"] = tid
            saida.append(item)
            ids_prova.append(qid)
        provas_meta.append(dict(id=prova, nome=f"{meta['banca']} · {meta['orgao']} {meta['ano']} · {sigla}", ids=ids_prova))
    if faltas:
        print("ANOTAÇÕES FALTANDO:", faltas)
        sys.exit(1)
    js = ("// GERADO por provas/montar.py — questões reais de provas legislativas de TI (2025–2026), com gabarito oficial.\n"
          "// Comentários elaborados para este app. Não editar à mão: altere provas/anotacoes/*.txt e rode o script.\n"
          f"window.TEXTOS = Object.assign(window.TEXTOS || {{}}, {json.dumps(textos, ensure_ascii=False)});\n"
          f"window.PROVAS_REAIS = {json.dumps(provas_meta, ensure_ascii=False)};\n"
          f"window.QUESTOES = (window.QUESTOES || []).concat({json.dumps(saida, ensure_ascii=False, indent=0)});\n")
    (APP / "questoes-reais.js").write_text(js, encoding="utf-8")
    por_t = {}
    for q in saida:
        por_t[q["t"]] = por_t.get(q["t"], 0) + 1
    print(f"{len(saida)} questões reais publicadas; {len(textos)} textos de apoio; por tópico: {dict(sorted(por_t.items(), key=lambda x: -x[1]))}")


if __name__ == "__main__":
    main()
