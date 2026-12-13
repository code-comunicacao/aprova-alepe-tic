"""Extrai questões objetivas dos cadernos (pdftotext -raw) e associa o gabarito oficial.

Uso: python extrair.py  -> gera extraidas/<prova>.json e um relatório no stdout.
"""
import json, re, subprocess, sys, unicodedata
from pathlib import Path

BASE = Path(__file__).parent
OUT = BASE / "extraidas"
OUT.mkdir(exist_ok=True)

# prova -> (pdf, total de questões, arquivo de gabarito, rótulo do cargo no gabarito, metadados)
PROVAS = {
    "aleam25-sistema":    ("aleam25-sistema.pdf", 80, "aleam25-gabarito.pdf", "Analista Legislativo - Analista de Sistema - 1", dict(orgao="ALEAM", ano=2025, banca="FGV", cargo="Analista Legislativo – Analista de Sistema")),
    "aleam25-programador":("aleam25-programador.pdf", 80, "aleam25-gabarito.pdf", "Analista Legislativo - Programador - 1", dict(orgao="ALEAM", ano=2025, banca="FGV", cargo="Analista Legislativo – Programador")),
    "aleam25-redes":      ("aleam25-redes.pdf", 80, "aleam25-gabarito.pdf", "Analista de Redes de Comunicação de Dados - 1", dict(orgao="ALEAM", ano=2025, banca="FGV", cargo="Analista Legislativo – Analista de Redes de Comunicação de Dados")),
    "alero26-ads":        ("alero26-ads.pdf", None, "alero26-gabarito.pdf", "Tecnologia da Informação - Análise e Desenvolvimento de Sistemas - 1", dict(orgao="ALERO", ano=2026, banca="FGV", cargo="Analista Legislativo – TI: Análise e Desenvolvimento de Sistemas")),
    "alero26-bd":         ("alero26-bd.pdf", None, "alero26-gabarito.pdf", "Tecnologia da Informação - Banco de Dados - 1", dict(orgao="ALERO", ano=2026, banca="FGV", cargo="Analista Legislativo – TI: Banco de Dados")),
    "alero26-redes":      ("alero26-redes.pdf", None, "alero26-gabarito.pdf", "Tecnologia da Informação - Infraestrutura de Redes e Comunicação - 1", dict(orgao="ALERO", ano=2026, banca="FGV", cargo="Analista Legislativo – TI: Infraestrutura de Redes e Comunicação")),
    "alego26-dados":      ("alego26-dados.pdf", None, "alego26-gabarito.pdf", "Analista de Ciência de Dados - 1", dict(orgao="ALEGO", ano=2026, banca="FGV", cargo="Analista Legislativo – Analista de Ciência de Dados")),
    "alego26-projetos":   ("alego26-projetos.pdf", None, "alego26-gabarito.pdf", "Analista de Gerenciamento de Projetos de TI - 1", dict(orgao="ALEGO", ano=2026, banca="FGV", cargo="Analista Legislativo – Gerenciamento de Projetos de TI")),
    "alego26-sistemas":   ("alego26-sistemas.pdf", None, "alego26-gabarito.pdf", "Legislativo - Analista de Sistemas - 1", dict(orgao="ALEGO", ano=2026, banca="FGV", cargo="Analista Legislativo – Analista de Sistemas")),
    "alego26-infra":      ("alego26-infra.pdf", None, "alego26-gabarito.pdf", "Analista de Infraestrutura - 1", dict(orgao="ALEGO", ano=2026, banca="FGV", cargo="Analista Legislativo – Analista de Infraestrutura")),
    "alego26-dev":        ("alego26-dev.pdf", None, "alego26-gabarito.pdf", "Desenvolvedor de Sistemas - 1", dict(orgao="ALEGO", ano=2026, banca="FGV", cargo="Analista Legislativo – Desenvolvedor de Sistemas")),
}

RUIDO = re.compile(r"^(ASSEMBLEIA LEGISLATIVA.*|FGV CONHECIMENTO|.*TIPO \w+ – PÁGINA \d+.*|.*– (MANHÃ|TARDE)\s*$|ANALISTA LEGISLATIVO.*– (MANHÃ|TARDE).*|Realização|EDITAL N.*)$")


def texto(pdf, modo="-raw"):
    return subprocess.run(["pdftotext", "-enc", "UTF-8", modo, str(BASE / pdf), "-"], capture_output=True, text=True, encoding="utf-8").stdout


def limpar(t):
    linhas = [l for l in t.splitlines() if not RUIDO.match(l.strip())]
    return "\n".join(linhas)


def extrair(t, total):
    # descarta a capa: começa no primeiro "Conhecimentos" / "Língua Portuguesa"
    i0 = min([p for p in (t.find("Língua Portuguesa"), t.find("Conhecimentos Básicos"), t.find("Conhecimentos Gerais")) if p >= 0] or [0])
    t = t[i0:]
    pos, n, achadas = 0, 1, []
    while True:
        m = re.compile(rf"(?m)^\s*{n}\s*(?:\n|\s(?=\S))").search(t, pos)
        if not m:
            break
        achadas.append((n, m.start(), m.end()))
        pos, n = m.end(), n + 1
        if total and n > total:
            break
    questoes = []
    if achadas:  # texto de apoio que antecede a questão 1
        questoes.append((0, t[: achadas[0][1]], ""))
    for k, (num, ini, fim) in enumerate(achadas):
        corpo = t[fim: achadas[k + 1][1] if k + 1 < len(achadas) else len(t)]
        cab = t[ini - 400 if ini > 400 else 0: ini]
        questoes.append((num, corpo, cab))
    return questoes


