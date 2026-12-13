// Discursivas REAIS aplicadas pela FGV na ALEGO 2026 (prova da tarde, 2 questões por cargo de TI).
// Os enunciados são os oficiais; os espelhos e padrões de resposta foram elaborados para este app
// (a banca não publica o padrão de resposta das discursivas).
window.DISCURSIVAS = window.DISCURSIVAS || [];
window.DISCURSIVAS.push(
{
  id: "r-go-dev-1", t: "seg", banca: "FGV", real: true, fonte: "FGV · ALEGO 2026 · Desenvolvedor de Sistemas · Discursiva 1",
  titulo: "Blockchain: características e redes públicas × privadas",
  formato: "Discursiva real — FGV (até 30 linhas)", linhas: "até 30 linhas",
  enunciado: `Nos últimos anos, novas tecnologias têm revolucionado diversas áreas da sociedade [...]. Entre essas inovações, uma tecnologia tem ganhado destaque por sua capacidade de alterar modelos de governança e gestão de dados em diferentes setores. Sua aplicação vai além das finanças, estendendo-se à saúde, à logística e à administração pública.
<br><br>Dito isto, faça o que se pede a seguir:
<ol><li>Cite 4 características fundamentais da tecnologia Blockchain.</li><li>Descreva as características elencadas acima.</li><li>Discorra sobre a principal diferença entre as Blockchain públicas e privadas.</li></ol>`,
  rubrica: [
    { item: "1–2) Quatro características citadas e descritas", peso: 60, desc: "Descentralização (registro distribuído entre nós, sem autoridade central), imutabilidade (encadeamento por hash; alterar um bloco invalida os seguintes), segurança/criptografia (hash e assinaturas digitais), consenso (PoW/PoS para validar), transparência/rastreabilidade.",
      grupos: [["descentraliz","distribuíd","sem autoridade central","nós","nodes"],["imutabil","não pode ser alterad","inalterável"],["criptograf","hash","assinatura"],["consenso","proof of work","pow","proof of stake","pos"],["transparên","rastreab","auditáv"]] },
    { item: "3) Pública × privada", peso: 30, desc: "Pública: aberta (permissionless), qualquer um participa, lê e valida (Bitcoin, Ethereum). Privada/permissionada: acesso restrito a participantes autorizados, governança por uma organização ou consórcio, maior desempenho e privacidade, menor descentralização.",
      grupos: [["públic"],["privad","permissionad"],["qualquer","aberta","permissionless"],["autorizad","restrit","convidad","consórcio"]] },
    { item: "Expressão escrita", peso: 10, desc: "Norma-padrão, coesão, terminologia técnica correta.", grupos: [] }
  ],
  padrao: `<p><b>1 e 2.</b> Quatro características fundamentais da blockchain: <b>(a) Descentralização</b> — o registro é replicado entre vários nós de uma rede ponto a ponto, sem autoridade central que o controle; cada nó mantém uma cópia do livro-razão. <b>(b) Imutabilidade</b> — cada bloco guarda o <i>hash</i> do bloco anterior; alterar qualquer transação muda o hash daquele bloco e quebra o encadeamento de todos os seguintes, o que torna a adulteração detectável e, na prática, inviável. <b>(c) Segurança criptográfica</b> — funções hash garantem integridade e as transações são assinadas digitalmente com a chave privada do emissor, assegurando autenticidade e não repúdio. <b>(d) Mecanismo de consenso</b> — protocolos como <i>Proof of Work</i> ou <i>Proof of Stake</i> fazem os nós concordarem sobre quais blocos são válidos, sem precisar confiar uns nos outros. (Também valem: transparência e rastreabilidade das transações.)</p>
<p><b>3.</b> A diferença principal está no <b>controle de acesso e de participação</b>. Na blockchain <b>pública</b> (<i>permissionless</i>), como Bitcoin e Ethereum, qualquer pessoa pode ler, transacionar e participar da validação; a descentralização é máxima, mas o desempenho é menor e o consenso, mais custoso. Na <b>privada</b> (permissionada), a participação é restrita a membros autorizados e governada por uma organização ou consórcio, o que dá mais privacidade, desempenho e controle — adequado, por exemplo, ao registro de atos de um órgão público —, à custa de menor descentralização.</p>`,
  dicas: ["Numere a resposta conforme os itens 1, 2 e 3: a FGV corrige por item.", "Cite as 4 características pelo nome antes de descrevê-las.", "A palavra-chave do item 3 é PERMISSÃO (quem pode participar e validar)."]
},
{
  id: "r-go-dev-2", t: "engsw", banca: "FGV", real: true, fonte: "FGV · ALEGO 2026 · Desenvolvedor de Sistemas · Discursiva 2",
  titulo: "Pilares da Orientação a Objetos e encapsulamento",
  formato: "Discursiva real — FGV (até 30 linhas)", linhas: "até 30 linhas",
  enunciado: `A ALEGO busca assegurar que os profissionais envolvidos possuam uma compreensão sólida dos fundamentos da orientação a objetos. Nesse contexto, disponha sobre o seguinte:
<ol><li>Enumere e descreva os pilares da Programação Orientada a Objetos.</li><li>Diga qual pilar da Programação Orientada a Objetos o código apresentado se refere, de forma mais evidente, e qual é a justificativa para essa associação.</li></ol>
<pre>public class Produto {
    private double preco;
    public double getPreco() { return preco; }
    public void setPreco(double preco) {
        if (preco > 0) { this.preco = preco; }
    }
}</pre>`,
  rubrica: [
    { item: "1) Quatro pilares descritos", peso: 50, desc: "Abstração (representar apenas o essencial), encapsulamento (ocultar estado interno e expor operações controladas), herança (reuso e especialização: subclasse herda de superclasse), polimorfismo (mesma interface, comportamentos diferentes — sobrescrita/sobrecarga).",
      grupos: [["abstraç"],["encapsulament"],["herança","herda"],["polimorf"]] },
    { item: "2) Encapsulamento identificado e justificado", peso: 40, desc: "Atributo preco é private; acesso só por getPreco/setPreco; o setter valida (preco > 0), protegendo a integridade do objeto.",
      grupos: [["encapsulament"],["private","privad"],["get","set","acessor","modificador"],["valida","preco > 0","maior que zero","integridade"]] },
    { item: "Expressão escrita", peso: 10, desc: "Norma-padrão e clareza.", grupos: [] }
  ],
  padrao: `<p><b>1.</b> Os quatro pilares da POO são: <b>Abstração</b> — modelar apenas as características e comportamentos essenciais de uma entidade, ignorando detalhes irrelevantes para o problema; <b>Encapsulamento</b> — reunir dados e operações na classe e ocultar o estado interno, expondo apenas uma interface controlada (modificadores de acesso como <code>private</code>, métodos de acesso); <b>Herança</b> — mecanismo pelo qual uma subclasse reaproveita atributos e métodos de uma superclasse e os especializa (relação “é um”), favorecendo o reúso; <b>Polimorfismo</b> — capacidade de um mesmo método ou referência assumir comportamentos diferentes conforme o objeto concreto, por sobrescrita (ligação dinâmica) ou sobrecarga.</p>
<p><b>2.</b> O código evidencia o <b>encapsulamento</b>. O atributo <code>preco</code> é <code>private</code>, inacessível fora da classe; a leitura e a alteração só ocorrem pelos métodos públicos <code>getPreco()</code> e <code>setPreco()</code>, e o setter <b>valida</b> o valor (<code>preco &gt; 0</code>), impedindo que o objeto assuma estado inválido. A classe controla, portanto, como seus dados são manipulados, protegendo sua integridade.</p>`,
  dicas: ["Enumere os pilares (1, 2, 3, 4) — o comando pede ‘enumere e descreva’.", "Na justificativa, aponte os três elementos do código: private, getter/setter e a validação."]
},
{
  id: "r-go-sis-1", t: "seg", banca: "FGV", real: true, fonte: "FGV · ALEGO 2026 · Analista de Sistemas · Discursiva 1",
  titulo: "Criptografia no Bitcoin: encadeamento, assinaturas e tamanhos de hash",
  formato: "Discursiva real — FGV (até 30 linhas)", linhas: "até 30 linhas",
  enunciado: `A inovação de Satoshi Nakamoto, o Bitcoin, foi a primeira aplicação prática e bem-sucedida a combinar várias tecnologias existentes (criptografia, redes P2P e teoria dos jogos), para criar um sistema de confiança sem uma autoridade central. [...] Uma função hash criptográfica h é uma função que recebe cadeias de bits de comprimento arbitrário como entrada e produz uma cadeia de bits de comprimento fixo como saída.
<br><br>Considerando a criptografia envolvida na construção do Bitcoin, responda:
<ol type="a"><li>No Bitcoin como funcionam os mecanismos de confiança que transformam uma base de dados comum em uma blockchain? Elabore, descrevendo a macroestrutura (ligação entre blocos) e a microestrutura (organização interna dos dados).</li>
<li>Como operam no Bitcoin as tecnologias de Assinatura Digital e Certificado Digital?</li>
<li>Por que o tamanho em bits do hash no Bitcoin pode ser encontrado com 256 bits (64 caracteres hexadecimais) e com 160 bits (40 caracteres hexadecimais)?</li></ol>`,
  rubrica: [
    { item: "a) Macro e microestrutura", peso: 40, desc: "Macro: cada cabeçalho de bloco contém o hash (SHA-256 duplo) do bloco anterior → cadeia; prova de trabalho (nonce) torna reescrever caro. Micro: transações organizadas em árvore de Merkle; a raiz de Merkle vai no cabeçalho, junto com timestamp, nonce e dificuldade.",
      grupos: [["hash do bloco anterior","bloco anterior","encadead"],["sha-256","sha256"],["merkle"],["prova de trabalho","proof of work","pow","nonce","mineraç"],["cabeçalho","header"]] },
    { item: "b) Assinatura × certificado", peso: 30, desc: "Assinatura: ECDSA (curva secp256k1, e Schnorr no Taproot); o dono assina a transação com a chave privada; os nós verificam com a pública. Certificado digital: o Bitcoin NÃO usa certificados nem AC — a identidade é o par de chaves/endereço (pseudonimato), sem ICP.",
      grupos: [["ecdsa","curva elíptica","secp256k1","schnorr"],["chave privada"],["chave pública"],["não usa certificado","sem certificado","não há certificado","sem autoridade certificadora","não utiliza certificado"]] },
    { item: "c) 256 × 160 bits", peso: 20, desc: "256 bits: SHA-256 (hash de blocos, txid, PoW). 160 bits: RIPEMD-160(SHA-256(chave pública)) = HASH160, usado para gerar endereços (P2PKH), mais curtos.",
      grupos: [["sha-256","sha256","256"],["ripemd","ripemd-160","hash160"],["endereço","address"]] },
    { item: "Expressão escrita", peso: 10, desc: "Norma-padrão e clareza.", grupos: [] }
  ],
  padrao: `<p><b>a)</b> <b>Macroestrutura:</b> cada bloco tem um cabeçalho com, entre outros campos, o <b>hash do bloco anterior</b> (SHA-256 aplicado duas vezes). Assim os blocos formam uma cadeia: alterar um bloco muda seu hash e rompe o vínculo com todos os seguintes. A <b>prova de trabalho</b> (achar um <i>nonce</i> que faça o hash do cabeçalho ficar abaixo do alvo de dificuldade) torna caríssimo reescrever o histórico, e os nós seguem a cadeia com mais trabalho acumulado — é o consenso. <b>Microestrutura:</b> dentro do bloco, as transações são organizadas em uma <b>árvore de Merkle</b> (hashes combinados dois a dois até uma raiz); a <b>raiz de Merkle</b> fica no cabeçalho, de modo que qualquer alteração em uma transação altera a raiz e, portanto, o hash do bloco.</p>
<p><b>b)</b> Cada transação gasta saídas anteriores e é <b>assinada digitalmente</b> com a <b>chave privada</b> do dono, usando ECDSA sobre a curva secp256k1 (e assinaturas Schnorr após o Taproot). Os nós verificam a assinatura com a <b>chave pública</b> correspondente, comprovando autorização e integridade, sem revelar a chave privada. Já <b>certificados digitais não são usados</b>: não há autoridade certificadora nem vínculo com identidade civil. A “identidade” é o próprio par de chaves/endereço (pseudonimato); a confiança vem da criptografia e do consenso, não de uma ICP.</p>
<p><b>c)</b> Porque o Bitcoin usa duas funções: <b>SHA-256</b> (256 bits = 64 hexadecimais) para hashes de blocos, identificadores de transação e prova de trabalho; e <b>RIPEMD-160</b> aplicado sobre o SHA-256 da chave pública (HASH160, 160 bits = 40 hexadecimais) para gerar <b>endereços</b> mais curtos, com uma camada extra de proteção da chave pública.</p>`,
  dicas: ["Use os termos ‘árvore de Merkle’, ‘hash do bloco anterior’ e ‘prova de trabalho’ — são os itens do espelho.", "Ponto que separa candidatos no item b: o Bitcoin NÃO usa certificado digital.", "No item c, nomeie as duas funções: SHA-256 e RIPEMD-160."]
},
{
  id: "r-go-sis-2", t: "agil", banca: "FGV", real: true, fonte: "FGV · ALEGO 2026 · Analista de Sistemas · Discursiva 2",
  titulo: "Scrum: papéis, eventos e artefatos",
  formato: "Discursiva real — FGV (até 30 linhas)", linhas: "até 30 linhas",
  enunciado: `O Scrum é o framework ágil mais utilizado no mundo para a gestão de projetos complexos [...]. Quanto a metodologias e às práticas ágeis Scrum, faça o que é pedido a seguir:
<ol type="a"><li>Descreva os principais papéis (roles) e atribuições da Scrum Team.</li><li>Do processo de produção Scrum, descreva os tipos rituais específicos (ou reuniões, ou Ceremonies) e as suas finalidades para garantir a colaboração e a resolução de problemas.</li><li>Descreva os artefatos (Artefacts) identificáveis e as suas finalidades em práticas ágeis Scrum.</li></ol>`,
  rubrica: [
    { item: "a) Responsabilidades", peso: 30, desc: "Product Owner (valor, Product Backlog), Scrum Master (eficácia, remove impedimentos, ensina Scrum), Developers (Incremento, Sprint Backlog, qualidade/Definição de Pronto).",
      grupos: [["product owner"],["scrum master"],["developers","desenvolvedores","time de desenvolvimento"],["impediment"]] },
    { item: "b) Eventos e finalidades", peso: 35, desc: "Sprint (contêiner, ≤1 mês), Sprint Planning (o quê/como, Meta da Sprint), Daily Scrum (15 min, inspecionar progresso), Sprint Review (inspecionar Incremento com stakeholders), Sprint Retrospective (melhorar processo).",
      grupos: [["sprint planning","planejamento da sprint"],["daily"],["review","revisão da sprint"],["retrospectiva","retrospective"],["15 minutos","timebox"]] },
    { item: "c) Artefatos e compromissos", peso: 25, desc: "Product Backlog (Meta do Produto), Sprint Backlog (Meta da Sprint), Incremento (Definição de Pronto).",
      grupos: [["product backlog"],["sprint backlog"],["incremento"],["meta do produto","meta da sprint","definição de pronto","definition of done"]] },
    { item: "Expressão escrita", peso: 10, desc: "Norma-padrão e clareza.", grupos: [] }
  ],
  padrao: `<p><b>a)</b> O Scrum Team é pequeno, multifuncional e autogerenciável, com três responsabilidades. <b>Product Owner</b>: maximiza o valor do produto e é responsável pelo Product Backlog (definir a Meta do Produto, criar, ordenar e comunicar os itens). <b>Scrum Master</b>: responsável pela eficácia do time e pela adoção do Scrum; ensina e facilita, remove impedimentos e apoia PO e organização. <b>Developers</b>: criam um Incremento utilizável a cada Sprint, planejam o Sprint Backlog e garantem a qualidade conforme a Definição de Pronto.</p>
<p><b>b)</b> <b>Sprint</b>: evento contêiner de até um mês, com cadência fixa. <b>Sprint Planning</b>: define por que a Sprint é valiosa (Meta da Sprint), o que pode ser feito e como. <b>Daily Scrum</b>: reunião de 15 minutos dos Developers para inspecionar o progresso rumo à Meta da Sprint e adaptar o plano, expondo impedimentos. <b>Sprint Review</b>: o time apresenta o Incremento às partes interessadas, que colaboram para adaptar o Product Backlog. <b>Sprint Retrospective</b>: o time inspeciona pessoas, interações, processos e ferramentas e planeja melhorias para a próxima Sprint.</p>
<p><b>c)</b> <b>Product Backlog</b>: lista ordenada e emergente do que é necessário para o produto (compromisso: Meta do Produto). <b>Sprint Backlog</b>: Meta da Sprint + itens selecionados + plano de entrega, atualizado pelos Developers (compromisso: Meta da Sprint). <b>Incremento</b>: passo concreto rumo à Meta do Produto, que deve atender à <b>Definição de Pronto</b> (seu compromisso). Os artefatos dão transparência e permitem inspeção e adaptação.</p>`,
  dicas: ["Use a terminologia do Guia 2020: ‘Developers’, ‘responsabilidades’, ‘compromissos’.", "Para cada evento, dê o timebox ou a finalidade — a banca pede ‘finalidades’.", "Mencionar os três compromissos (Meta do Produto, Meta da Sprint, Definição de Pronto) destaca a resposta."]
},
{
  id: "r-go-dad-1", t: "bd", banca: "FGV", real: true, fonte: "FGV · ALEGO 2026 · Analista de Ciência de Dados · Discursiva 1",
  titulo: "DER (Chen) com entidades fracas: grupo, empresa e filial",
  formato: "Discursiva real — FGV", linhas: "diagrama + até 30 linhas",
  enunciado: `Um grupo empresarial precisa ser representado como uma dependência entre suas empresas que podem ter várias filiais. Para identificar um grupo de empresas é usado um código único. Já uma empresa é identificada pelo grupo ao qual está relacionada e por um número da empresa dentro do grupo. Finalmente, uma filial é identificada pela empresa à qual está vinculada e por um número de filial dentro da empresa. O grupo empresarial poderá ter nenhuma ou várias empresas e cada empresa poderá ter nenhuma ou várias filiais.
<ol><li>Elabore o diagrama ER, segundo a notação Peter Chen, que indica essa situação.</li><li>Indique no diagrama os conjuntos de cardinalidades máximas e mínimas para cada dependência modelada.</li><li>Explique o tipo de dependência existente entre as empresas e as filiais.</li></ol>
<p class="muted">No app, descreva o diagrama em texto (entidades, relacionamentos, atributos-chave e cardinalidades).</p>`,
  rubrica: [
    { item: "1) Entidades e relacionamentos (Chen)", peso: 35, desc: "GRUPO (entidade forte, chave código), EMPRESA (entidade fraca, chave parcial nº empresa), FILIAL (fraca, chave parcial nº filial); relacionamentos identificadores GRUPO–EMPRESA e EMPRESA–FILIAL (losango duplo; entidade fraca com retângulo duplo).",
      grupos: [["grupo"],["empresa"],["filial"],["entidade fraca","fraca"],["identificador","identificação","losango duplo","retângulo duplo"],["chave parcial","discriminador"]] },
    { item: "2) Cardinalidades", peso: 30, desc: "GRUPO (1,1) — (0,N) EMPRESA; EMPRESA (1,1) — (0,N) FILIAL: um grupo tem 0..N empresas; cada empresa pertence a exatamente 1 grupo; idem para filiais.",
      grupos: [["(0,n)","0,n","0..n","nenhuma ou várias","zero ou mais"],["(1,1)","1,1","exatamente um","um e somente um"],["1:n","um para muitos","1 para n"]] },
    { item: "3) Tipo de dependência", peso: 25, desc: "Dependência de identificação (existencial): a filial é entidade fraca — sua identificação depende da chave da empresa (empresa + nº filial), e ela não existe sem a empresa (participação total).",
      grupos: [["dependência de identificação","dependência de identidade","identificação"],["existência","existencial","não existe sem"],["participação total","total"]] },
    { item: "Expressão escrita", peso: 10, desc: "Clareza e terminologia.", grupos: [] }
  ],
  padrao: `<p><b>1. Diagrama (descrição):</b> <b>GRUPO</b> é entidade forte (retângulo simples), atributo-chave <u>codigo_grupo</u>. <b>EMPRESA</b> é entidade fraca (retângulo duplo), chave parcial <u>num_empresa</u> (sublinhado tracejado), ligada a GRUPO pelo relacionamento identificador <b>POSSUI</b> (losango duplo). <b>FILIAL</b> é entidade fraca (retângulo duplo), chave parcial <u>num_filial</u>, ligada a EMPRESA pelo relacionamento identificador <b>MANTÉM</b> (losango duplo). A chave completa de EMPRESA é (codigo_grupo, num_empresa); a de FILIAL, (codigo_grupo, num_empresa, num_filial).</p>
<p><b>2. Cardinalidades (mín., máx.):</b> GRUPO <b>(1,1)</b> — POSSUI — <b>(0,N)</b> EMPRESA: um grupo tem nenhuma ou várias empresas, e cada empresa pertence a exatamente um grupo. EMPRESA <b>(1,1)</b> — MANTÉM — <b>(0,N)</b> FILIAL: uma empresa tem nenhuma ou várias filiais, e cada filial pertence a exatamente uma empresa. Ambos são relacionamentos 1:N, com participação total (linha dupla) do lado da entidade fraca.</p>
<p><b>3.</b> Entre empresa e filial há <b>dependência de identificação</b> (e de existência): a filial é <b>entidade fraca</b>, não tem chave própria suficiente — é identificada pela chave da empresa somada ao número da filial — e não existe sem a empresa a que está vinculada. A mesma relação vale entre empresa e grupo.</p>`,
  dicas: ["Use os termos ‘entidade fraca’, ‘chave parcial’ e ‘relacionamento identificador’.", "Escreva as cardinalidades no formato (mín., máx.) dos dois lados.", "No papel, desenhe retângulo e losango duplos para as entidades fracas e seus relacionamentos."]
},
{
  id: "r-go-dad-2", t: "bi", banca: "FGV", real: true, fonte: "FGV · ALEGO 2026 · Analista de Ciência de Dados · Discursiva 2",
  titulo: "Algoritmo K-Means",
  formato: "Discursiva real — FGV", linhas: "até 30 linhas",
  enunciado: `K-Means é um dos métodos de agrupamento mais populares da atualidade, sendo amplamente utilizado em problemas que demandam o aprendizado não supervisionado. O objetivo do K-Means é particionar um conjunto de dados em K grupos, onde K é um número predefinido, e realizar o agrupamento.
<br><br>Descreva o algoritmo de agrupamento do K-Means, considere que ele requer como entrada o valor de K (número de agrupamentos) e D que é o conjunto de dados com N pontos.`,
  rubrica: [
    { item: "Inicialização", peso: 20, desc: "Escolher K centroides iniciais (aleatórios entre os N pontos de D ou k-means++).",
      grupos: [["centroide","centróide"],["aleatóri","k-means++","inicializ"]] },
    { item: "Atribuição", peso: 25, desc: "Atribuir cada ponto ao centroide mais próximo (distância euclidiana).",
      grupos: [["mais próximo","menor distância"],["euclidiana","distância"]] },
    { item: "Atualização", peso: 25, desc: "Recalcular cada centroide como a média dos pontos do seu grupo.",
      grupos: [["média","recalcul"],["atualiz"]] },
    { item: "Convergência e saída", peso: 20, desc: "Repetir até os centroides não mudarem (ou atribuições estáveis / máximo de iterações); minimiza a soma dos quadrados intragrupo (inércia/SSE). Saída: K grupos e centroides.",
      grupos: [["converg","não mudarem","estabiliz","até que"],["soma dos quadrados","inércia","sse","variância intra"]] },
    { item: "Expressão escrita", peso: 10, desc: "Clareza e sequência lógica.", grupos: [] }
  ],
  padrao: `<p><b>Entrada:</b> K (número de grupos) e D = {x₁, ..., x_N}. <b>Saída:</b> partição de D em K grupos e seus centroides.</p>
<p><b>Passo 1 — Inicialização:</b> escolhem-se K centroides iniciais μ₁, ..., μ_K, por exemplo K pontos de D sorteados ao acaso (ou pelo k-means++, que espalha melhor as sementes).</p>
<p><b>Passo 2 — Atribuição:</b> cada ponto xᵢ é atribuído ao grupo do centroide mais próximo, normalmente pela distância euclidiana: c(i) = argmin_j ‖xᵢ − μ_j‖².</p>
<p><b>Passo 3 — Atualização:</b> cada centroide é recalculado como a <b>média</b> dos pontos atribuídos ao seu grupo: μ_j = (1/|C_j|) Σ xᵢ, para xᵢ ∈ C_j.</p>
<p><b>Passo 4 — Convergência:</b> repetem-se os passos 2 e 3 até que os centroides não mudem (ou as atribuições se estabilizem, ou se atinja um número máximo de iterações). O algoritmo minimiza a soma dos quadrados das distâncias intragrupo (inércia/SSE) e converge para um ótimo <b>local</b>, por isso costuma ser executado várias vezes com inicializações diferentes. Cada iteração custa O(N·K·d). Por usar médias e distância euclidiana, é sensível à escala dos atributos e a outliers, e assume grupos aproximadamente esféricos.</p>`,
  dicas: ["Estruture em passos numerados: inicialização → atribuição → atualização → convergência.", "Mencionar ‘ótimo local’ e ‘sensibilidade à inicialização’ mostra domínio do tema."]
},
{
  id: "r-go-inf-1", t: "redes", banca: "FGV", real: true, fonte: "FGV · ALEGO 2026 · Analista de Infraestrutura · Discursiva 1",
  titulo: "Estabelecimento de conexão TCP (three-way handshake)",
  formato: "Discursiva real — FGV", linhas: "até 30 linhas",
  enunciado: `A camada de transporte do modelo de referência TCP/IP é responsável pela comunicação fim a fim entre aplicações e o protocolo TCP garante que os dados sejam entregues.
<br><br>Descreva detalhadamente o processo utilizado pelo TCP para o estabelecimento de uma conexão entre um cliente e um servidor antes do início da transferência de dados propriamente dito. Em sua resposta,
<ol type="a"><li>Identifique o nome do processo.</li><li>Descreva todas as etapas que compõem esse processo e apresente as principais sinalizações de controle envolvidas em cada etapa.</li><li>Explique por que esse processo é importante nas redes de computadores.</li></ol>`,
  rubrica: [
    { item: "a) Nome", peso: 15, desc: "Three-way handshake (aperto de mão em três vias/etapas).", grupos: [["three-way","três vias","3 vias","três etapas","aperto de mão"]] },
    { item: "b) Etapas e flags", peso: 50, desc: "1) cliente envia SYN com ISN (x); 2) servidor responde SYN-ACK (seq=y, ack=x+1); 3) cliente envia ACK (ack=y+1); conexão ESTABLISHED. Estados: LISTEN, SYN_SENT, SYN_RECEIVED, ESTABLISHED.",
      grupos: [["syn"],["syn-ack","syn/ack","syn+ack","synack"],["ack"],["número de sequência","isn","seq","x+1","y+1"],["established","estabelecid"]] },
    { item: "c) Importância", peso: 25, desc: "Sincroniza números de sequência iniciais, confirma que ambos estão aptos (canal bidirecional), negocia parâmetros (MSS, janela, SACK), base da entrega confiável e ordenada; ponto explorado por SYN flood.",
      grupos: [["sincroniz"],["confiáv","ordenad"],["mss","janela","parâmetros"],["bidirecional","ambos"]] },
    { item: "Expressão escrita", peso: 10, desc: "Clareza.", grupos: [] }
  ],
  padrao: `<p><b>a)</b> O processo é o <b>three-way handshake</b> (aperto de mão em três etapas).</p>
<p><b>b)</b> <b>1ª etapa — SYN:</b> o cliente (estado SYN_SENT) envia um segmento com a flag <b>SYN</b> ligada e seu número de sequência inicial (ISN = x). <b>2ª etapa — SYN-ACK:</b> o servidor, em LISTEN, aceita e responde com as flags <b>SYN e ACK</b>, informando seu próprio número de sequência (y) e confirmando o do cliente (ack = x + 1); passa a SYN_RECEIVED. <b>3ª etapa — ACK:</b> o cliente envia <b>ACK</b> com ack = y + 1; ambos entram em <b>ESTABLISHED</b> e a transferência de dados pode começar. Nessa troca também se negociam opções como MSS, escala de janela e SACK.</p>
<p><b>c)</b> O handshake é importante porque o TCP é orientado a conexão: ele <b>sincroniza os números de sequência</b> dos dois lados, base da entrega <b>confiável, ordenada e sem duplicação</b> (confirmações e retransmissões); confirma que cliente e servidor estão alcançáveis e prontos nos dois sentidos; negocia parâmetros de comunicação; e evita que segmentos atrasados de conexões antigas sejam aceitos. É também ponto sensível de segurança: o <i>SYN flood</i> explora conexões semiabertas, mitigado com SYN cookies.</p>`,
  dicas: ["Dê nome às flags (SYN, SYN-ACK, ACK) e aos números de sequência x, x+1, y, y+1.", "Estados TCP (LISTEN, SYN_SENT, ESTABLISHED) enriquecem a resposta."]
},
{
  id: "r-go-inf-2", t: "bd", banca: "FGV", real: true, fonte: "FGV · ALEGO 2026 · Analista de Infraestrutura · Discursiva 2",
  titulo: "SQL DDL com integridade referencial (suporte técnico)",
  formato: "Discursiva real — FGV", linhas: "até 30 linhas",
  enunciado: `O setor de TI da ALEGO utiliza um banco de dados relacional para gerenciar o suporte técnico. O esquema é composto por três tabelas:
<ul><li><b>Analistas</b>: contém os dados dos técnicos (id_analista, nome, departamento).</li><li><b>Chamados</b>: contém os registros dos atendimentos (id_chamado, titulo, data_abertura, status, fk_analista). A tabela Chamados possui uma chave estrangeira fk_analista.</li><li><b>Categorias</b>: contém os tipos de problemas (id_categoria, nome_categoria).</li></ul>
Escreva as declarações SQL (considere SQL padrão) para a criação das três tabelas garantindo a integridade referencial do modelo.`,
  rubrica: [
    { item: "CREATE TABLE das três tabelas com PK", peso: 40, desc: "CREATE TABLE Analistas/Categorias/Chamados com PRIMARY KEY e tipos adequados (INTEGER, VARCHAR, DATE).",
      grupos: [["create table"],["primary key"],["analistas"],["categorias"],["chamados"],["varchar","integer","int","date"]] },
    { item: "Integridade referencial", peso: 40, desc: "FOREIGN KEY (fk_analista) REFERENCES Analistas(id_analista); criação de Analistas antes de Chamados; opcionalmente fk_categoria → Categorias; NOT NULL e ON DELETE/UPDATE.",
      grupos: [["foreign key"],["references"],["fk_analista"],["fk_categoria","categoria"],["not null","on delete","on update"]] },
    { item: "Correção sintática / ordem", peso: 10, desc: "Tabelas referenciadas criadas antes; sintaxe padrão.", grupos: [["create table analistas"]] },
    { item: "Clareza", peso: 10, desc: "Organização.", grupos: [] }
  ],
  padrao: `<pre>CREATE TABLE Analistas (
    id_analista   INTEGER      NOT NULL,
    nome          VARCHAR(100) NOT NULL,
    departamento  VARCHAR(60),
    CONSTRAINT pk_analistas PRIMARY KEY (id_analista)
);

CREATE TABLE Categorias (
    id_categoria    INTEGER     NOT NULL,
    nome_categoria  VARCHAR(60) NOT NULL UNIQUE,
    CONSTRAINT pk_categorias PRIMARY KEY (id_categoria)
);

CREATE TABLE Chamados (
    id_chamado     INTEGER      NOT NULL,
    titulo         VARCHAR(150) NOT NULL,
    data_abertura  DATE         NOT NULL,
    status         VARCHAR(20)  NOT NULL
                   CHECK (status IN ('ABERTO','EM ATENDIMENTO','FECHADO')),
    fk_analista    INTEGER      NOT NULL,
    fk_categoria   INTEGER,
    CONSTRAINT pk_chamados PRIMARY KEY (id_chamado),
    CONSTRAINT fk_chamado_analista FOREIGN KEY (fk_analista)
        REFERENCES Analistas (id_analista)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_chamado_categoria FOREIGN KEY (fk_categoria)
        REFERENCES Categorias (id_categoria)
        ON UPDATE CASCADE ON DELETE SET NULL
);</pre>
<p>As tabelas referenciadas (Analistas, Categorias) são criadas antes de Chamados. A integridade referencial é garantida pelas cláusulas <b>FOREIGN KEY ... REFERENCES</b>: não se registra chamado para analista inexistente e, com <b>ON DELETE RESTRICT</b>, não se exclui analista com chamados. Como o enunciado lista as colunas de Chamados sem incluir a categoria, é recomendável acrescentar <b>fk_categoria</b> (ou uma tabela associativa, se um chamado puder ter várias categorias) para que Categorias se relacione ao modelo — justifique essa decisão na resposta.</p>`,
  dicas: ["Crie primeiro as tabelas referenciadas (ordem de dependência).", "O ponto crítico é a FOREIGN KEY de fk_analista; explicitar ON DELETE/ON UPDATE e NOT NULL soma pontos.", "O enunciado não liga Categorias a Chamados: proponha fk_categoria e justifique."]
},
{
  id: "r-go-pro-1", t: "gov", banca: "FGV", real: true, fonte: "FGV · ALEGO 2026 · Gerenciamento de Projetos de TI · Discursiva 1",
  titulo: "PMBOK 7: domínios de desempenho e alinhamento estratégico TI–negócio",
  formato: "Discursiva real — FGV", linhas: "até 30 linhas",
  enunciado: `A 7ª edição do PMBOK adota uma abordagem baseada em princípios e domínios de desempenho, enfatizando a compreensão do gerenciamento de projetos como um sistema integrado, orientado à entrega contínua de valor alinhado aos objetivos estratégicos da organização. [...]
<br><br>Nesse sentido, disponha sobre o que se pede a seguir:
<ol><li>Descreva os oito domínios de desempenho do projeto apresentados no PMBOK 7ª Edição, e cite, pelo menos, um resultado desejado em cada domínio de desempenho.</li><li>Diga o que se entende por alinhamento estratégico entre Tecnologia da Informação (TI) e o negócio, e por que esse alinhamento é fundamental para o alcance dos objetivos organizacionais.</li></ol>`,
  rubrica: [
    { item: "1) Oito domínios + resultado de cada", peso: 60, desc: "Partes interessadas; Equipe; Abordagem de desenvolvimento e ciclo de vida; Planejamento; Trabalho do projeto; Entrega; Medição; Incerteza — cada um com um resultado desejado.",
      grupos: [["partes interessadas","stakeholder"],["equipe"],["abordagem de desenvolvimento","ciclo de vida"],["planejamento"],["trabalho do projeto"],["entrega"],["medição"],["incerteza"]] },
    { item: "2) Alinhamento estratégico TI–negócio", peso: 30, desc: "Coerência entre estratégias, investimentos e capacidades de TI e os objetivos do negócio (modelo de Henderson & Venkatraman), via PETI/PDTI e governança; importância: valor, priorização de investimentos, redução de desperdício e riscos.",
      grupos: [["alinhament"],["objetivos","estratégia"],["valor"],["pdti","peti","governança","investimento"]] },
    { item: "Expressão escrita", peso: 10, desc: "Norma-padrão.", grupos: [] }
  ],
  padrao: `<p><b>1.</b> Os oito domínios de desempenho do PMBOK 7 são grupos de atividades inter-relacionadas, essenciais para entregar os resultados: <b>(1) Partes interessadas</b> — engajá-las ao longo do projeto; resultado: relacionamento produtivo e partes interessadas satisfeitas. <b>(2) Equipe</b> — liderança e desenvolvimento do time; resultado: propriedade compartilhada e equipe de alto desempenho. <b>(3) Abordagem de desenvolvimento e ciclo de vida</b> — escolher a abordagem (preditiva, adaptativa ou híbrida) e as fases; resultado: abordagem coerente com as entregas. <b>(4) Planejamento</b> — organizar e coordenar o trabalho; resultado: o projeto avança de forma organizada, com abordagem holística. <b>(5) Trabalho do projeto</b> — processos, recursos físicos, aquisições e comunicação; resultado: desempenho eficiente e eficaz. <b>(6) Entrega</b> — escopo e qualidade; resultado: entregas que contribuem para os objetivos de negócio e geram os benefícios esperados. <b>(7) Medição</b> — avaliar o desempenho e agir; resultado: compreensão confiável da situação do projeto e decisões oportunas. <b>(8) Incerteza</b> — riscos, ambiguidade e complexidade; resultado: consciência do ambiente e capacidade de antecipar ameaças e explorar oportunidades.</p>
<p><b>2.</b> Alinhamento estratégico entre TI e negócio é a coerência entre os objetivos, investimentos e capacidades de TI e a estratégia da organização: a TI passa a ser planejada (no PETI/PDTI, sob a governança de TI) a partir das metas institucionais, e não de forma reativa. Ele é fundamental porque direciona recursos escassos aos projetos que geram mais valor, evita sistemas isolados e investimentos de baixo retorno, reduz riscos e permite que a tecnologia sustente — e até viabilize — os objetivos organizacionais, como transparência e eficiência no serviço público.</p>`,
  dicas: ["Liste os oito domínios numerados — é a primeira coisa que o corretor procura.", "Um resultado por domínio basta, mas não deixe nenhum sem resultado.", "No item 2, cite PDTI/PETI e governança de TI."]
},
{
  id: "r-go-pro-2", t: "gov", banca: "FGV", real: true, fonte: "FGV · ALEGO 2026 · Gerenciamento de Projetos de TI · Discursiva 2",
  titulo: "Planos componentes do plano de gerenciamento (projeto, programa, portfólio)",
  formato: "Discursiva real — FGV", linhas: "até 30 linhas",
  enunciado: `As responsabilidades dos Escritórios de Gerenciamento de Projetos e a elaboração do Plano de Gerenciamento do Projeto evoluíram significativamente com o lançamento da 7ª edição do Guia PMBOK®. A publicação não prescreve um "modelo fixo" de plano, mas sim a adaptação (tailoring) baseada no contexto. [...] As equipes do projeto desenvolvem planos para aspectos individuais de um projeto e/ou combinam todas essas informações em um abrangente “plano de gerenciamento do projeto”. No entanto, tecnicamente, no Guia PMBOK apenas alguns desses planos receberam a menção como sendo ‘componente do plano de gerenciamento’ (seja para o projeto, programa ou portfólio).
<br><br>Nesse contexto, identifique o(s) plano(s) componente(s) do plano de gerenciamento <b>a)</b> do projeto; <b>b)</b> do programa; <b>c)</b> do portfólio.`,
  rubrica: [
    { item: "a) Projeto", peso: 40, desc: "Planos subsidiários do PGP: escopo, cronograma, custos, qualidade, recursos, comunicações, riscos, aquisições, engajamento das partes interessadas, requisitos, mudanças, configuração (e linhas de base de escopo, cronograma e custos).",
      grupos: [["escopo"],["cronograma"],["custo"],["qualidade"],["riscos"],["comunicaç"],["aquisiç"],["partes interessadas"],["recursos"],["linha de base","linhas de base"]] },
    { item: "b) Programa", peso: 25, desc: "Plano de gerenciamento do programa: plano de gerenciamento de benefícios (realização de benefícios), roadmap do programa, governança do programa, além de planos de recursos, riscos, comunicações, partes interessadas.",
      grupos: [["benefício"],["roadmap","roteiro"],["governança do programa","governança"]] },
    { item: "c) Portfólio", peso: 25, desc: "Plano de gerenciamento do portfólio: plano estratégico do portfólio, roadmap do portfólio, planos de valor/desempenho, riscos, capacidade e partes interessadas do portfólio.",
      grupos: [["plano estratégico do portfólio","estratégic"],["roadmap do portfólio","roadmap"],["desempenho","valor","capacidade"]] },
    { item: "Expressão escrita", peso: 10, desc: "Norma-padrão.", grupos: [] }
  ],
  padrao: `<p class="muted"><b>Atenção:</b> a FGV não publica o padrão de resposta das discursivas, e o enunciado é ambíguo sobre qual publicação do PMI usar. O padrão abaixo segue a terminologia dos padrões do PMI (Guia PMBOK, The Standard for Program Management e The Standard for Portfolio Management). Na prova, demonstre esse conhecimento e justifique a fonte.</p>
<p><b>a) Projeto.</b> O plano de gerenciamento do projeto integra <b>planos subsidiários</b> — de gerenciamento do escopo, dos requisitos, do cronograma, dos custos, da qualidade, dos recursos, das comunicações, dos riscos, das aquisições e do engajamento das partes interessadas — e os planos de gerenciamento de mudanças e de configuração, além das <b>linhas de base</b> de escopo, cronograma e custos (linha de base de medição do desempenho). Na 7ª edição esses planos aparecem como <b>artefatos</b> adaptáveis (tailoring), organizados pelos domínios de desempenho, e não como modelo fixo.</p>
<p><b>b) Programa.</b> O plano de gerenciamento do programa tem como componentes centrais o <b>plano de gerenciamento de benefícios</b> (identificação, realização e sustentação dos benefícios), o <b>roadmap do programa</b> e o <b>plano de governança do programa</b>, complementados por planos de recursos, riscos, comunicações e engajamento das partes interessadas no nível do programa.</p>
<p><b>c) Portfólio.</b> O plano de gerenciamento do portfólio inclui o <b>plano estratégico do portfólio</b>, o <b>roadmap do portfólio</b> e planos de gerenciamento de desempenho/valor, de capacidade e recursos, de riscos e de engajamento das partes interessadas do portfólio, todos voltados a manter o conjunto de componentes alinhado à estratégia organizacional.</p>`,
  dicas: ["Separe claramente as três respostas: a) projeto, b) programa, c) portfólio.", "Benefícios (programa) e alinhamento estratégico (portfólio) são as ideias-chave de cada nível."]
},
{
  id: "r-ce-dad-1", t: "bi", banca: "IDECAN", real: true, fonte: "IDECAN · ALECE 2026 · Analista Legislativo – Análise de Dados · Discursiva 1",
  titulo: "Governança de dados legislativos: qualidade, metadados, linhagem, catálogo e LGPD",
  formato: "Discursiva real — IDECAN (máximo 20 linhas)", linhas: "até 20 linhas",
  enunciado: `Em um processo de modernização institucional, uma Assembleia Legislativa estadual decidiu implantar uma plataforma integrada de análise de dados [...]. Durante a fase inicial do projeto, a equipe identificou problemas relacionados à heterogeneidade das fontes de dados, inconsistências cadastrais, registros incompletos, ausência de padronização de metadados e dificuldades para rastrear a origem das informações utilizadas nas análises. Além disso, foi constatada a necessidade de assegurar conformidade com a LGPD e de estabelecer mecanismos formais de governança.
<br><br>Elabore um texto dissertativo abordando a importância da governança de dados em ambientes de análise de dados legislativos. Em sua resposta, apresente as principais <b>dimensões da qualidade de dados</b> aplicáveis ao cenário descrito, explique a função dos <b>metadados</b>, da <b>linhagem de dados</b> e dos <b>catálogos de dados</b> no processo de governança e discorra sobre a relação entre essas práticas e a <b>conformidade com a LGPD</b> na administração pública.`,
  rubrica: [
    { item: "Importância da governança", peso: 15, desc: "Políticas, papéis (donos/curadores de dados), padrões e controles que garantem dados confiáveis para decisões e transparência.",
      grupos: [["governança"],["política","papéis","responsáve","curador","proprietário"],["confiáv","decis"]] },
    { item: "Dimensões da qualidade ligadas ao caso", peso: 30, desc: "Completude (registros incompletos), consistência (cadastros divergentes/fontes heterogêneas), acurácia/precisão, atualidade/tempestividade, unicidade, validade/conformidade.",
      grupos: [["completude","complet"],["consistência","consisten"],["acurácia","precisão","exatidão"],["atualidade","tempestiv"],["unicidade","duplicid","validade"]] },
    { item: "Metadados, linhagem e catálogo", peso: 30, desc: "Metadados descrevem os dados (definição, formato, origem, dono); linhagem rastreia origem e transformações (auditoria e confiança); catálogo organiza e torna descobríveis os ativos com seus metadados e glossário.",
      grupos: [["metadado"],["linhagem","lineage","rastre"],["catálogo"],["origem"],["transforma"]] },
    { item: "Relação com a LGPD", peso: 20, desc: "Mapear e classificar dados pessoais/sensíveis, base legal (execução de políticas públicas), finalidade e necessidade, minimização, controle de acesso, anonimização, registro das operações (art. 37), encarregado e responsabilização.",
      grupos: [["lgpd"],["dados pessoais","dado pessoal","sensíve"],["finalidade","necessidade","minimiza"],["anonimiz","pseudonimiz"],["registro das operações","rastreab","prestação de contas","responsabiliza"]] },
    { item: "Expressão (dissertativo, 20 linhas)", peso: 5, desc: "Texto dissertativo, coeso, dentro do limite.", grupos: [] }
  ],
  padrao: `<p>A governança de dados é o conjunto de políticas, papéis, padrões e controles que asseguram que os dados usados nas análises legislativas sejam confiáveis, seguros e usados de forma legítima. Num ambiente que consolida diários oficiais, votações, orçamento e documentos digitais, ela é condição para que relatórios e indicadores sustentem decisões e a transparência.</p>
<p>No cenário descrito, as dimensões de qualidade mais afetadas são a <b>completude</b> (registros incompletos), a <b>consistência</b> (cadastros divergentes entre fontes heterogêneas), a <b>acurácia</b>, a <b>atualidade</b> e a <b>unicidade</b> (duplicidades). Tratá-las exige regras de validação, padronização, deduplicação e monitoramento por indicadores.</p>
<p>Os <b>metadados</b> descrevem os dados — significado, formato, origem, responsável, periodicidade — e dão a eles semântica comum. A <b>linhagem</b> registra de onde cada dado veio e quais transformações sofreu, permitindo auditar indicadores e corrigir erros na origem. O <b>catálogo de dados</b> organiza esses ativos com seus metadados e glossário, tornando-os localizáveis e compreensíveis pelos usuários.</p>
<p>Essas práticas sustentam a <b>conformidade com a LGPD</b>: o catálogo e a classificação identificam dados pessoais e sensíveis; a linhagem e o registro das operações de tratamento (art. 37) demonstram finalidade, base legal (execução de políticas públicas, art. 23) e responsabilização; os princípios de necessidade e minimização orientam o que coletar; e controles de acesso e anonimização reduzem riscos. Assim, a governança equilibra transparência e proteção de dados na administração pública.</p>`,
  dicas: ["Respeite as 20 linhas: um parágrafo por tópico pedido (qualidade → metadados/linhagem/catálogo → LGPD).", "Ligue cada dimensão de qualidade a um problema do enunciado — a IDECAN valoriza aplicação ao caso."]
},
{
  id: "r-ce-dad-2", t: "bi", banca: "IDECAN", real: true, fonte: "IDECAN · ALECE 2026 · Analista Legislativo – Análise de Dados · Discursiva 2",
  titulo: "PLN na análise de documentos legislativos",
  formato: "Discursiva real — IDECAN (máximo 20 linhas)", linhas: "até 20 linhas",
  enunciado: `A crescente digitalização dos processos legislativos ampliou significativamente o volume de documentos produzidos e armazenados pelos órgãos do Poder Legislativo [...] predominantemente constituídas por dados não estruturados. Nesse contexto, técnicas de Processamento de Linguagem Natural (PLN) têm sido empregadas para apoiar atividades de classificação documental, identificação de temas recorrentes, agrupamento de proposições semelhantes e recuperação de informações [...].
<br><br>Elabore um texto dissertativo abordando a aplicação do PLN na análise de documentos legislativos. Em sua resposta, apresente <b>possíveis usos</b> dessa tecnologia no contexto do Poder Legislativo, explique a importância da <b>qualidade dos dados textuais</b> para obtenção de resultados confiáveis e discorra sobre a relevância da <b>transparência e da explicabilidade</b> dos modelos utilizados em processos de análise automatizada.`,
  rubrica: [
    { item: "Usos do PLN no Legislativo", peso: 35, desc: "Classificação temática de proposições, modelagem de tópicos, detecção de proposições semelhantes/duplicadas (similaridade, embeddings), busca semântica, sumarização, extração de entidades (leis citadas, autores), análise de sentimentos em consultas públicas, chatbots.",
      grupos: [["classifica"],["tópico","tema"],["similar","duplic","agrupa"],["busca","recuperação"],["resum","sumariza"],["sentimento","consulta pública","entidade"]] },
    { item: "Qualidade dos dados textuais", peso: 30, desc: "OCR com erros, padronização/normalização, remoção de ruído, metadados corretos, representatividade e rotulagem dos dados de treino; dados ruins → resultados enviesados (garbage in, garbage out).",
      grupos: [["ocr"],["pré-processamento","normaliza","limpeza","tokeniza"],["rótulo","rotula","anota","treinamento"],["viés","representativ"]] },
    { item: "Transparência e explicabilidade", peso: 30, desc: "Decisões públicas devem ser auditáveis e contestáveis; explicar quais termos/variáveis influenciaram (LIME/SHAP), documentar modelos e dados, supervisão humana, accountability, LGPD/direito a revisão.",
      grupos: [["explicab","interpretab"],["transparên"],["auditá","rastreáv","documenta"],["supervisão humana","revisão humana","humano"],["lime","shap","importância"]] },
    { item: "Expressão (dissertativo, 20 linhas)", peso: 5, desc: "Coesão e limite.", grupos: [] }
  ],
  padrao: `<p>O PLN permite transformar o grande volume de textos legislativos — projetos, pareceres, emendas, atas e discursos — em informação utilizável. Entre seus usos estão a <b>classificação temática</b> automática de proposições, a <b>modelagem de tópicos</b> para identificar temas recorrentes, a detecção de <b>proposições semelhantes</b> ou duplicadas por similaridade semântica (embeddings), a <b>busca semântica</b> no acervo, a <b>sumarização</b> de pareceres extensos, a extração de entidades (normas citadas, autores, valores) e a <b>análise de sentimentos</b> em consultas públicas.</p>
<p>A confiabilidade desses resultados depende da <b>qualidade dos dados textuais</b>: documentos digitalizados exigem OCR de boa qualidade; os textos precisam de limpeza, normalização e metadados corretos; e os dados de treinamento devem ser representativos e bem rotulados. Dados ruidosos ou enviesados produzem classificações erradas e reproduzem vieses (“garbage in, garbage out”).</p>
<p>Por fim, no setor público, <b>transparência e explicabilidade</b> são indispensáveis: análises automatizadas que influenciam decisões precisam ser compreendidas, auditadas e, se preciso, contestadas. Isso envolve documentar dados e modelos, usar técnicas que mostrem quais termos ou variáveis pesaram no resultado (como LIME e SHAP), manter supervisão humana sobre decisões relevantes e observar a LGPD — o que preserva a confiança institucional e a responsabilização.</p>`,
  dicas: ["Cite ao menos 3 usos concretos ligados ao Legislativo.", "Use o termo ‘explicabilidade’ e associe-o a auditoria e supervisão humana."]
}
);
