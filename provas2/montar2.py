"""Junta provas2/extraidas/*.json + provas2/anotacoes/*.txt e gera app/js/data/questoes-reais-2.js.

Regras (as mesmas de provas/montar.py, com acréscimos):
- questões marcadas "dup" (gerais repetidas entre cargos ou já publicadas) não são republicadas,
  mas entram na sequência da prova completa (modo "Provas reais") pelo id da primeira publicação;
- SKIP, anuladas e questões com erro de extração ficam de fora;
- toda questão publicada precisa de anotação; faltas interrompem o build;
- provas FUMARC têm 4 alternativas;
- simulado sem gabarito oficial: a anotação traz o campo GAB=X e a questão recebe o aviso "gabarito elaborado pelo app".

Formato da anotação: num|tópico|assunto|comentário[|enunciado substituto[|alternativas ;; separadas]][|GAB=X]  ou  num|SKIP|motivo
"""
import hashlib, html, json, re, sys, unicodedata
from pathlib import Path

BASE = Path(__file__).parent
APP = BASE.parent / "app" / "js" / "data"
ANTIGO = APP / "questoes-reais.js"

# ordem de publicação = ordem da lista (as gerais repetidas ficam com a primeira prova do concurso)
PROVAS = [
    ("aleap20-bd", "Analista – Banco de Dados"),
    ("aleap20-dev", "Analista – Desenvolvedor de Sistemas"),
    ("aleap20-seg", "Técnico – Segurança da Informação"),
    ("aleap20-redes", "Técnico – Redes e Telecomunicações"),
    ("alema23-sis", "Analista de Sistemas"),
    ("alema23-rede", "Analista de Redes"),
    ("aleam25-apoio", "Técnico de Apoio ao Usuário"),
    ("aleam25-design", "Design Gráfico (gerais e informática)"),
    ("alero26-engcomp", "Engenharia de Computação"),
    ("aleto24-sis", "Analista de Sistemas"),
    ("aleto24-dev", "Desenvolvedor"),
    ("aleto24-suporteinf", "Suporte de Infraestrutura"),
    ("aleto24-web", "Web Designer"),
    ("aleto24-suportetec", "Assistente – Suporte Técnico"),
    ("aleto24-design", "Design Gráfico (gerais e informática)"),
    ("alep24-dev", "Analista de Desenvolvimento"),
    ("alesc24-sis", "Analista de Sistemas"),
    ("almg23-dev", "Analista de Sistemas – Desenvolvimento"),
    ("alesp22-infra", "Infraestrutura de TI"),
    ("alesp22-suporte", "Suporte Técnico"),
    ("alesp22-dba", "Administração de Banco de Dados"),
    ("alesp22-dev", "Análise de Desenvolvimento"),
    ("alesp22-web", "Webdesigner"),
    ("sf22-sis", "Análise de Sistemas"),
    ("sf22-consultor", "Consultor – Comunicações e TI"),
    ("cd24-xiv", "Consultor – Área XIV (C&T e Comunicação)"),
    ("cmfor24-info", "Analista de Informática"),
    ("olimpia22-sis", "Analista de Sistemas"),
    ("simulado-alepe", "Simulado preparatório ALEPE 2026 (estilo FGV, sem gabarito oficial)"),
]

# textos de apoio: faixa de questões de cada texto, conferida à mão (a detecção automática erra em vários cadernos)
TEXTOS_FAIXA = {
    "aleap20-bd": {"T1": (1, 5), "T2": (6, 10)},
    "alep24-dev": {"T1": (62, 62), "T2": (65, 66)},
    "alesp22-infra": {"T1": (3, 9)},
    "aleto24-suporteinf": {"T1": (64, 65)},
    "olimpia22-sis": {"T1": (3, 4), "T2": (12, 14)},
    "sf22-sis": {"T1": (5, 6)},
}
INICIO_TEXTO = re.compile(r"(Atenção|ATENÇÃO|Leia o texto|Para responder)")

TOPICOS = {"bd", "engsw", "agil", "redes", "seg", "dev", "arq", "so", "devops", "gov", "lgpd", "bi", "bpm", "alg", "aces",
           "port", "rlm", "const", "adm", "leg", "legest"}

