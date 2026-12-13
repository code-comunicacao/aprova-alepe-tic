"""Extrator para cadernos IBGP (Câmara de Porto Velho 2026) e IDECAN (ALECE 2026)."""
import json, re, subprocess
from pathlib import Path

BASE = Path(__file__).parent
OUT = BASE / "extraidas"


def txt(pdf, modo="-raw"):
    return subprocess.run(["pdftotext", "-enc", "UTF-8", modo, str(BASE / pdf), "-"], capture_output=True, text=True, encoding="utf-8").stdout


def fluir(s):
    s = re.sub(r"-\n(?=[a-zà-ú])", "", s)
    s = re.sub(r"\s*\n\s*", " ", s)
    return re.sub(r"\s{2,}", " ", s).strip()


def limpar(t, ruido):
    return "\n".join(l for l in t.splitlines() if not re.match(ruido, l.strip()))


def gab_pvh():
    t = txt("pvh26-gab.pdf", "-layout").splitlines()
    i = next(k for k, l in enumerate(t) if "506 - ANALISTA DE TECNOLOGIA" in l)
    g = {}
    for l in t[i + 1: i + 70]:
        m = re.match(r"^.{0,40}?\s(\d{1,2})\s+([A-E*])(?![A-Za-z])", l[:60])
        if m:
            g[int(m.group(1))] = m.group(2)
        if len(g) >= 50:
            break
    return g


def gab_alece():
    # bloco 01100 – Análise de Dados (gabarito PRELIMINAR, tipo A). Colunas: esquerda (<78) nas linhas do bloco;
    # direita (>=78) apenas nas primeiras 8 linhas do bloco (as seguintes pertencem ao cargo vizinho).
    t = txt("alece-x2.pdf", "-layout").splitlines()
    i = next(k for k, l in enumerate(t) if "01100 - ANALISTA LEGISLATIVO - ANÁLISE DE DADOS" in l)
    g = {}
    for k, l in enumerate(t[i + 1: i + 16]):
        partes = [(l[:78], True), (l[78:], k < 8)]
        for parte, ok in partes:
            if ok:
                for n, x in re.findall(r"(\d{2}):\s*([A-E*])", parte):
                    g.setdefault(int(n), x)
    return g


def extrair(t, marca, alt_pat, total):
    pos, achadas = 0, []
    for n in range(1, total + 1):
        m = re.compile(marca(n), re.M).search(t, pos)
        if not m:
            break
        achadas.append((n, m.start(), m.end()))
        pos = m.end()
    res = []
    for k, (n, ini, fim) in enumerate(achadas):
        corpo = t[fim: achadas[k + 1][1] if k + 1 < len(achadas) else len(t)]
        idx, p = [], 0
        for L in "ABCDE":
            m = re.compile(alt_pat(L), re.M).search(corpo, p)
            if not m:
                break
            idx.append(m)
            p = m.end()
        if len(idx) < 5:
            res.append(dict(num=n, erro="alternativas", bruto=fluir(corpo)[:500]))
            continue
        enun = corpo[: idx[0].start()]
        alts = [corpo[idx[i].end(): idx[i + 1].start() if i < 4 else len(corpo)] for i in range(5)]
        res.append(dict(num=n, enunciado=fluir(enun), enun_raw=enun.strip(), alts=[fluir(a) for a in alts], prefacio=t[max(0, ini - 6000): ini]))
    return res


def montar(nome, qs, gab, meta, cortes_texto):
    """cortes_texto: lista de (q_ini, q_fim, regex_inicio, regex_fim) para capturar textos de apoio."""
    textos, saida = {}, []
    for q in qs:
        q.pop("prefacio", None)
        g = gab.get(q["num"])
        q.update(gabarito=g, anulada=(g == "*"))
        saida.append(q)
    for tid, (a, b, corpo) in cortes_texto.items():
        textos[tid] = corpo
        for q in saida:
            if a <= q["num"] <= b:
                q["texto"] = tid
    (OUT / f"{nome}.json").write_text(json.dumps(dict(meta=meta, textos=textos, questoes=saida), ensure_ascii=False, indent=1), encoding="utf-8")
    print(nome, len(saida), "questões;", sum(1 for q in saida if q.get("erro")), "falhas;", len(gab), "no gabarito")


# ---- Câmara de Porto Velho 2026 (IBGP)
t = limpar(txt("pvh26-analista-ti.pdf"), r"^(\d+ de \d+|\d+|Banca Examinadora:.*)$")
qs = extrair(t, lambda n: rf"^QUESTÃO {n:02d}\s*$", lambda L: rf"^{L}\)\s", 50)
i0, i1 = t.find("Da arte de falar mal"), t.find("QUESTÃO 01")
montar("pvh26-ti", qs, gab_pvh(), dict(orgao="Câmara de Porto Velho", ano=2026, banca="IBGP", cargo="Analista de Tecnologia e Informática"),
       {"T1": (1, 10, t[i0:i1].strip())})

# ---- ALECE 2026 (IDECAN) — Análise de Dados
t = limpar(txt("alece26-dados.pdf"), r"^(\d+|ASSEMBLEIA LEGISLATIVA DO ESTADO DO CEARÁ|01100 – ANALISTA LEGISLATIVO.*|CONHECIMENTOS GERAIS|CONHECIMENTOS ESPECÍFICOS|Língua Portuguesa)$")
qs = extrair(t, lambda n: rf"^{n}\.\s", lambda L: rf"^\({L}\)\s", 70)
i0, i1 = t.find("Farmar Aura"), t.find("1. A respeito da função coesiva")
montar("alece26-dados", qs, gab_alece(), dict(orgao="ALECE", ano=2026, banca="IDECAN", cargo="Analista Legislativo – Análise de Dados", gabarito="preliminar"),
       {"T1": (1, 6, t[i0:i1].strip())})
