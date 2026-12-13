"""Extrai as provas da pasta provas_ALE-PE (FCC, FGV, VUNESP, FUMARC e simulado) para provas2/extraidas/*.json.

Cada prova: caderno + gabarito oficial (rótulo do cargo dentro do gabarito multicargo).
Questões cujo enunciado já existe em outra prova (gerais compartilhadas ou provas já incorporadas) são marcadas "dup".
Uso: python extrair3.py
"""
import json, re, subprocess, unicodedata, hashlib
from pathlib import Path

BASE = Path(__file__).parent
SRC = BASE.parent / "provas_ALE-PE"
OUT = BASE / "extraidas"
OUT.mkdir(exist_ok=True)


def txt(nome, modo="-raw"):
    return subprocess.run(["pdftotext", "-enc", "UTF-8", modo, str(SRC / nome), "-"], capture_output=True, text=True, encoding="utf-8").stdout


def fluir(s):
    s = re.sub(r"-\n(?=[a-zà-ú])", "", s)
    s = re.sub(r"\s*\n\s*", " ", s)
    return re.sub(r"\s{2,}", " ", s).strip()


def chave(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = re.sub(r"[^a-z0-9]", "", s)
    return hashlib.md5(s[:220].encode()).hexdigest()


# ------------------------------------------------------------------ gabaritos
def gab_fcc(nome):
    return {int(n): x for n, x in re.findall(r"\b(\d{3}) - ([A-E*])\b", txt(nome))}


def gab_fgv(nome, rotulo):
    t = txt(nome)
    t = re.sub(r"\s+", " ", t)
    i = t.find(rotulo)
    if i < 0:
        raise ValueError(f"rótulo não encontrado: {rotulo} em {nome}")
    trecho = t[i + len(rotulo): i + len(rotulo) + 1200]
    fim = re.search(r"TIPO \d|\(\*\) Quest", trecho)
    trecho = trecho[: fim.start()] if fim else trecho
    toks = [x for x in trecho.split() if re.fullmatch(r"[A-E*]", x)]
    return {k + 1: x for k, x in enumerate(toks)}


def gab_fgv_layout(caminho, rotulo):
    t = subprocess.run(["pdftotext", "-enc", "UTF-8", "-layout", str(caminho), "-"], capture_output=True, text=True, encoding="utf-8").stdout
    i = t.find(rotulo)
    if i < 0:
        raise ValueError(f"rótulo não encontrado: {rotulo}")
    letras = []
    for l in t[i: i + 2500].splitlines()[1:]:
        if re.match(r"^\s*\d+(\s+\d+)+\s*$", l):
            continue
        letras.extend(re.sub(r"[^A-E*]", "", l))
        if len(letras) >= 80 or (len(letras) >= 60 and not l.strip()):
            break
    return {k + 1: x for k, x in enumerate(letras)}


def gab_vunesp(nome, codigo):
    t = re.sub(r"\s+", " ", txt(nome))
    i = t.find(f"{codigo}. PROVA OBJETIVA")
    if i < 0:
        raise ValueError(f"prova {codigo} não encontrada em {nome}")
    trecho = t[i: i + 1500]
    trecho = trecho[: trecho.find("VERSÃO 2")] if "VERSÃO 2" in trecho else trecho
    prox = re.search(r"\d{3}\. PROVA", trecho[10:])  # não invadir o gabarito do cargo seguinte
    trecho = trecho[: prox.start() + 10] if prox else trecho
    return {int(n): x for n, x in re.findall(r"\b(\d{1,2}) - ([A-E])\b", trecho)}


def gab_fumarc(nome, caderno):
    t = re.sub(r"\s+", " ", txt(nome))
    i = t.find(f"CADERNO {caderno}")
    fim = t.find("CADERNO", i + 8)
    trecho = t[i: fim if fim > 0 else i + 900]
    g = {}
    for n, x in re.findall(r"\b(\d{2}) (A|B|C|D|NULA|Nula)\b", trecho):
        g[int(n)] = "*" if x.upper() == "NULA" else x
    return g


# ------------------------------------------------------------------ provas
MARCA_TEXTO = re.compile(r"(?im)^(ATENÇÃO|Atenção|Texto\b|TEXTO\b|Leia\b|INSTRUÇÃO|Instrução|Considere o texto|As questões de|Para responder)")


def faixa_texto(bloco):
    m = re.search(r"quest[õo]es\s+(?:de\s+)?(?:n[úu]meros?\s+)?(\d{1,2})\s+(?:a|e)\s+(\d{1,2})", bloco, re.I)
    if m:
        return int(m.group(1)), int(m.group(2))
    m = re.search(r"pr[óo]ximas\s+(\d+|duas|tr[êe]s|quatro|cinco|seis|sete|oito|nove|dez)\s+quest", bloco, re.I)
    if m:
        ext = {"duas": 2, "três": 3, "tres": 3, "quatro": 4, "cinco": 5, "seis": 6, "sete": 7, "oito": 8, "nove": 9, "dez": 10}
        return "prox", int(m.group(1)) if m.group(1).isdigit() else ext[m.group(1).lower()]
    return None


def extrair(t, marca, alt, nalts, total, livre=False):
    pos, achadas = 0, []
    for n in range(1, total + 1):
        m = re.compile(marca(n), re.M).search(t, 0 if livre else pos)
        if not m:
            if livre:
                continue
            break
        achadas.append((n, m.start(), m.end()))
        pos = m.end()
    if livre:  # numeração fora de ordem no texto (layout em colunas): fatia pela posição
        achadas.sort(key=lambda x: x[1])
    res, antes = [], t[: achadas[0][1]] if achadas else ""
    for k, (n, ini, fim) in enumerate(achadas):
        corpo = t[fim: achadas[k + 1][1] if k + 1 < len(achadas) else len(t)]
        idx, p = [], 0
        alt_q = alt if (alt(" ") != "MISTO") else ((lambda L: rf"\({L}\)\s") if re.search(r"\(A\)\s", corpo) else (lambda L: rf"^{L} "))
        for L in "ABCDE"[:nalts]:
            m = re.compile(alt_q(L), re.M).search(corpo, p)
            if not m:
                break
            idx.append(m)
            p = m.end()
        if len(idx) < nalts:
            res.append(dict(num=n, erro="alternativas", bruto=fluir(corpo)[:400], pre=antes))
            antes = ""
            continue
        enun = corpo[: idx[0].start()]
        alts = [corpo[idx[i].end(): idx[i + 1].start() if i < nalts - 1 else len(corpo)] for i in range(nalts)]
        # o que vem depois da última alternativa (cabeçalho de disciplina / texto de apoio) pertence à próxima questão
        linhas = alts[-1].splitlines()
        corte = next((j for j, l in enumerate(linhas) if j and (MARCA_TEXTO.match(l.strip()) or (3 < len(l.strip()) < 70 and l.strip()[:1].isupper() and not l.strip().endswith((".", ",", ";", ")")) and re.match(r"^(Língua|LÍNGUA|Raciocínio|RACIOCÍNIO|Conhecimentos|CONHECIMENTOS|Legislação|LEGISLAÇÃO|Noções|NOÇÕES|Matemática|MATEMÁTICA|Direito|DIREITO|Atualidades|Regimento|Informática|INFORMÁTICA|Ética|Administração Pública)", l.strip())))), None)
        prox = ""
        if corte:
            prox = "\n".join(linhas[corte:])
            alts[-1] = "\n".join(linhas[:corte])
        res.append(dict(num=n, enunciado=fluir(enun), enun_raw=enun.strip(), alts=[fluir(a) for a in alts], pre=antes))
        antes = prox
    return res


def textos_de_apoio(qs):
    textos, atual, restam, fim_faixa = {}, None, 0, 0
    for q in qs:
        bloco = q.pop("pre", "") or ""
        if MARCA_TEXTO.search(bloco) and len(bloco) > 250:
            tid = f"T{len(textos) + 1}"
            textos[tid] = bloco.strip()
            fx = faixa_texto(bloco)
            atual = tid
            if fx and fx[0] == "prox":
                restam, fim_faixa = fx[1], 0
            elif fx:
                restam, fim_faixa = 99, fx[1]
            else:
                restam, fim_faixa = 99, 0
        if atual and restam > 0 and (not fim_faixa or q["num"] <= fim_faixa):
            q["texto"] = atual
            restam -= 1
        elif fim_faixa and q["num"] > fim_faixa:
            atual = None
    return textos


FGV_NUM = lambda n: rf"^\s*{n}\s*(?:\n|\s(?=\S))"
FGV_ALT = lambda L: rf"\({L}\)\s"
RUIDO_COMUM = r"^(Página \d+.*|.*TIPO \d+ ?[–-] ?BRANCA.*|FGV CONHECIMENTO|Realização|Confidencial até o momento da aplicação\.|ALSP\d+/\d+-.*|CMOL\d+.*|www\..*|Caderno de Prova.*|Licensed to .*|.*– (MANHÃ|TARDE)\s*$|.*TIPO \w+ – PÁGINA \d+.*)$"

PROVAS = [
    # id, arquivo prova, banca, órgão, ano, cargo, formato, total, nalts, gabarito (func, args), ti (específicas aproveitáveis?)
    ("aleap20-bd", "FCC - ALE AP - Analista Legislativo - Área Tecnologia da Informação - Especialidade Banco de Dados - 2020", "FCC", "ALEAP", 2020, "Analista Legislativo – TI: Banco de Dados", "fcc", 50, 5, ("fcc",), True),
    ("aleap20-dev", "FCC - ALE AP - Analista Legislativo - Área Tecnologia da Informação - Especialidade Desenvolvimento de Sistemas - 2020", "FCC", "ALEAP", 2020, "Analista Legislativo – TI: Desenvolvimento de Sistemas", "fcc", 50, 5, ("fcc",), True),
    ("aleap20-seg", "FCC - ALE AP - Analista Legislativo Atividade de Tecnologia da Informação - Área Técnico de Segurança da Informação - 2020", "FCC", "ALEAP", 2020, "Analista Legislativo – TI: Segurança da Informação", "fcc", 50, 5, ("fcc",), True),
    ("aleap20-redes", "FCC - ALE AP - Analista Legislativo Tecnologia da Informação - Área Administrador de Rede e Telecomunicações - 2020", "FCC", "ALEAP", 2020, "Analista Legislativo – TI: Administrador de Rede e Telecomunicações", "fcc", 50, 5, ("fcc",), True),
    ("aleam25-apoio", "FGV - ALE AM - Agente Legislativo - Área Técnico de Apoio ao Usuário de Computadores - 2025", "FGV", "ALEAM", 2025, "Agente Legislativo – Técnico de Apoio ao Usuário", "fgv", 60, 5, ("fgvl", "Técnico de apoio ao usuário de computadores - 1", BASE.parent / "provas" / "aleam25-gabarito.pdf"), True),
    ("aleam25-design", "FGV - ALE AM - Analista Legislativo - Área Design Gráfico - 2025", "FGV", "ALEAM", 2025, "Analista Legislativo – Design Gráfico", "fgv", 80, 5, ("fgvl", "Design Gráfico - 1", BASE.parent / "provas" / "aleam25-gabarito.pdf"), False),
    ("alema23-sis", "FGV - ALE MA - Técnico de Gestão Administrativa - Área Analista de Sistemas - 2023", "FGV", "ALEMA", 2023, "Técnico de Gestão Administrativa – Analista de Sistemas", "fgv", 60, 5, ("fgv", "Técnico de Gestão Administrativa - Analista de Sistemas - TIPO 1"), True),
    ("alema23-rede", "FGV - ALE MA - Técnico de Gestão Administrativa - Área Analista de Suporte de Rede - 2023", "FGV", "ALEMA", 2023, "Técnico de Gestão Administrativa – Analista de Suporte de Rede", "fgv", 60, 5, ("fgv", "Técnico de Gestão Administrativa - Analista de Suporte de Rede - TIPO 1"), True),
    ("alero26-engcomp", "FGV - ALE RO - Analista - Área Engenharia da Computação - 2026", "FGV", "ALERO", 2026, "Analista Legislativo – Engenharia da Computação", "fgv", 80, 5, ("fgvl", "Engenharia de Computação - 1 - Turno"), True),
    ("alesc24-sis", "FGV - ALE SC - Analista Legislativo - Área Análise de Sistemas - 2024", "FGV", "ALESC", 2024, "Analista Legislativo III – Analista de Sistemas", "fgv", 80, 5, ("fgv", "ANALISTA LEGISLATIVO III - ANALISTA DE SISTEMAS - TIPO 1"), True),
    ("aleto24-sis", "FGV - ALE TO - Analista Legislativo - Área Análise de Sistemas - 2024", "FGV", "ALETO", 2024, "Analista Legislativo – Análise de Sistemas", "fgv", 70, 5, ("fgv", "Analista Legislativo - Análise de sistema - TIPO 1"), True),
    ("aleto24-suporteinf", "FGV - ALE TO - Analista Legislativo - Área Análise de Suporte em Informática - 2024", "FGV", "ALETO", 2024, "Analista Legislativo – Análise de Suporte em Informática", "fgv", 70, 5, ("fgv", "Analista Legislativo - Análise de Suporte em Informática - TIPO 1"), True),
    ("aleto24-dev", "FGV - ALE TO - Analista Legislativo - Área Desenvolvimento de Sistemas - 2024", "FGV", "ALETO", 2024, "Analista Legislativo – Desenvolvimento de Sistemas", "fgv", 70, 5, ("fgv", "Analista Legislativo - Desenvolvimento de Sistema - TIPO 1"), True),
    ("aleto24-web", "FGV - ALE TO - Analista Legislativo - Área Web Designer - 2024", "FGV", "ALETO", 2024, "Analista Legislativo – Web Designer", "fgv", 70, 5, ("fgv", "Analista Legislativo - Web Designer - TIPO 1"), True),
    ("aleto24-suportetec", "FGV - ALE TO - Suporte Técnico em Informática - 2024", "FGV", "ALETO", 2024, "Analista Legislativo – Suporte Técnico em Informática", "fgv", 70, 5, ("fgv", "Analista Legislativo - Suporte Técnico em Informática - TIPO 1"), True),
    ("aleto24-design", "FGV - ALE TO - Técnico Legislativo - Área Design Gráfico - 2024", "FGV", "ALETO", 2024, "Técnico Legislativo – Design Gráfico", "fgv", 60, 5, ("fgv", "Técnico Legislativo - Técnico em Design Gráfico - TIPO 1"), False),
    ("alep24-dev", "FGV - Assembleia Legislativa do Paraná - Analista Legislativo - Área Desenvolvimento de Sistemas - 2024", "FGV", "ALEP", 2024, "Analista Legislativo – Desenvolvedor de Sistemas", "fgv", 70, 5, ("fgv", "Analista Legislativo - Desenvolvedor de Sistemas - TIPO 1"), True),
    ("cmfor24-info", "FGV - Câmara de Fortaleza - Analista de Informática - 2024", "FGV", "Câmara de Fortaleza", 2024, "Analista de Informática", "fgv", 70, 5, ("fgv", "Analista de Informática - TIPO 1"), True),
    ("cd24-xiv", "FGV - Câmara dos Deputados - Analista Legislativo - Consultor Legislativo - Área XIV Tarde - 2024", "FGV", "Câmara dos Deputados", 2024, "Consultor Legislativo – Área XIV (C&T, Comunicação, Informática, Telecom)", "fgv", 70, 5, ("fgv", "Consultor Legislativo - Área XIV - TIPO 1"), True),
    ("sf22-sis", "FGV - SF - Analista de Informática Legislativa - Área Análise de Sistemas - 2022", "FGV", "Senado Federal", 2022, "Analista Legislativo – Informática Legislativa: Análise de Sistemas", "fgv", 70, 5, ("fgv", "Informática Legislativa - Análise de Sistemas - TIPO 1"), True),
    ("sf22-consultor", "FGV - SF - Consultor Legislativo - Área Comunicações e Tecnologia da Informação - 2022", "FGV", "Senado Federal", 2022, "Consultor Legislativo – Comunicações e TI", "fgv", 100, 5, ("fgv", "Consultor Legislativo - AL - Comunicações e Tecnologia da Informação - TIPO 1"), True),
    ("almg23-dev", "FUMARC - ALE MG - Analista de Sistemas - Área Desenvolvimento de Sistemas - 2023", "FUMARC", "ALMG", 2023, "Analista de Sistemas – Área I: Desenvolvimento de Sistemas", "fumarc", 60, 4, ("fumarc", "204"), True),
    ("alesp22-infra", "VUNESP - ALE SP - Analista - Área Infraestrutura de TI - 2022", "VUNESP", "ALESP", 2022, "Analista Legislativo – Infraestrutura de TI", "vunesp", 60, 5, ("vunesp", "023"), True),
    ("alesp22-suporte", "VUNESP - ALE SP - Analista - Área Suporte Técnico - 2022", "VUNESP", "ALESP", 2022, "Analista Legislativo – Suporte Técnico", "vunesp", 60, 5, ("vunesp", "030"), True),
    ("alesp22-dba", "VUNESP - ALE SP - Analista Legislativo - Área Administrador de Banco de Dados - 2022", "VUNESP", "ALESP", 2022, "Analista Legislativo – Administrador de Banco de Dados", "vunesp", 60, 5, ("vunesp", "010"), True),
    ("alesp22-dev", "VUNESP - ALE SP - Analista Legislativo - Área Análise de Desenvolvimento - 2022", "VUNESP", "ALESP", 2022, "Analista Legislativo – Análise de Desenvolvimento", "vunesp", 60, 5, ("vunesp", "011"), True),
    ("alesp22-web", "VUNESP - ALE SP - Analista Legislativo - Área Web Designer - 2022", "VUNESP", "ALESP", 2022, "Analista Legislativo – Web Designer", "vunesp", 60, 5, ("vunesp", "031"), True),
    ("olimpia22-sis", "VUNESP - Câmara da Estância Turística de Olímpia - Analista de Sistemas - 2022", "VUNESP", "Câmara de Olímpia", 2022, "Analista de Sistemas", "vunesp", 50, 5, ("vunesp", "003"), True),
    ("simulado-alepe", "Simulado Detonando ALEPE", "FGV (simulado)", "ALEPE (simulado)", 2026, "Técnico Legislativo — simulado preparatório", "simulado", 80, 5, ("nenhum",), True),
]

FORMATOS = {
    "fgv": (FGV_NUM, FGV_ALT),
    "simulado": (FGV_NUM, lambda L: "MISTO"),
    "fcc": (lambda n: rf"^{n}\.\s", FGV_ALT),
    "vunesp": (lambda n: rf"^{n:02d}\.\s", FGV_ALT),
    "fumarc": (lambda n: rf"^QUESTÃO {n:02d}\s*$", FGV_ALT),
}

ARQ_GAB = lambda nome: nome + ("_Gabarito.PDF" if (SRC / (nome + "_Gabarito.PDF")).exists() else "_Gabarito.pdf")
ARQ_PROVA = lambda nome: nome + "_Prova.pdf" if (SRC / (nome + "_Prova.pdf")).exists() else nome + ".pdf"


def main():
    # enunciados já publicados no app (para evitar duplicatas)
    vistos = set()
    for f in (BASE.parent / "provas" / "extraidas").glob("*.json"):
        for q in json.loads(f.read_text(encoding="utf-8"))["questoes"]:
            if q.get("enunciado"):
                vistos.add(chave(q["enunciado"]))
    rel = []
    for pid, nome, banca, orgao, ano, cargo, fmt, total, nalts, gcfg, ti in PROVAS:
        t = txt(ARQ_PROVA(nome))
        t = "\n".join(l for l in t.splitlines() if not re.match(RUIDO_COMUM, l.strip()))
        marca, alt = FORMATOS[fmt]
        # começa no primeiro bloco de conteúdo (evita capa)
        ini = min([p for p in (t.find("Língua Portuguesa"), t.find("LÍNGUA PORTUGUESA"), t.find("Conhecimentos Gerais"), t.find("CONHECIMENTOS GERAIS"), t.find("Conhecimentos Básicos"), t.find("MÓDULO I")) if p >= 0] or [0])
        qs = extrair(t[ini:], marca, alt, nalts, total, livre=(fmt in ("vunesp", "simulado")))
        qs.sort(key=lambda q: q["num"])
        textos = textos_de_apoio(qs)
        g = {}
        if gcfg[0] == "fcc":
            g = gab_fcc(ARQ_GAB(nome))
        elif gcfg[0] == "fgv":
            g = gab_fgv(ARQ_GAB(nome), gcfg[1])
        elif gcfg[0] == "fgvl":
            g = gab_fgv_layout(gcfg[2] if len(gcfg) > 2 else SRC / ARQ_GAB(nome), gcfg[1])
        elif gcfg[0] == "vunesp":
            g = gab_vunesp(ARQ_GAB(nome), gcfg[1])
        elif gcfg[0] == "fumarc":
            g = gab_fumarc(ARQ_GAB(nome), gcfg[1])
        dups = 0
        for q in qs:
            q["gabarito"] = g.get(q["num"])
            q["anulada"] = q["gabarito"] == "*"
            if q.get("enunciado"):
                k = chave(q["enunciado"])
                if k in vistos:
                    q["dup"] = True
                    dups += 1
                vistos.add(k)
        meta = dict(orgao=orgao, ano=ano, banca=banca, cargo=cargo, ti=ti, nalts=nalts)
        if pid == "simulado-alepe":
            meta["gabarito"] = "elaborado"
        (OUT / f"{pid}.json").write_text(json.dumps(dict(meta=meta, textos=textos, questoes=qs), ensure_ascii=False, indent=1), encoding="utf-8")
        falhas = [q["num"] for q in qs if q.get("erro")]
        rel.append(f"{pid:20s} q={len(qs):3d}/{total} gab={len(g):3d} dup={dups:3d} textos={len(textos)} falhas={falhas}")
    print("\n".join(rel))


if __name__ == "__main__":
    main()