# cabeçalhos/rodapés de página grudados no fim de alternativas e enunciados
CABECALHO = re.compile(
    r"\s+(?:ASSEMBLEIA LEGISLATIVA D[OAE]|CÂMARA MUNICIPAL DE|CÂMARA DOS DEPUTADOS –|FGV Assessoramento|FGV E1CNS|FGV CONHECIMENTO|"
    r"MÓDULO DE|BLOCO I|000000−PG|_{15,}|\d+ ALSP\d|ALSP\d{4}/|\d+ COLI\d|COLI\d{4}/|\d+ Redação|RAS C U NHO|\d* ?PROVA DE [A-ZÇÃÉÍ ]+|"
    r"Tipo \w+ – Página|ANALISTA LEGISLATIVO \(|[A-ZÇÃÉÍ ()]+– (?:MANHÃ|TARDE) TIPO|[-]).*$", re.S)
SECAO = re.compile(
    r"(?<=[.;:!?)%\d])\s+(?:História e Geografia|Geografia e História|Constituição do Estado|Lei Orgânica Municipal|Conhecimentos? [A-ZÉ]|"
    r"Organização do Poder Legislativo|PRINCÍPIOS DA ADMINISTRAÇÃO PÚBLICA|Avaliação de Políticas Públicas|Processo Legislativo Constitucional|"
    r"Read Text|Raciocínio Lógico|Legislação|Língua Portuguesa|Noções de|Informática|Atualidades|conhecimentos específicos)[^.;:!?]{0,70}$")
RODAPE_SENADO = re.compile(r"\s+SENADO FEDERAL - EDITAL.*$", re.S)
TOPO = re.compile(r"^ASSEMBLEIA LEGISLATIVA DO ESTADO DE PERNAMBUCO\s+")


