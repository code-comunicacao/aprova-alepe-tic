// Questões inéditas, elaboradas a partir dos conteúdos programáticos dos editais legislativos
// e no estilo das bancas que os aplicaram (FCC, FGV, Cebraspe, Vunesp).
// tipo "me" = múltipla escolha (5 alternativas) | tipo "ce" = Certo/Errado (estilo Cebraspe)
// exp[i] explica por que a alternativa i está certa ou errada.
window.QUESTOES = window.QUESTOES || [];
window.QUESTOES.push(
// ======================= BANCO DE DADOS =======================
{
  id: "bd01", t: "bd", assunto: "Normalização — 2FN e 3FN", banca: "FCC", tipo: "me", dif: 2,
  base: "AL-PE 2014 (Sistemas) · ALESC 2024 — Normalização de dados",
  enunciado: "Na Assembleia, a tabela PROPOSICAO_AUTOR(<u>num_proposicao</u>, <u>cpf_deputado</u>, nome_deputado, partido_deputado, data_protocolo) registra a autoria de proposições, sendo a chave primária composta por num_proposicao e cpf_deputado. Sabe-se que data_protocolo depende apenas de num_proposicao e que partido_deputado e nome_deputado dependem apenas de cpf_deputado. Essa tabela",
  alts: [
    "está na 3FN, pois todos os atributos são atômicos.",
    "viola a 2FN, pois há atributos não-chave que dependem de parte da chave primária.",
    "viola apenas a 3FN, por haver dependência transitiva entre nome_deputado e partido_deputado.",
    "viola a 1FN, porque a chave primária é composta.",
    "está na FNBC, pois cpf_deputado é determinante e integra a chave."
  ],
  correta: 1,
  exp: [
    "Atomicidade garante apenas a 1FN. A 3FN exige também ausência de dependências parciais e transitivas.",
    "Correta. data_protocolo depende só de num_proposicao e nome/partido dependem só de cpf_deputado: são dependências PARCIAIS da chave composta, o que viola a 2FN. Solução: decompor em PROPOSICAO(num, data_protocolo), DEPUTADO(cpf, nome, partido) e AUTORIA(num, cpf).",
    "A tabela já falha antes, na 2FN. Além disso, o enunciado não diz que partido dependa de nome.",
    "Chave composta não viola a 1FN; a 1FN trata de atributos atômicos e ausência de grupos repetitivos.",
    "Na FNBC todo determinante deve ser chave candidata; cpf_deputado sozinho determina atributos e não é chave candidata, logo a tabela não está na FNBC."
  ]
},
{
  id: "bd02", t: "bd", assunto: "SQL — GROUP BY e HAVING", banca: "FGV", tipo: "me", dif: 2,
  base: "ALESC 2024 · ALEP-PR 2024 — SQL ANSI (DML)",
  enunciado: "Considere a tabela VOTO(id_sessao, id_deputado, opcao), em que opcao ∈ {'SIM','NAO','ABST'}. Deseja-se listar os deputados que votaram 'SIM' em mais de 10 sessões. A consulta correta é:",
  alts: [
    "SELECT id_deputado FROM VOTO WHERE COUNT(*) > 10 AND opcao = 'SIM' GROUP BY id_deputado;",
    "SELECT id_deputado, COUNT(*) FROM VOTO GROUP BY id_deputado HAVING opcao = 'SIM' AND COUNT(*) > 10;",
    "SELECT id_deputado FROM VOTO WHERE opcao = 'SIM' GROUP BY id_deputado HAVING COUNT(*) > 10;",
    "SELECT id_deputado FROM VOTO GROUP BY id_deputado, opcao WHERE COUNT(*) > 10;",
    "SELECT DISTINCT id_deputado FROM VOTO HAVING opcao = 'SIM' AND COUNT(id_sessao) > 10;"
  ],
  correta: 2,
  exp: [
    "Funções de agregação não podem ser usadas no WHERE, pois o WHERE é avaliado antes do agrupamento.",
    "HAVING atua sobre grupos; 'opcao' não está no GROUP BY nem agregada, então não pode ser referenciada no HAVING (erro no SQL padrão). O filtro de linha deve ir para o WHERE.",
    "Correta. WHERE filtra as linhas (só votos SIM), GROUP BY agrupa por deputado e HAVING filtra os grupos com contagem > 10.",
    "Sintaxe inválida: WHERE vem antes do GROUP BY e não aceita agregação.",
    "Sem GROUP BY, o HAVING trata a tabela inteira como um grupo; além disso, 'opcao' não agregada é inválida."
  ]
},
{
  id: "bd03", t: "bd", assunto: "Transações — níveis de isolamento", banca: "Cebraspe", tipo: "ce", dif: 3,
  base: "ALEP-PR 2024 — Processamento de transações, controle de concorrência",
  enunciado: "No nível de isolamento READ COMMITTED, uma transação não lê dados ainda não confirmados por outras transações, mas pode sofrer leitura não repetível e leitura fantasma.",
  alts: ["Certo", "Errado"], correta: 0,
  exp: [
    "Certo. READ COMMITTED evita apenas a leitura suja (dirty read). A leitura não repetível só é evitada a partir de REPEATABLE READ, e o fantasma, no padrão SQL, apenas em SERIALIZABLE.",
    "O item está correto: READ COMMITTED impede somente leitura suja."
  ]
},
{
  id: "bd04", t: "bd", assunto: "Propriedades ACID", banca: "Vunesp", tipo: "me", dif: 1,
  base: "ALESP 2022 (Administrador de Banco de Dados) — Propriedades ACID",
  enunciado: "Em um SGBD relacional, a propriedade que garante que, uma vez confirmada (COMMIT), uma transação terá seus efeitos preservados mesmo em caso de falha de energia é a",
  alts: ["atomicidade.", "consistência.", "isolamento.", "durabilidade.", "serializabilidade."],
  correta: 3,
  exp: [
    "Atomicidade: tudo ou nada — a transação é executada por completo ou desfeita por completo.",
    "Consistência: a transação leva o banco de um estado válido a outro, respeitando as restrições de integridade.",
    "Isolamento: transações concorrentes não interferem entre si (o resultado equivale a alguma execução serial).",
    "Correta. Durabilidade: efeitos confirmados persistem, garantidos por log de transações (write-ahead logging) e mecanismos de recuperação.",
    "Serializabilidade é critério de correção do controle de concorrência, não uma das quatro propriedades ACID."
  ]
},
{
  id: "bd05", t: "bd", assunto: "Junções externas", banca: "FCC", tipo: "me", dif: 2,
  base: "AL-PE 2014 · ALEMS 2025 — SQL (subconsultas, junções)",
  enunciado: "Considere as tabelas DEPUTADO(id, nome) e PROJETO(id, id_autor, ementa). Para listar TODOS os deputados, inclusive os que não apresentaram projetos, junto com as ementas de seus projetos (quando houver), deve-se usar:",
  alts: [
    "SELECT d.nome, p.ementa FROM DEPUTADO d INNER JOIN PROJETO p ON p.id_autor = d.id;",
    "SELECT d.nome, p.ementa FROM DEPUTADO d LEFT OUTER JOIN PROJETO p ON p.id_autor = d.id;",
    "SELECT d.nome, p.ementa FROM DEPUTADO d RIGHT OUTER JOIN PROJETO p ON p.id_autor = d.id;",
    "SELECT d.nome, p.ementa FROM DEPUTADO d, PROJETO p;",
    "SELECT d.nome, p.ementa FROM DEPUTADO d LEFT JOIN PROJETO p ON p.id_autor = d.id WHERE p.id IS NOT NULL;"
  ],
  correta: 1,
  exp: [
    "INNER JOIN só retorna deputados que têm projeto correspondente.",
    "Correta. LEFT OUTER JOIN preserva todas as linhas da tabela à esquerda (DEPUTADO); onde não há projeto, as colunas de PROJETO vêm como NULL.",
    "RIGHT JOIN preservaria todos os projetos, não todos os deputados.",
    "Sem condição de junção, gera produto cartesiano (todas as combinações).",
    "O filtro 'p.id IS NOT NULL' elimina justamente os deputados sem projeto, anulando o efeito do LEFT JOIN."
  ]
},
{
  id: "bd06", t: "bd", assunto: "NoSQL e Teorema CAP", banca: "FGV", tipo: "me", dif: 2,
  base: "ALEP-PR 2024 — NoSQL, Teorema CAP · ALESC 2024 — Noções de NoSQL",
  enunciado: "Sobre bancos de dados NoSQL e o Teorema CAP, assinale a afirmativa correta.",
  alts: [
    "O Teorema CAP afirma que um sistema distribuído pode garantir simultaneamente consistência, disponibilidade e tolerância a partição em qualquer situação.",
    "Bancos orientados a grafos, como o Neo4j, são os mais indicados para armazenar pares chave-valor simples em cache.",
    "Na ocorrência de partição de rede, um sistema distribuído precisa optar entre manter a consistência ou a disponibilidade.",
    "Bancos orientados a documentos exigem esquema rígido definido antes da inserção dos dados.",
    "O modelo BASE prioriza consistência forte e imediata em detrimento da disponibilidade."
  ],
  correta: 2,
  exp: [
    "É justamente o contrário: o CAP diz que não é possível garantir as três propriedades ao mesmo tempo quando há partição.",
    "Grafos servem a dados altamente relacionados (redes, recomendações). Chave-valor em cache é o caso típico do Redis.",
    "Correta. Com partição (P) inevitável em sistemas distribuídos, escolhe-se CP (consistência) ou AP (disponibilidade).",
    "Bancos de documentos (MongoDB) são flexíveis quanto ao esquema (schema-less / schema-on-read).",
    "BASE = Basically Available, Soft state, Eventual consistency: prioriza disponibilidade e aceita consistência eventual."
  ]
},
{
  id: "bd07", t: "bd", assunto: "Índices", banca: "Cebraspe", tipo: "ce", dif: 2,
  base: "ALESC 2024 — Tabelas, visões e índices; tuning",
  enunciado: "A criação de índices em colunas frequentemente usadas em cláusulas WHERE tende a acelerar consultas, mas aumenta o custo das operações de INSERT, UPDATE e DELETE, pois os índices precisam ser mantidos.",
  alts: ["Certo", "Errado"], correta: 0,
  exp: [
    "Certo. É o trade-off clássico do tuning: índices reduzem varreduras completas (full scan) na leitura, mas cada escrita exige atualizar também as estruturas de índice (por exemplo, B-tree).",
    "O item descreve corretamente o custo-benefício dos índices."
  ]
},
{
  id: "bd08", t: "bd", assunto: "Comandos DDL × DML × DCL", banca: "Vunesp", tipo: "me", dif: 1,
  base: "ALESP 2022 — SQL · ALEMS 2025 — SQL (DML, DDL, DCL)",
  enunciado: "Assinale a alternativa que apresenta, respectivamente, um comando DDL, um DML e um DCL.",
  alts: [
    "SELECT, GRANT, ALTER",
    "CREATE, UPDATE, REVOKE",
    "INSERT, DROP, COMMIT",
    "TRUNCATE, GRANT, DELETE",
    "ALTER, ROLLBACK, SELECT"
  ],
  correta: 1,
  exp: [
    "SELECT é DML (ou DQL), GRANT é DCL e ALTER é DDL: a ordem está trocada.",
    "Correta. CREATE define estrutura (DDL); UPDATE manipula dados (DML); REVOKE retira privilégios (DCL).",
    "INSERT é DML e DROP é DDL (ordem trocada); COMMIT é controle de transação (DTL/TCL).",
    "TRUNCATE é DDL, mas GRANT é DCL e DELETE é DML: a ordem não confere.",
    "ROLLBACK é controle de transação, e SELECT não é DCL."
  ]
},
{
  id: "bd09", t: "bd", assunto: "Modelo ER — relacionamento N:N", banca: "FCC", tipo: "me", dif: 1,
  base: "AL-PE 2014 — Modelagem de dados: modelo entidade-relacionamento",
  enunciado: "No modelo conceitual, um DEPUTADO pode integrar várias COMISSÕES e cada COMISSÃO é composta por vários deputados, registrando-se a data de ingresso de cada deputado em cada comissão. No mapeamento para o modelo relacional, a data de ingresso deve",
  alts: [
    "ser um atributo da tabela DEPUTADO.",
    "ser um atributo da tabela COMISSAO.",
    "ser um atributo de uma tabela associativa cuja chave primária combina as chaves de DEPUTADO e COMISSAO.",
    "ser descartada, pois relacionamentos não podem ter atributos.",
    "ser um atributo multivalorado na tabela DEPUTADO."
  ],
  correta: 2,
  exp: [
    "Um deputado tem várias datas de ingresso (uma por comissão); ela não é atributo só do deputado.",
    "Pela mesma razão, também não é atributo apenas da comissão.",
    "Correta. Relacionamento N:N gera tabela associativa (ex.: MEMBRO_COMISSAO) com as chaves estrangeiras das duas entidades; o atributo do relacionamento (data_ingresso) fica nela.",
    "Relacionamentos podem ter atributos no MER.",
    "Atributo multivalorado violaria a 1FN e perderia a associação com a comissão."
  ]
},
{
  id: "bd10", t: "bd", assunto: "Funções analíticas e CTE", banca: "FGV", tipo: "me", dif: 3,
  base: "ALEMS 2025 — Consultas avançadas (subconsultas, CTEs e funções analíticas)",
  enunciado: "Considere a consulta:<pre>WITH r AS (\n  SELECT id_deputado, partido, qtd_projetos,\n         ROW_NUMBER() OVER (PARTITION BY partido ORDER BY qtd_projetos DESC) AS pos\n  FROM PRODUCAO\n)\nSELECT * FROM r WHERE pos = 1;</pre>O resultado retorna:",
  alts: [
    "o deputado com mais projetos de toda a Assembleia, apenas uma linha.",
    "uma linha por partido, com o deputado de maior qtd_projetos em cada partido (desempates resolvidos arbitrariamente).",
    "todos os deputados empatados na primeira posição de cada partido.",
    "erro, pois funções de janela não podem ser usadas em CTE.",
    "os deputados ordenados por partido, sem filtragem."
  ],
  correta: 1,
  exp: [
    "PARTITION BY partido reinicia a numeração em cada partido; logo há uma linha por partido, não uma única.",
    "Correta. ROW_NUMBER atribui 1, 2, 3... dentro de cada partição; filtrando pos = 1, obtém-se o primeiro de cada partido. Em empate, apenas um recebe 1 (para incluir empates, usar RANK ou DENSE_RANK).",
    "Isso aconteceria com RANK()/DENSE_RANK(), não com ROW_NUMBER().",
    "Funções de janela podem ser usadas em CTEs; o filtro por pos é feito justamente na consulta externa.",
    "Há filtragem pela cláusula WHERE pos = 1."
  ]
},

// ======================= ENGENHARIA DE SOFTWARE =======================
{
  id: "es01", t: "engsw", assunto: "UML — include × extend", banca: "FCC", tipo: "me", dif: 1,
  base: "AL-PE 2014 — UML 2.0: modelos e diagramas",
  enunciado: "No sistema de protocolo legislativo, o caso de uso 'Protocolar Proposição' SEMPRE executa 'Validar Assinatura Digital' e, SOMENTE quando a proposição tramita em regime de urgência, executa 'Notificar Mesa Diretora'. Os relacionamentos adequados são, respectivamente,",
  alts: [
    "&lt;&lt;extend&gt;&gt; e &lt;&lt;include&gt;&gt;",
    "&lt;&lt;include&gt;&gt; e &lt;&lt;extend&gt;&gt;",
    "generalização e &lt;&lt;include&gt;&gt;",
    "&lt;&lt;include&gt;&gt; e generalização",
    "associação e dependência"
  ],
  correta: 1,
  exp: [
    "Invertido: extend é para comportamento opcional/condicional.",
    "Correta. Include: comportamento obrigatório, sempre incorporado ao caso base. Extend: comportamento condicional, inserido em um ponto de extensão quando a condição (urgência) ocorre.",
    "Generalização indica especialização de casos de uso ou atores, não execução obrigatória.",
    "A notificação condicional é extend, não generalização.",
    "Associação liga ator a caso de uso; não expressa a semântica pedida."
  ]
},
{
  id: "es02", t: "engsw", assunto: "Agregação × composição", banca: "Cebraspe", tipo: "ce", dif: 2,
  base: "ALEP-PR 2024 — Modelagem de classes (UML)",
  enunciado: "Em um diagrama de classes, a composição, representada por losango preenchido, indica que as partes não existem independentemente do todo, de modo que a destruição do objeto todo implica a destruição de suas partes.",
  alts: ["Certo", "Errado"], correta: 0,
  exp: [
    "Certo. Composição é uma agregação forte, com dependência de ciclo de vida (ex.: Sessão e seus Itens de Pauta). A agregação simples (losango vazio) permite que as partes existam sem o todo (ex.: Comissão e Deputados).",
    "O item está correto."
  ]
},
{
  id: "es03", t: "engsw", assunto: "Padrões de projeto GoF", banca: "FGV", tipo: "me", dif: 2,
  base: "ALESC 2024 — Design patterns · ALEP-PR 2024 — Padrões GoF",
  enunciado: "O sistema da Assembleia precisa notificar automaticamente o portal, o aplicativo móvel e o serviço de e-mail sempre que o status de uma proposição mudar, sem que a classe Proposicao conheça as classes concretas desses destinatários. O padrão de projeto mais adequado é o",
  alts: ["Singleton.", "Adapter.", "Observer.", "Builder.", "Facade."],
  correta: 2,
  exp: [
    "Singleton garante uma única instância de uma classe; não trata notificação.",
    "Adapter converte a interface de uma classe em outra esperada pelo cliente.",
    "Correta. Observer define uma dependência um-para-muitos: quando o sujeito muda de estado, todos os observadores registrados são notificados, com baixo acoplamento.",
    "Builder separa a construção de um objeto complexo de sua representação.",
    "Facade oferece interface simplificada para um subsistema."
  ]
},
{
  id: "es04", t: "engsw", assunto: "Ciclo de vida — modelo espiral", banca: "FCC", tipo: "me", dif: 1,
  base: "AL-PE 2014 — Conceitos de ciclo de vida",
  enunciado: "O modelo de processo de software proposto por Boehm, que organiza o desenvolvimento em ciclos sucessivos e tem como característica central a análise explícita de riscos a cada volta, é o modelo",
  alts: ["cascata.", "em V.", "espiral.", "incremental.", "de prototipação descartável."],
  correta: 2,
  exp: [
    "O cascata é sequencial e linear, sem ciclos de análise de risco.",
    "O modelo em V associa cada fase de desenvolvimento a uma fase de teste.",
    "Correta. O espiral (Boehm, 1988) combina prototipação com o controle sistemático do cascata; cada volta passa por definição de objetivos, avaliação e redução de riscos, desenvolvimento e planejamento.",
    "O incremental entrega o produto em partes, mas a análise de riscos não é seu elemento definidor.",
    "A prototipação foca em esclarecer requisitos."
  ]
},
{
  id: "es05", t: "engsw", assunto: "Testes — valor-limite", banca: "FGV", tipo: "me", dif: 2,
  base: "ALESC 2024 — Conceitos de teste de software",
  enunciado: "Um campo aceita a idade do servidor entre 18 e 75 anos, inclusive. Aplicando a técnica de análise de valor-limite, o conjunto de casos de teste mais adequado é:",
  alts: [
    "{18, 75}",
    "{17, 18, 75, 76}",
    "{0, 50, 100}",
    "{30, 40, 50, 60}",
    "{-1, 18, 75}"
  ],
  correta: 1,
  exp: [
    "Testa apenas os limites válidos; faltam os valores imediatamente fora da faixa.",
    "Correta. A análise de valor-limite (caixa-preta) testa os limites e seus vizinhos imediatos: 17 (inválido), 18 (válido), 75 (válido), 76 (inválido).",
    "São representantes de partições, não valores de fronteira.",
    "Todos são da partição válida interna.",
    "-1 não é vizinho do limite inferior, e falta o 76."
  ]
},
{
  id: "es06", t: "engsw", assunto: "Requisitos não funcionais", banca: "Cebraspe", tipo: "ce", dif: 1,
  base: "ALEP-PR 2024 — Engenharia de requisitos",
  enunciado: "O requisito 'o painel de votação deve exibir o resultado em até 2 segundos após o encerramento da votação' é um requisito funcional, pois descreve um serviço que o sistema deve prestar.",
  alts: ["Certo", "Errado"], correta: 1,
  exp: [
    "A exibição do resultado é funcional, mas a restrição de tempo (até 2 segundos) é atributo de qualidade de desempenho, ou seja, requisito NÃO funcional.",
    "Errado. O item descreve restrição de desempenho (requisito não funcional). O requisito funcional seria apenas 'exibir o resultado da votação'."
  ]
},
{
  id: "es07", t: "engsw", assunto: "SOLID", banca: "FGV", tipo: "me", dif: 2,
  base: "ALEMS 2025 — Boas práticas (SOLID)",
  enunciado: "Uma classe RelatorioSessao calcula estatísticas de votação, gera o PDF e envia o arquivo por e-mail. Refatorá-la para que cada uma dessas responsabilidades fique em uma classe própria atende diretamente ao princípio",
  alts: [
    "da Substituição de Liskov.",
    "da Responsabilidade Única.",
    "da Segregação de Interfaces.",
    "da Inversão de Dependência.",
    "do Aberto/Fechado."
  ],
  correta: 1,
  exp: [
    "Liskov: subtipos devem poder substituir seus tipos base sem quebrar o comportamento esperado.",
    "Correta. SRP: uma classe deve ter um único motivo para mudar. Cálculo, renderização e envio são três motivos distintos.",
    "ISP: clientes não devem depender de interfaces que não usam (interfaces enxutas).",
    "DIP: módulos de alto nível devem depender de abstrações, não de implementações concretas.",
    "OCP: aberto para extensão, fechado para modificação."
  ]
},
{
  id: "es08", t: "engsw", assunto: "Análise de Pontos de Função", banca: "FCC", tipo: "me", dif: 3,
  base: "ALEP-PR 2024 — Análise de Pontos de Função (APF)",
  enunciado: "Na APF (IFPUG), um arquivo lógico mantido por OUTRA aplicação e apenas referenciado pela aplicação que está sendo contada é classificado como",
  alts: [
    "Arquivo Lógico Interno (ALI).",
    "Arquivo de Interface Externa (AIE).",
    "Entrada Externa (EE).",
    "Consulta Externa (CE).",
    "Saída Externa (SE)."
  ],
  correta: 1,
  exp: [
    "ALI é mantido DENTRO da fronteira da aplicação contada.",
    "Correta. AIE: grupo de dados logicamente relacionado, referenciado pela aplicação, mas mantido por outra aplicação (fora da fronteira).",
    "EE é função de transação que processa dados vindos de fora e mantém ALIs.",
    "CE é transação que recupera dados sem cálculos nem dados derivados.",
    "SE é transação que envia dados para fora com lógica de processamento (cálculos, dados derivados)."
  ]
},
{
  id: "es09", t: "engsw", assunto: "Complexidade ciclomática", banca: "Cebraspe", tipo: "ce", dif: 3,
  base: "AL-PE 2014 — Técnicas de teste",
  enunciado: "Um grafo de fluxo de controle com 9 arestas e 7 nós, em um único componente conexo, possui complexidade ciclomática igual a 4, o que indica o número mínimo de caminhos independentes a serem testados para cobertura de caminhos básicos.",
  alts: ["Certo", "Errado"], correta: 0,
  exp: [
    "Certo. V(G) = E − N + 2P = 9 − 7 + 2×1 = 4. A métrica de McCabe indica o número de caminhos linearmente independentes (teste do caminho básico).",
    "O cálculo está correto: 9 − 7 + 2 = 4."
  ]
},

// ======================= ÁGIL =======================
{
  id: "ag01", t: "agil", assunto: "Scrum — responsabilidades", banca: "FGV", tipo: "me", dif: 1,
  base: "ALESC 2024 · ALEAM 2025 — Scrum",
  enunciado: "Segundo o Guia do Scrum (2020), a responsabilidade por ordenar os itens do Product Backlog e maximizar o valor do produto resultante do trabalho do Scrum Team é do",
  alts: ["Scrum Master.", "Product Owner.", "conjunto de Developers.", "gerente de projetos.", "patrocinador (stakeholder principal)."],
  correta: 1,
  exp: [
    "O Scrum Master é responsável pela eficácia do Scrum Team e por estabelecer o Scrum conforme o Guia.",
    "Correta. O Product Owner é uma pessoa, não um comitê, e responde pelo gerenciamento efetivo do Product Backlog e pela maximização do valor.",
    "Os Developers criam o Incremento e são responsáveis pelo Sprint Backlog.",
    "Não existe o papel de gerente de projetos no Scrum.",
    "Stakeholders podem influenciar, mas a decisão sobre o Product Backlog é do PO."
  ]
},
{
  id: "ag02", t: "agil", assunto: "Scrum — compromissos dos artefatos", banca: "Cebraspe", tipo: "ce", dif: 2,
  base: "ALEP-PR 2024 — Metodologias ágeis",
  enunciado: "No Scrum, a Definição de Pronto é o compromisso associado ao Sprint Backlog, e a Meta da Sprint é o compromisso associado ao Incremento.",
  alts: ["Certo", "Errado"], correta: 1,
  exp: [
    "A associação está trocada.",
    "Errado. Pelo Guia 2020: Product Backlog → Meta do Produto; Sprint Backlog → Meta da Sprint; Incremento → Definição de Pronto."
  ]
},
{
  id: "ag03", t: "agil", assunto: "Kanban — limite de WIP", banca: "FCC", tipo: "me", dif: 1,
  base: "ALESC 2024 · ALEAM 2025 — Kanban",
  enunciado: "A equipe de sustentação de sistemas da Assembleia adotou um quadro Kanban, mas o tempo de atendimento das demandas continua crescendo, pois muitos itens são iniciados e poucos terminados. A prática do Kanban que ataca diretamente esse problema é",
  alts: [
    "estimar com Planning Poker.",
    "definir sprints de duração fixa.",
    "limitar o trabalho em progresso (WIP) em cada etapa do fluxo.",
    "criar papéis formais de Product Owner e Scrum Master.",
    "realizar reuniões de retrospectiva a cada duas semanas."
  ],
  correta: 2,
  exp: [
    "Planning Poker é técnica de estimativa, não controle de fluxo.",
    "Kanban não prescreve iterações de tamanho fixo.",
    "Correta. Limitar o WIP força a equipe a terminar antes de começar algo novo, reduzindo o lead time (Lei de Little: lead time = WIP / vazão).",
    "Kanban não prescreve papéis.",
    "Retrospectivas ajudam a melhorar, mas não atacam diretamente o excesso de itens em andamento."
  ]
},
{
  id: "ag04", t: "agil", assunto: "TDD", banca: "FGV", tipo: "me", dif: 1,
  base: "ALESC 2024 — TDD · ALEAM 2025 — Testes (TDD, BDD)",
  enunciado: "A sequência correta do ciclo do Test-Driven Development (TDD) é:",
  alts: [
    "escrever o código, escrever o teste, refatorar.",
    "escrever um teste que falha, escrever o código mínimo para passar, refatorar.",
    "refatorar, escrever o teste, escrever o código.",
    "escrever todos os testes do sistema, depois todo o código, depois integrar.",
    "escrever o código, executar testes manuais, documentar."
  ],
  correta: 1,
  exp: [
    "No TDD o teste vem antes do código.",
    "Correta. Ciclo Red–Green–Refactor: vermelho (teste falha), verde (código mínimo faz passar), refatoração (melhora o design mantendo os testes verdes).",
    "A refatoração é a última etapa, feita com os testes passando.",
    "TDD é incremental, um pequeno teste por vez.",
    "Não descreve TDD."
  ]
},
{
  id: "ag05", t: "agil", assunto: "XP — práticas", banca: "Cebraspe", tipo: "ce", dif: 1,
  base: "AL-PE 2014 — Metodologias SCRUM e XP",
  enunciado: "Programação em par, integração contínua, refatoração e propriedade coletiva do código são práticas da Extreme Programming (XP).",
  alts: ["Certo", "Errado"], correta: 0,
  exp: [
    "Certo. Todas são práticas clássicas da XP, ao lado de TDD, releases pequenos, design simples, padrões de codificação, ritmo sustentável e cliente presente.",
    "O item está correto."
  ]
},
{
  id: "ag06", t: "agil", assunto: "Scrum — eventos e timebox", banca: "FCC", tipo: "me", dif: 2,
  base: "ALEMS 2025 · ALESC 2024 — Scrum",
  enunciado: "De acordo com o Guia do Scrum (2020), assinale a alternativa correta sobre os eventos.",
  alts: [
    "A Daily Scrum tem timebox de 30 minutos e é conduzida obrigatoriamente pelo Scrum Master.",
    "A Sprint Review é uma reunião de status em que o time apresenta slides aos gerentes.",
    "Uma Sprint só pode ser cancelada pelo Product Owner, quando a Meta da Sprint se torna obsoleta.",
    "A Sprint Retrospective ocorre antes da Sprint Review.",
    "Para uma Sprint de um mês, a Sprint Planning tem timebox de 4 horas."
  ],
  correta: 2,
  exp: [
    "A Daily tem 15 minutos e é um evento para os Developers; o Scrum Master não precisa conduzi-la.",
    "A Review é sessão de trabalho colaborativa com stakeholders para inspecionar o Incremento e adaptar o Product Backlog, não apresentação de status.",
    "Correta. Somente o Product Owner tem autoridade para cancelar a Sprint.",
    "A Retrospectiva é o último evento da Sprint, após a Review.",
    "O máximo é de 8 horas para Sprint de um mês."
  ]
},
{
  id: "ag07", t: "agil", assunto: "BDD", banca: "FGV", tipo: "me", dif: 2,
  base: "ALEAM 2025 · ALEMS 2025 — TDD/BDD",
  enunciado: "Um cenário escrito como 'Dado que o deputado está autenticado, Quando ele registra voto SIM na proposição aberta, Então o painel deve contabilizar o voto' é característico de",
  alts: ["TDD com JUnit.", "BDD com Gherkin.", "teste de carga.", "teste de mutação.", "análise estática de código."],
  correta: 1,
  exp: [
    "TDD trabalha com testes de unidade escritos em código; a sintaxe Dado/Quando/Então é própria do BDD.",
    "Correta. BDD descreve comportamentos em linguagem ubíqua; a sintaxe Gherkin (Given/When/Then) é usada por ferramentas como Cucumber.",
    "Teste de carga mede o desempenho sob volume.",
    "Teste de mutação avalia a qualidade da suíte de testes introduzindo defeitos artificiais.",
    "Análise estática examina o código sem executá-lo."
  ]
},
{
  id: "ag08", t: "agil", assunto: "Qualidade — MPS.BR", banca: "Cebraspe", tipo: "ce", dif: 2,
  base: "ALEP-PR 2024 — Qualidade de software",
  enunciado: "No modelo MPS.BR, os níveis de maturidade vão de A a G, sendo o nível A o inicial, de menor maturidade.",
  alts: ["Certo", "Errado"], correta: 1,
  exp: [
    "A escala está invertida.",
    "Errado. No MPS-SW, G (Parcialmente Gerenciado) é o nível inicial e A (Em Otimização) é o mais alto."
  ]
}
);