def separar_alts(corpo):
    idx = []
    pos = 0
    for L in "ABCDE":
        m = re.compile(rf"\({L}\)\s").search(corpo, pos)
        if not m:
            return None, None
        idx.append(m)
        pos = m.end()
    enun = corpo[: idx[0].start()]
    alts = [corpo[idx[i].end(): idx[i + 1].start() if i < 4 else len(corpo)] for i in range(5)]
    return enun, alts


def fluir(s):
    s = re.sub(r"-\n(?=[a-zà-ú])", "", s)  # hifenização no fim da linha
    s = re.sub(r"\s*\n\s*", " ", s)
    return re.sub(r"\s{2,}", " ", s).strip()


DISCIPLINAS = ["Língua Portuguesa", "Raciocínio Lógico", "Legislação", "Conhecimentos Específicos", "Língua Inglesa", "Noções de", "Direito", "Regimento", "Constituição", "Estatuto", "Administração Pública", "Ética", "Atualidades", "Realidade", "Informática"]


def disciplina(cab, anterior):
    achado = anterior
    for linha in cab.splitlines():
        l = linha.strip()
        if 3 < len(l) < 90 and any(l.startswith(d) for d in DISCIPLINAS) and not l.endswith(".") and "(" not in l:
            achado = l
    return achado


MARCA_TEXTO = re.compile(r"(?im)^(ATENÇÃO|Texto\b|Leia o texto|Leia atentamente|Considere o texto|As questões|Instruções)")


def eh_cabecalho(l):
    l = l.strip()
    return (3 < len(l) < 90 and any(l.startswith(d) for d in DISCIPLINAS) and not l.endswith(".") and "(" not in l) or l.startswith("MÓDULO")


def cortar_cauda(alt):
    """Separa da última alternativa o que já pertence ao bloco seguinte (cabeçalho de disciplina ou texto de apoio)."""
    linhas = alt.splitlines()
    for i, l in enumerate(linhas):
        if i and (eh_cabecalho(l) or MARCA_TEXTO.match(l.strip())):
            return "\n".join(linhas[:i]), "\n".join(linhas[i:])
    return alt, ""


def gabarito(pdf, rotulo):
    t = texto(pdf, "-layout")
    i = t.find(rotulo)
    if i < 0:
        return None
    bloco = t[i: i + 2500].splitlines()[1:]
    letras = []
    for l in bloco:
        if re.match(r"^\s*\d+(\s+\d+)+\s*$", l):
            continue
        s = re.sub(r"[^A-E*]", "", l)
        if s:
            letras.extend(s)
        if len(letras) >= 80 or (l.strip() == "" and len(letras) >= 60 and letras and len(letras) % 10 == 0 and len(letras) >= 70):
            break
    return letras


def main():
    rel = []
    for nome, (pdf, total, gpdf, rot, meta) in PROVAS.items():
        t = limpar(texto(pdf))
        qs = extrair(t, total)
        gab = gabarito(gpdf, rot)
        disc, saida, falhas = "", [], 0
        textos, texto_atual, restam, pendente = {}, None, 0, ""

        def abrir_texto(bloco):
            nonlocal texto_atual, restam
            linhas = [l for l in bloco.splitlines() if not eh_cabecalho(l)]
            corpo = "\n".join(linhas).strip()
            if MARCA_TEXTO.search(corpo) and len(corpo) > 200:
                tid = f"T{len(textos) + 1}"
                textos[tid] = corpo
                m = re.search(r"próximas?\s+(\d+|duas|três|quatro|cinco|seis|sete|oito|nove|dez)\s+questões", corpo, re.I)
                ext = {"duas": 2, "três": 3, "quatro": 4, "cinco": 5, "seis": 6, "sete": 7, "oito": 8, "nove": 9, "dez": 10}
                restam = (int(m.group(1)) if m.group(1).isdigit() else ext[m.group(1).lower()]) if m else 99
                texto_atual = tid

        for num, corpo, cab in qs:
            if num == 0:
                abrir_texto(corpo)
                continue
            disc_ant = disc
            disc = disciplina(cab, disc)
            if disc != disc_ant and pendente == "":
                texto_atual = None
            if pendente:
                texto_atual = None
                abrir_texto(pendente)
                pendente = ""
            enun, alts = separar_alts(corpo)
            if enun is None:
                falhas += 1
                saida.append(dict(num=num, erro="alternativas não encontradas", bruto=fluir(corpo)[:600], disciplina=disc))
                continue
            alts[4], pendente = cortar_cauda(alts[4])
            g = gab[num - 1] if gab and num - 1 < len(gab) else None
            q = dict(num=num, disciplina=disc, enunciado=fluir(enun), enun_raw=enun.strip(), alts=[fluir(a) for a in alts],
                     gabarito=g, anulada=(g == "*"))
            if texto_atual and restam > 0:
                q["texto"] = texto_atual
                restam -= 1
            saida.append(q)
        (OUT / f"{nome}.json").write_text(json.dumps(dict(meta=meta, textos=textos, questoes=saida), ensure_ascii=False, indent=1), encoding="utf-8")
        rel.append(f"{nome}: {len(qs)} questões, gabarito {len(gab) if gab else 'NÃO ENCONTRADO'}, falhas {falhas}")
    print("\n".join(rel))


if __name__ == "__main__":
    main()