def chave(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = re.sub(r"[^a-z0-9]", "", s)
    return hashlib.md5(s[:220].encode()).hexdigest()


def limpar(s):
    s = re.sub("­\\s*", "", s)  # hifenização de fim de linha
    s = TOPO.sub("", s)
    s = CABECALHO.sub("", s)
    s = RODAPE_SENADO.sub("", s)
    s = SECAO.sub("", s)
    return s.strip()


def ler_anotacoes(nome):
    res = {}
    arq = BASE / "anotacoes" / f"{nome}.txt"
    if not arq.exists():
        return res
    for linha in arq.read_text(encoding="utf-8").splitlines():
        if not linha.strip() or linha.startswith("#"):
            continue
        partes = linha.split("|")
        num = int(partes[0])
        if partes[1] == "SKIP":
            res[num] = {"skip": partes[2] if len(partes) > 2 else ""}
            continue
        gab = [p for p in partes[4:] if re.fullmatch(r"GAB=[A-E]", p.strip())]
        partes = [p for p in partes if p not in gab]
        a = {"t": partes[1], "assunto": partes[2], "com": partes[3]}
        if gab:
            a["gab"] = gab[0].strip()[-1]
        if len(partes) > 4 and partes[4].strip():
            a["enun"] = partes[4].replace("\\n", "\n")
        if len(partes) > 5 and partes[5].strip():
            a["alts"] = [x.strip() for x in partes[5].split(" ;; ")]
        res[num] = a
    return res


def chaves_antigas():
    """Mapeia chave(enunciado) -> id das questões já publicadas em questoes-reais.js (para as provas completas)."""
    txt = ANTIGO.read_text(encoding="utf-8")
    lista = json.loads(txt[txt.index("concat(") + 7: txt.rindex(");")])
    return {chave(html.unescape(re.sub(r"<[^>]+>", " ", q["enunciado"]))): q["id"] for q in lista}


def eh_codigo(s):
    return bool(re.search(r"[{};]|def |print\(|SELECT|=>|</", s))


def main():
    publicadas = chaves_antigas()
    saida, textos, faltas, provas_meta = [], {}, [], []
    for prova, sigla in PROVAS:
        d = json.loads((BASE / "extraidas" / f"{prova}.json").read_text(encoding="utf-8"))
        meta = d["meta"]
        nalts = meta.get("nalts", 5)
        anot = ler_anotacoes(prova)
        ids_prova = []
        for q in d["questoes"]:
            n = q["num"]
            if q.get("erro") or q.get("anulada") or "alts" not in q:
                continue
            k = chave(q["enunciado"])
            if q.get("dup"):
                if k in publicadas:
                    ids_prova.append(publicadas[k])
                continue
            a = anot.get(n)
            if a is None:
                faltas.append(f"{prova} #{n}")
                continue
            if "skip" in a:
                continue
            if a["t"] not in TOPICOS:
                faltas.append(f"{prova} #{n}: tópico inválido {a['t']}")
                continue
            gab = a.get("gab") or q.get("gabarito")
            if not gab or gab not in "ABCDE"[:nalts]:
                faltas.append(f"{prova} #{n}: sem gabarito")
                continue
            alts = a.get("alts") or [limpar(x) for x in q["alts"]]
            if len(alts) != nalts:
                faltas.append(f"{prova} #{n}: {len(alts)} alternativas")
                continue
            bruto = q.get("enun_raw", "") if eh_codigo(q.get("enun_raw", "")) else q["enunciado"]
            enun = html.escape(limpar(bruto))
            if meta["banca"] in ("FUMARC", "VUNESP"):  # número de página grudado no fim
                enun = re.sub(r"(?<=[^\d\s]) \d{1,2}$", "", enun)
                alts = [re.sub(r"(?<=[^\d\s]) \d{1,2}$", "", x) for x in alts]
            if "enun" in a:  # "+texto" acrescenta um preâmbulo (ex.: esquema que estava em figura)
                enun = html.escape(a["enun"][1:]) + "\n\n" + enun if a["enun"].startswith("+") else a["enun"]
            qid = f"{prova}-{n:02d}"
            cargo = meta["cargo"].replace("  ", " – ")
            item = dict(id=qid, t=a["t"], assunto=a["assunto"], banca=meta["banca"].replace(" (simulado)", ""), tipo="me", dif=2, real=True,
                        prova=f"{meta['orgao']} {meta['ano']}", base=f"{meta['banca']} · {meta['orgao']} {meta['ano']} · {cargo} · Questão {n}",
                        enunciado=enun, alts=[html.escape(x) for x in alts], correta="ABCDE".index(gab), exp=[], com=html.escape(a["com"]))
            if meta.get("gabarito") == "elaborado":
                item["prova"] = "Simulado ALEPE 2026"
                item["base"] = f"Simulado preparatório ALEPE 2026 (estilo FGV) · Técnico Legislativo · Questão {n}"
                item["obs"] = "Simulado preparatório: sem gabarito oficial — gabarito e comentário elaborados pelo app"
                item["simulado"] = True
            elif meta.get("gabarito") == "preliminar":
                item["obs"] = "Gabarito preliminar da banca"
            for tk, (ini, fim) in TEXTOS_FAIXA.get(prova, {}).items():
                if ini <= n <= fim:
                    tid = f"{prova}-{tk}"
                    bruto = d["textos"][tk]
                    m = INICIO_TEXTO.search(bruto)
                    bruto = bruto[m.start():] if m else bruto
                    linhas = [l for l in bruto.splitlines() if not CABECALHO.match(" " + l) and not re.fullmatch(r"\s*\d{1,2}\s*", l)]
                    textos[tid] = html.escape("\n".join(limpar(l) if l.strip() else l for l in linhas).strip())
                    item["texto"] = tid
            saida.append(item)
            publicadas.setdefault(k, qid)
            ids_prova.append(qid)
        nome = sigla if meta.get("gabarito") == "elaborado" else f"{meta['banca']} · {meta['orgao']} {meta['ano']} · {sigla}"
        provas_meta.append(dict(id=prova, nome=nome, ids=ids_prova,
                                **({"simulado": True} if meta.get("gabarito") == "elaborado" else {})))
    if faltas:
        print(f"ANOTAÇÕES FALTANDO ({len(faltas)}):", faltas[:80])
        sys.exit(1)
    js = ("// GERADO por provas2/montar2.py — questões reais de provas legislativas de TI (2020–2026) e simulado preparatório.\n"
          "// Comentários elaborados para este app. Não editar à mão: altere provas2/anotacoes/*.txt e rode o script.\n"
          f"window.TEXTOS = Object.assign(window.TEXTOS || {{}}, {json.dumps(textos, ensure_ascii=False)});\n"
          f"window.PROVAS_REAIS = (window.PROVAS_REAIS || []).concat({json.dumps(provas_meta, ensure_ascii=False)});\n"
          f"window.QUESTOES = (window.QUESTOES || []).concat({json.dumps(saida, ensure_ascii=False, indent=0)});\n")
    (APP / "questoes-reais-2.js").write_text(js, encoding="utf-8")
    por_t, por_b = {}, {}
    for q in saida:
        por_t[q["t"]] = por_t.get(q["t"], 0) + 1
        por_b[q["banca"]] = por_b.get(q["banca"], 0) + 1
    print(f"{len(saida)} questões publicadas; {len(textos)} textos; {len(provas_meta)} provas")
    print("por banca:", por_b)
    print("por tópico:", dict(sorted(por_t.items(), key=lambda x: -x[1])))


if __name__ == "__main__":
    main()
