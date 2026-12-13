// Questões discursivas no formato das bancas:
// - FCC (AL-PE 2014): "Prova Discursiva/Estudo de Caso" — uma questão prática; avalia domínio do conteúdo aplicado,
//   precisão da linguagem, fluência e coerência da exposição e correção gramatical; nota 0–100, mínimo 50.
// - FGV (ALESC 2024 e outras): questão discursiva sobre conhecimentos específicos; avalia acerto das respostas
//   (conteúdo) e domínio da modalidade escrita (expressão).
// rubrica[].grupos: cada grupo é uma lista de sinônimos; o grupo conta como atendido se QUALQUER termo aparecer.
window.CRITERIOS_BANCA = {
  FCC: {
    nome: "FCC — Estudo de Caso (modelo AL-PE 2014)",
    escala: "0 a 100 pontos; habilitado com nota ≥ 50",
    blocos: [
      { nome: "Domínio do conteúdo aplicado", peso: 70, desc: "Resolve o caso concreto, responde a TODOS os quesitos, usa os conceitos técnicos corretos e justifica as escolhas." },
      { nome: "Precisão da linguagem, fluência e coerência", peso: 20, desc: "Terminologia técnica exata, encadeamento lógico, parágrafos por quesito, sem divagação." },
      { nome: "Correção gramatical", peso: 10, desc: "Norma-padrão: concordância, regência, pontuação, ortografia." }
    ],
    zero: "Nota zero se: identificar o candidato, estiver em branco, ilegível ou fugir ao tema."
  },
  FGV: {
    nome: "FGV — Questão discursiva de conhecimentos específicos",
    escala: "Conteúdo (acerto das respostas) + domínio da modalidade escrita",
    blocos: [
      { nome: "Conteúdo — acerto dos quesitos", peso: 80, desc: "Cada quesito tem pontuação própria no espelho; a FGV pontua o ITEM esperado, não a extensão do texto." },
      { nome: "Domínio da modalidade escrita", peso: 20, desc: "Descontos por erros de ortografia, morfossintaxe, propriedade vocabular e pontuação." }
    ],
    zero: "Nota zero se: fugir ao tema, identificar o candidato, estiver em branco ou ilegível."
  },
  IDECAN: {
    nome: "IDECAN — Questão discursiva (modelo ALECE 2026)",
    escala: "Máximo de 20 linhas por questão; o que ultrapassar é desconsiderado",
    blocos: [
      { nome: "Conteúdo — abordagem de todos os tópicos pedidos", peso: 80, desc: "A IDECAN enumera no comando o que deve ser abordado; cada tópico vale pontos. Aplique ao cenário apresentado." },
      { nome: "Aspectos formais e gramaticais", peso: 20, desc: "Texto dissertativo, coesão, norma-padrão; respeito ao limite de linhas." }
    ],
    zero: "Nota zero se: fugir ao tema, identificar o candidato, estiver em branco ou fora do caderno definitivo."
  }
};

window.DISCURSIVAS = [
{
  id: "d01", t: "bd", banca: "FCC", titulo: "Modelagem do sistema de tramitação de proposições",
  formato: "Estudo de caso — Informática/Sistemas (modelo AL-PE 2014)", linhas: "20 a 30 linhas",
  enunciado: `A Assembleia Legislativa mantém uma planilha única para controlar a tramitação de proposições, com as colunas: <i>numero_proposicao, tipo, ementa, cpf_autor, nome_autor, partido_autor, comissao, presidente_comissao, data_entrada_comissao, parecer</i>. Uma proposição pode ter vários autores e passar por várias comissões. Têm ocorrido inconsistências: o mesmo deputado aparece com partidos diferentes e a alteração do presidente de uma comissão exige editar dezenas de linhas.
<br><br>Na condição de Analista Legislativo, elabore um texto que:
<ol type="a">
<li>identifique e explique as anomalias decorrentes da estrutura atual, relacionando-as às formas normais violadas;</li>
<li>proponha o modelo relacional normalizado até a 3FN, indicando tabelas, chaves primárias e estrangeiras;</li>
<li>indique dois mecanismos do SGBD que garantam a integridade e o desempenho das consultas de tramitação.</li>
</ol>`,
  rubrica: [
    { item: "a) Anomalias de inserção, atualização e exclusão", peso: 20, desc: "Cita as três anomalias com exemplos do caso (partido divergente = anomalia de atualização).",
      grupos: [["anomalia de atualização","anomalia de alteração","atualização"],["anomalia de inserção","inserção"],["anomalia de exclusão","exclusão","remoção"],["redundância","redundante","repetição"]] },
    { item: "a) Formas normais violadas", peso: 20, desc: "Relaciona: dados de autor/comissão dependem de parte da chave (2FN); presidente depende de comissão, não da chave (3FN); múltiplos autores em uma célula (1FN).",
      grupos: [["2fn","segunda forma normal","dependência parcial"],["3fn","terceira forma normal","dependência transitiva","transitiva"],["1fn","primeira forma normal","atômic","multivalorad"]] },
    { item: "b) Modelo relacional normalizado", peso: 35, desc: "Tabelas DEPUTADO, PROPOSICAO, COMISSAO, AUTORIA (N:N) e TRAMITACAO (N:N com data e parecer), com PK/FK corretas.",
      grupos: [["deputado","parlamentar","autor"],["proposicao","proposição"],["comissao","comissão"],["autoria","proposicao_autor","associativa"],["tramitacao","tramitação","passagem"],["chave primária","pk","primary key"],["chave estrangeira","fk","foreign key"]] },
    { item: "c) Integridade e desempenho", peso: 15, desc: "Integridade referencial (FK, ON DELETE/UPDATE), restrições (NOT NULL, UNIQUE, CHECK), transações ACID; índices nas FKs e colunas de busca.",
      grupos: [["integridade referencial","foreign key","chave estrangeira"],["índice","indice","index"],["check","unique","not null","constraint","restrição"],["transação","acid","trigger","gatilho"]] },
    { item: "Clareza e organização por quesito", peso: 10, desc: "Responde na ordem a, b, c; terminologia precisa; conclui." , grupos: [] }
  ],
  padrao: `<p><b>a)</b> A planilha concentra fatos de entidades distintas (proposição, deputado, comissão e tramitação) em uma única estrutura, gerando <b>redundância</b> e três anomalias: de <b>atualização</b> (alterar o partido de um deputado ou o presidente de uma comissão exige editar várias linhas; esquecer uma gera inconsistência, como o deputado com dois partidos); de <b>inserção</b> (não é possível cadastrar uma comissão sem uma proposição tramitando nela); e de <b>exclusão</b> (excluir a única proposição de um deputado apaga também seus dados). Quanto às formas normais: se houver vários autores na mesma célula, viola-se a <b>1FN</b> (atributo não atômico); considerando a chave composta (numero_proposicao, cpf_autor, comissao), nome_autor e partido_autor dependem apenas de cpf_autor, e ementa e tipo dependem apenas de numero_proposicao — <b>dependências parciais, violando a 2FN</b>; presidente_comissao depende de comissao, atributo não chave na tabela decomposta — <b>dependência transitiva, violando a 3FN</b>.</p>
<p><b>b)</b> Modelo proposto: DEPUTADO(<u>cpf</u>, nome, partido); PROPOSICAO(<u>numero</u>, tipo, ementa); COMISSAO(<u>id_comissao</u>, nome, cpf_presidente → DEPUTADO); AUTORIA(<u>numero → PROPOSICAO, cpf → DEPUTADO</u>), que resolve o N:N entre proposição e deputado; TRAMITACAO(<u>numero → PROPOSICAO, id_comissao → COMISSAO, data_entrada</u>, parecer), que registra cada passagem da proposição por comissão. Cada fato passa a ser armazenado uma única vez. (Se o histórico partidário for relevante, cria-se FILIACAO(cpf, partido, data_inicio, data_fim).)</p>
<p><b>c)</b> Para a integridade: <b>chaves estrangeiras</b> com integridade referencial (impedem tramitação de proposição inexistente), além de restrições NOT NULL, UNIQUE e CHECK (por exemplo, parecer em domínio válido), com as operações executadas em <b>transações ACID</b>. Para o desempenho: <b>índices</b> nas chaves estrangeiras e nas colunas usadas em filtros (numero, id_comissao, data_entrada), o que acelera as consultas de tramitação.</p>`,
  dicas: [
    "FCC valoriza resposta ao caso concreto: use os nomes das colunas do enunciado.",
    "Um parágrafo por quesito, na ordem pedida, facilita a correção pelo espelho.",
    "Não basta citar a forma normal: mostre QUAL dependência a viola."
  ]
},
{
  id: "d02", t: "seg", banca: "FGV", titulo: "Incidente de vazamento de dados no portal da Assembleia",
  formato: "Discursiva de conhecimentos específicos (modelo FGV)", linhas: "até 30 linhas",
  enunciado: `O portal de serviços da Assembleia, no qual cidadãos cadastram manifestações informando nome, CPF, endereço e, em alguns casos, dados de saúde, sofreu um ataque. A análise de logs indicou que o atacante explorou um campo de busca vulnerável e extraiu a base de cadastros. Os dados estavam armazenados sem criptografia e o servidor de banco de dados estava acessível diretamente pela internet.
<br><br>Com base na situação descrita:
<ol type="a">
<li>identifique a provável vulnerabilidade explorada e a forma correta de corrigi-la no código;</li>
<li>indique as obrigações da Assembleia, como controladora, diante do incidente, segundo a LGPD;</li>
<li>proponha três controles técnicos de infraestrutura e de dados que reduziriam o risco e o impacto de novos incidentes.</li>
</ol>`,
  rubrica: [
    { item: "a) Vulnerabilidade e correção", peso: 30, desc: "Injeção de SQL (OWASP A03 – Injection); correção com consultas parametrizadas/prepared statements, ORM, validação de entrada, menor privilégio do usuário do banco.",
      grupos: [["sql injection","injeção de sql","injeção sql","injection"],["parametrizad","prepared statement","bind"],["validação","sanitiz","whitelist","lista de permissão"],["menor privilégio","privilégio mínimo","least privilege"]] },
    { item: "b) Obrigações LGPD", peso: 30, desc: "Comunicar à ANPD e aos titulares em prazo razoável (incidente com risco/dano relevante); conteúdo da comunicação: dados afetados, titulares, medidas técnicas, riscos, medidas de mitigação; papel do encarregado; dados sensíveis (saúde) agravam o risco.",
      grupos: [["anpd","autoridade nacional"],["titular","titulares"],["comunicar","comunicação","notificar","notificação"],["encarregado","dpo"],["sensíve","saúde"]] },
    { item: "c) Controles técnicos", peso: 30, desc: "Ao menos três: segmentação de rede / banco em rede interna sem exposição; firewall/WAF; criptografia em repouso e em trânsito; MFA e gestão de acessos; monitoramento/SIEM e logs; backups; testes de intrusão/varredura de vulnerabilidades; minimização/pseudonimização.",
      grupos: [["waf","firewall de aplicação"],["segmenta","dmz","rede interna","não exposto","isolar"],["criptograf","cifrad","encrypt"],["siem","monitoramento","logs","auditoria"],["pentest","teste de intrusão","varredura","vulnerabilidade"],["pseudonimiz","anonimiz","minimiza"]] },
    { item: "Expressão escrita", peso: 10, desc: "Norma-padrão, coesão, vocabulário técnico apropriado.", grupos: [] }
  ],
  padrao: `<p><b>a)</b> O vetor mais provável é a <b>injeção de SQL</b> (categoria Injection do OWASP Top 10): o conteúdo digitado no campo de busca era concatenado ao comando SQL, permitindo alterar a consulta e extrair a tabela de cadastros. A correção primária é usar <b>consultas parametrizadas (prepared statements)</b> ou um ORM que vincule parâmetros, de modo que a entrada seja tratada sempre como dado. Complementarmente: validação de entrada por lista de permissão, mensagens de erro genéricas e conta de banco com <b>privilégio mínimo</b> (somente leitura nas tabelas necessárias).</p>
<p><b>b)</b> Como <b>controladora</b>, a Assembleia deve comunicar à <b>ANPD</b> e aos <b>titulares</b> a ocorrência do incidente de segurança que possa acarretar risco ou dano relevante (art. 48 da LGPD) — o que é o caso, pois houve <b>dados sensíveis de saúde</b> e CPF. A comunicação deve conter a natureza dos dados afetados, os titulares envolvidos, as medidas técnicas e de segurança utilizadas, os riscos relacionados, os motivos de eventual demora e as medidas adotadas para reverter ou mitigar os efeitos. O <b>encarregado</b> (DPO) conduz a interlocução com a ANPD e os titulares. A Assembleia deve ainda registrar o incidente, preservar evidências e revisar o relatório de impacto à proteção de dados.</p>
<p><b>c)</b> Controles propostos: (1) <b>segmentação de rede</b> — o banco de dados em rede interna, inacessível pela internet, com o portal em DMZ e regras de firewall restritivas; (2) <b>WAF</b> na frente do portal, bloqueando padrões de injeção e XSS; (3) <b>criptografia</b> dos dados em repouso (TDE ou criptografia de colunas sensíveis) e em trânsito (TLS), além de <b>pseudonimização</b> e minimização dos dados coletados; (4) <b>monitoramento contínuo</b> com SIEM e alertas para consultas anômalas; (5) <b>testes de intrusão</b> e varreduras periódicas de vulnerabilidades no ciclo de desenvolvimento (DevSecOps).</p>`,
  dicas: [
    "A FGV corrige por ITENS do espelho: nomeie o conceito ('injeção de SQL', 'ANPD', 'titulares') explicitamente.",
    "Pediu três controles? Entregue três bem explicados (e, se couber, um quarto). Não liste dez sem explicação.",
    "Amarre a LGPD ao caso: dado de saúde é sensível, o que agrava o risco e reforça o dever de comunicar."
  ]
},
{
  id: "d03", t: "redes", banca: "FCC", titulo: "Projeto de rede para o novo anexo da Assembleia",
  formato: "Estudo de caso — Informática/Infraestrutura (modelo AL-PE 2014)", linhas: "20 a 30 linhas",
  enunciado: `O novo anexo da Assembleia terá três ambientes: (1) gabinetes, com 100 estações; (2) plenário e sistema de votação eletrônica, com 40 equipamentos; e (3) rede sem fio para visitantes e imprensa. A Diretoria de TI dispõe do bloco 10.20.0.0/22, switches gerenciáveis de camada 2 nos andares e um switch de camada 3 no núcleo. Exige-se que o tráfego de visitantes não alcance os sistemas internos e que o sistema de votação seja isolado e de alta disponibilidade.
<br><br>Elabore uma solução que:
<ol type="a">
<li>proponha a segmentação lógica da rede, com o plano de endereçamento (sub-redes e máscaras) para cada ambiente;</li>
<li>descreva como será feito o controle de tráfego entre os segmentos e a autenticação na rede sem fio corporativa e de visitantes;</li>
<li>indique medidas para garantir a disponibilidade da rede do sistema de votação.</li>
</ol>`,
  rubrica: [
    { item: "a) Segmentação com VLANs e plano de endereçamento", peso: 35, desc: "Uma VLAN por ambiente (802.1Q); sub-redes coerentes: gabinetes /25 (126 hosts), votação /26 (62 hosts), visitantes /24 ou /23; cálculo correto de hosts.",
      grupos: [["vlan","802.1q"],["/25","255.255.255.128","126"],["/26","255.255.255.192","62"],["/24","/23","255.255.255.0","255.255.254.0"],["sub-rede","subrede","sub rede"]] },
    { item: "b) Controle entre segmentos e autenticação Wi-Fi", peso: 30, desc: "Roteamento inter-VLAN no switch L3 com ACLs ou firewall; visitantes apenas com saída para a internet (isolamento, captive portal, WPA3/WPA2-PSK ou portal); corporativo com WPA2/WPA3-Enterprise, 802.1X e RADIUS integrado ao AD.",
      grupos: [["acl","lista de controle de acesso","firewall"],["802.1x","radius"],["enterprise","wpa2","wpa3"],["captive portal","portal cativo","isolamento","guest","convidado"],["roteamento","camada 3","l3","inter-vlan"]] },
    { item: "c) Alta disponibilidade", peso: 25, desc: "Redundância de enlaces e equipamentos (link aggregation/LACP, switches redundantes), STP/RSTP para evitar loops, protocolo de gateway redundante (VRRP/HSRP), nobreak/energia redundante, QoS, monitoramento (SNMP).",
      grupos: [["redundân","redundant"],["stp","rstp","spanning tree","802.1w"],["vrrp","hsrp","gateway redundante"],["lacp","link aggregation","agregação"],["nobreak","ups","energia"],["snmp","monitoramento","zabbix"]] },
    { item: "Linguagem e coerência", peso: 10, desc: "Organização por quesito, termos técnicos precisos.", grupos: [] }
  ],
  padrao: `<p><b>a)</b> A rede será segmentada em <b>VLANs</b> (IEEE 802.1Q), uma por ambiente, cada qual com sua sub-rede, separando os domínios de broadcast. A partir de 10.20.0.0/22 (1.024 endereços): <b>VLAN 10 — Gabinetes</b>: 10.20.0.0/25 (255.255.255.128; 126 hosts, atende 100 estações com folga); <b>VLAN 20 — Votação/Plenário</b>: 10.20.0.128/26 (255.255.255.192; 62 hosts para 40 equipamentos); <b>VLAN 30 — Visitantes</b>: 10.20.1.0/24 (254 hosts, pois o número de dispositivos móveis é imprevisível); <b>VLAN 99 — Gerência</b> dos equipamentos: 10.20.0.192/27. Sobra 10.20.2.0/23 para expansão.</p>
<p><b>b)</b> O <b>roteamento entre VLANs</b> será feito no switch de camada 3 do núcleo, com <b>ACLs</b> (ou um firewall interno): a VLAN de visitantes terá apenas saída para a internet, com bloqueio para todas as sub-redes internas; a VLAN de votação aceitará somente o tráfego dos servidores do sistema de votação. No Wi-Fi corporativo, usar <b>WPA2/WPA3-Enterprise com 802.1X</b>, autenticando cada usuário em servidor <b>RADIUS</b> integrado ao Active Directory; para visitantes, SSID separado, mapeado na VLAN 30, com <b>portal cativo</b> (cadastro e aceite de termos), isolamento entre clientes e limitação de banda.</p>
<p><b>c)</b> Para a votação: <b>redundância</b> de switches e de enlaces até o núcleo com <b>agregação de links (LACP)</b>; <b>RSTP</b> para evitar loops e convergir rapidamente; gateway redundante com <b>VRRP</b>; alimentação por <b>nobreak</b> e fontes redundantes; <b>QoS</b> priorizando o tráfego da votação; e monitoramento via <b>SNMP</b> (por exemplo, Zabbix) com alertas para falhas.</p>`,
  dicas: [
    "Mostre o cálculo: 2^(32−n) − 2 hosts. Banca de infraestrutura cobra conta certa.",
    "Separar por VLAN sem dizer COMO elas se comunicam (L3 + ACL) é resposta incompleta.",
    "Distinga claramente Wi-Fi corporativo (802.1X/RADIUS) de Wi-Fi de visitantes (isolado)."
  ]
},
{
  id: "d04", t: "engsw", banca: "FGV", titulo: "Modernização do sistema legado de votação eletrônica",
  formato: "Discursiva de conhecimentos específicos (modelo FGV)", linhas: "até 30 linhas",
  enunciado: `O sistema de votação eletrônica da Assembleia, desenvolvido há 15 anos como aplicação monolítica, apresenta falhas frequentes após cada alteração e não possui testes automatizados. A Mesa Diretora decidiu modernizá-lo, sem interromper as sessões em andamento, e exige transparência no acompanhamento do projeto.
<br><br>Considerando essa situação:
<ol type="a">
<li>justifique a adoção de um framework ágil para o projeto, descrevendo como os papéis e eventos do Scrum dariam transparência à Mesa Diretora;</li>
<li>proponha uma estratégia de testes que reduza as falhas após alterações;</li>
<li>descreva uma estratégia arquitetural para migrar o sistema gradualmente, sem interromper o serviço.</li>
</ol>`,
  rubrica: [
    { item: "a) Scrum e transparência", peso: 30, desc: "Entregas incrementais e feedback; Product Owner representando a Mesa e ordenando o Product Backlog; Sprint Review para inspeção do Incremento pelos stakeholders; Sprint Planning com Meta da Sprint; Daily; Retrospectiva; artefatos visíveis.",
      grupos: [["product owner","po"],["product backlog","backlog"],["sprint review","revisão da sprint"],["incremento","incremental"],["scrum master"],["retrospectiva","daily","planning"]] },
    { item: "b) Estratégia de testes", peso: 30, desc: "Testes de unidade, integração e aceitação (pirâmide de testes); testes de regressão automatizados; TDD/BDD; integração contínua executando a suíte a cada commit; cobertura.",
      grupos: [["unidade","unitário","unitario"],["integração"],["regressão"],["tdd","bdd"],["integração contínua","ci","pipeline"],["pirâmide","aceitação","end-to-end","e2e"]] },
    { item: "c) Migração gradual", peso: 30, desc: "Padrão Strangler Fig (estrangulamento): extrair funcionalidades para novos serviços atrás de uma fachada/API Gateway; convivência com o legado; implantação blue/green ou canary; feature toggles; testes de caracterização do legado antes de mexer.",
      grupos: [["strangler","estrangul"],["api gateway","fachada","proxy","roteamento"],["microsserviço","microservice","serviços"],["blue/green","blue-green","canary","canário"],["feature toggle","feature flag"]] },
    { item: "Expressão escrita", peso: 10, desc: "Norma-padrão e clareza.", grupos: [] }
  ],
  padrao: `<p><b>a)</b> O cenário — requisitos que evoluem, alto risco de regressão e necessidade de transparência — favorece um framework ágil, que reduz risco com <b>entregas incrementais</b> e feedback frequente. No Scrum, um <b>Product Owner</b> indicado pela Mesa Diretora ordena o <b>Product Backlog</b> segundo o valor para o processo legislativo. A cada Sprint (por exemplo, duas semanas), a <b>Sprint Planning</b> define a Meta da Sprint; a <b>Daily Scrum</b> permite aos Developers inspecionar o progresso; na <b>Sprint Review</b>, a Mesa e demais partes interessadas inspecionam o <b>Incremento</b> funcionando e adaptam as prioridades; a <b>Retrospectiva</b> melhora o processo. O <b>Scrum Master</b> remove impedimentos. A transparência vem de artefatos visíveis (backlogs, Definição de Pronto) e de inspeções frequentes.</p>
<p><b>b)</b> Antes de alterar o legado, criar <b>testes de caracterização</b> que registrem o comportamento atual. Em seguida, adotar a <b>pirâmide de testes</b>: muitos testes de <b>unidade</b> (rápidos, com TDD no código novo), testes de <b>integração</b> entre módulos e banco, e poucos testes de <b>aceitação/end-to-end</b> dos fluxos críticos (abrir votação, votar, apurar), escritos em BDD com a área de negócio. Toda a suíte roda como <b>testes de regressão</b> em um pipeline de <b>integração contínua</b> a cada commit, bloqueando a entrega se algum teste falhar.</p>
<p><b>c)</b> Aplicar o padrão <b>Strangler Fig</b>: posicionar uma <b>fachada/API Gateway</b> à frente do monólito e extrair funcionalidades, uma a uma, para novos <b>serviços</b>, roteando gradualmente as chamadas para a nova implementação enquanto o legado atende ao restante. Cada extração é publicada com <b>blue/green</b> ou <b>canary</b> e <b>feature toggles</b>, o que permite reverter rapidamente, sempre fora dos horários de sessão, até que o monólito seja totalmente substituído.</p>`,
  dicas: [
    "Use o vocabulário do Guia do Scrum 2020 (Developers, Meta da Sprint, Definição de Pronto).",
    "Testes de regressão automatizados + CI são o núcleo da resposta ao quesito b.",
    "'Migrar sem parar o serviço' é a deixa para Strangler Fig + implantação gradual."
  ]
},
{
  id: "d05", t: "so", banca: "FCC", titulo: "Plano de backup e continuidade do datacenter",
  formato: "Estudo de caso — Informática/Infraestrutura (modelo AL-PE 2014)", linhas: "20 a 30 linhas",
  enunciado: `O datacenter da Assembleia hospeda, em servidores virtualizados com Hyper-V, o sistema de processo legislativo, o banco de dados de normas e o servidor de arquivos dos gabinetes (8 TB). Hoje há apenas um backup completo semanal gravado em um storage na mesma sala dos servidores. A alta administração definiu que o sistema legislativo não pode perder mais de 1 hora de dados e deve voltar a operar em até 4 horas após um desastre.
<br><br>Elabore um texto que:
<ol type="a">
<li>explique os conceitos de RPO e RTO e avalie se a política atual atende às metas definidas;</li>
<li>proponha uma nova política de backup, justificando os tipos de backup, a periodicidade e o local de armazenamento;</li>
<li>indique recursos de infraestrutura que contribuam para a alta disponibilidade, diferenciando-os de backup.</li>
</ol>`,
  rubrica: [
    { item: "a) RPO/RTO e avaliação", peso: 25, desc: "RPO = perda máxima de dados tolerada (1 h); RTO = tempo máximo para restabelecer (4 h); a política semanal permite perder até 7 dias e o storage na mesma sala é ponto único de falha — não atende.",
      grupos: [["rpo","recovery point"],["rto","recovery time"],["não atende","insuficiente","não cumpre","não satisfaz"],["mesma sala","mesmo local","ponto único","desastre"]] },
    { item: "b) Nova política", peso: 40, desc: "Completo semanal + incremental/diferencial diário + backup de log de transações do banco a cada ≤ 1 h; regra 3-2-1 (3 cópias, 2 mídias, 1 fora do site/nuvem); cópia imutável/offline contra ransomware; testes periódicos de restauração; snapshots de VMs.",
      grupos: [["incremental","diferencial"],["log de transações","log de transação","transaction log","hora em hora","a cada hora"],["3-2-1","três cópias","3 cópias"],["fora do site","offsite","off-site","nuvem","outro prédio","site remoto"],["imutáve","offline","air gap","ransomware"],["teste de restauração","testes de restauração","restore","restaurar"]] },
    { item: "c) Alta disponibilidade ≠ backup", peso: 25, desc: "RAID, cluster de failover do Hyper-V, replicação (Hyper-V Replica) para site secundário, fontes e enlaces redundantes; ressalta que RAID/replicação não substituem backup (replicam também exclusões e corrupção).",
      grupos: [["raid"],["cluster","failover"],["replica","replicação"],["redundân"],["não substitui","não é backup","não dispensa"]] },
    { item: "Linguagem e correção", peso: 10, desc: "Terminologia precisa, coesão, norma-padrão.", grupos: [] }
  ],
  padrao: `<p><b>a)</b> <b>RPO</b> (Recovery Point Objective) é a quantidade máxima de dados, medida em tempo, que a organização tolera perder; <b>RTO</b> (Recovery Time Objective) é o tempo máximo para restabelecer o serviço após o incidente. As metas são RPO = 1 h e RTO = 4 h. A política atual <b>não atende</b>: com backup completo semanal, a perda pode chegar a 7 dias; além disso, o storage fica na mesma sala, de modo que incêndio, inundação ou ransomware atingiriam simultaneamente produção e cópias (ponto único de falha), inviabilizando também o RTO.</p>
<p><b>b)</b> Nova política: backup <b>completo semanal</b>; <b>incremental diário</b> (menor janela e espaço; para o servidor de arquivos, de 8 TB, é a opção mais eficiente); e, para o banco do sistema legislativo, <b>backup do log de transações a cada 30–60 minutos</b>, o que atende ao RPO de 1 h. Aplicar a <b>regra 3-2-1</b>: três cópias dos dados, em duas mídias diferentes, sendo uma <b>fora do site</b> (outro prédio ou nuvem), mantendo ao menos uma cópia <b>imutável ou offline</b> contra ransomware. Complementar com snapshots das VMs antes de mudanças e <b>testes periódicos de restauração</b>, cronometrados para validar o RTO de 4 h.</p>
<p><b>c)</b> Alta disponibilidade: <b>RAID</b> nos discos (tolera falha de disco), <b>cluster de failover</b> do Hyper-V (migra as VMs se um host falhar), <b>Hyper-V Replica</b> para um site secundário, fontes, nobreaks e enlaces <b>redundantes</b>. Esses recursos reduzem o tempo de indisponibilidade, mas <b>não substituem o backup</b>: RAID e replicação propagam também exclusões acidentais, corrupção e criptografia por ransomware; só o backup permite voltar a um ponto anterior no tempo.</p>`,
  dicas: [
    "Sempre defina o conceito antes de aplicá-lo (RPO/RTO) e depois confronte com os números do caso.",
    "A frase 'RAID não é backup' costuma estar no espelho; explique o porquê.",
    "Use os dados do enunciado (8 TB, 1 h, 4 h, Hyper-V) na resposta."
  ]
},
{
  id: "d06", t: "arq", banca: "FGV", titulo: "API de dados abertos legislativos",
  formato: "Discursiva de conhecimentos específicos (modelo FGV)", linhas: "até 30 linhas",
  enunciado: `Para cumprir a Lei de Acesso à Informação e ampliar a transparência, a Assembleia vai disponibilizar uma API pública com dados de proposições, votações nominais e presença dos deputados. A API será consumida por jornalistas, pesquisadores e aplicativos da sociedade civil, e haverá também operações restritas, como o cadastro de proposições pelos gabinetes.
<br><br>Considerando essa situação:
<ol type="a">
<li>justifique a escolha do estilo arquitetural REST e exemplifique o desenho de recursos (URIs) e de métodos HTTP para a consulta de votações;</li>
<li>descreva mecanismos para proteger as operações restritas e para evitar o uso abusivo da API pública;</li>
<li>indique práticas para garantir a evolução da API sem quebrar os sistemas que já a consomem e para documentá-la.</li>
</ol>`,
  rubrica: [
    { item: "a) REST e desenho de recursos", peso: 30, desc: "Stateless, cache, interface uniforme, recursos identificados por URI, representações JSON; GET para consulta (seguro e idempotente); exemplos como GET /v1/proposicoes/{id}/votacoes, filtros e paginação por query string.",
      grupos: [["stateless","sem estado"],["cache"],["uri","recurso"],["get"],["json"],["paginação","paginacao","page","limit"]] },
    { item: "b) Segurança e uso abusivo", peso: 30, desc: "Autenticação/autorização com OAuth 2.0/OpenID Connect e tokens (JWT) para operações restritas; perfis/escopos; HTTPS/TLS; limitação de taxa (rate limiting, HTTP 429) e chaves de API; API Gateway; logs.",
      grupos: [["oauth","openid","oidc"],["jwt","token"],["https","tls"],["rate limit","limitação de taxa","limite de requisições","429","throttling"],["api gateway","gateway"],["chave de api","api key"]] },
    { item: "c) Evolução e documentação", peso: 30, desc: "Versionamento (URI /v1 ou cabeçalho), compatibilidade retroativa, depreciação anunciada; documentação OpenAPI/Swagger; contratos; changelog.",
      grupos: [["versionamento","versão","/v1","v2"],["compatibilidade","retrocompat","backward"],["deprecia","descontinua"],["openapi","swagger"]] },
    { item: "Expressão escrita", peso: 10, desc: "Norma-padrão e clareza.", grupos: [] }
  ],
  padrao: `<p><b>a)</b> O REST é adequado por usar HTTP de forma padronizada e ser simples de consumir por clientes heterogêneos. Suas restrições — <b>comunicação sem estado</b> (escalabilidade), suporte a <b>cache</b> (dados de votações encerradas raramente mudam), <b>interface uniforme</b> com <b>recursos identificados por URIs</b> e sistema em camadas — favorecem a transparência em larga escala. Exemplo: <code>GET /v1/votacoes?data_inicio=2026-01-01&amp;pagina=2&amp;limite=50</code> (lista paginada); <code>GET /v1/votacoes/{id}</code> (detalhe); <code>GET /v1/votacoes/{id}/votos</code> (votos nominais); <code>GET /v1/deputados/{cpf}/presencas</code>. O GET é <b>seguro e idempotente</b>; as respostas vêm em <b>JSON</b> (opcionalmente CSV), com <b>paginação</b> e códigos de status adequados (200, 404).</p>
<p><b>b)</b> As operações restritas (por exemplo, <code>POST /v1/proposicoes</code>) exigem autenticação e autorização com <b>OAuth 2.0/OpenID Connect</b>, usando <b>tokens</b> de acesso (JWT) com escopos por perfil de gabinete, sempre sobre <b>HTTPS/TLS</b>. Contra o uso abusivo da API pública: um <b>API Gateway</b> com <b>limitação de taxa</b> (resposta HTTP 429 quando excedida), <b>chaves de API</b> gratuitas para identificar consumidores, cache e CDN para reduzir a carga, além de logs e monitoramento.</p>
<p><b>c)</b> <b>Versionamento</b> explícito (na URI, como /v1, ou em cabeçalho), garantindo <b>compatibilidade retroativa</b> dentro da mesma versão (apenas acréscimos de campos) e política de <b>depreciação</b> com prazo anunciado antes de desligar versões antigas. A documentação deve seguir a especificação <b>OpenAPI (Swagger)</b>, com exemplos, dicionário de dados, changelog e ambiente de testes (sandbox).</p>`,
  dicas: [
    "Exemplo concreto de URI vale ponto: mostre que você sabe desenhar o recurso.",
    "Diferencie autenticação (quem é) de autorização (o que pode).",
    "Rate limiting + 429 é o termo-chave para 'uso abusivo'."
  ]
},
{
  id: "d07", t: "gov", banca: "FCC", titulo: "Gestão de serviços e contratação de solução de TIC",
  formato: "Estudo de caso — Informática (modelo AL-PE 2014)", linhas: "20 a 30 linhas",
  enunciado: `A Central de Serviços de TI da Assembleia recebe, sem distinção, pedidos de instalação de software, quedas do sistema de protocolo e solicitações de novas funcionalidades. Não há prazos acordados com as áreas, e a mesma falha no sistema de protocolo se repete semanalmente. A Diretoria decidiu, ainda, contratar uma empresa para sustentação de sistemas.
<br><br>Elabore um texto que:
<ol type="a">
<li>com base no ITIL 4, classifique os tipos de demandas descritos e indique as práticas adequadas para tratá-los;</li>
<li>explique como acordos de nível de serviço e indicadores melhorariam a gestão da Central;</li>
<li>descreva as etapas iniciais da contratação da empresa de sustentação, segundo a Lei 14.133/2021, e como a execução do contrato deve ser acompanhada.</li>
</ol>`,
  rubrica: [
    { item: "a) Classificação ITIL 4", peso: 35, desc: "Instalação de software = requisição de serviço (gerenciamento de requisição de serviço); queda = incidente (gerenciamento de incidente); falha recorrente = problema (gerenciamento de problema, causa raiz, erro conhecido); nova funcionalidade = mudança/demanda (habilitação de mudança, gerenciamento de portfólio).",
      grupos: [["requisição de serviço","requisição"],["incidente"],["problema","causa raiz"],["mudança","habilitação de mudança"],["central de serviço","service desk"]] },
    { item: "b) SLA e indicadores", peso: 25, desc: "Gerenciamento de nível de serviço; SLA com as áreas, OLA interno e contratos de apoio; métricas: tempo de atendimento/solução, disponibilidade, % no prazo, reabertura, satisfação; melhoria contínua.",
      grupos: [["sla","acordo de nível de serviço","nível de serviço"],["ola"],["indicador","métrica","kpi"],["disponibilidade","tempo de resposta","tempo de solução","prazo"],["melhoria contínua"]] },
    { item: "c) Contratação e fiscalização", peso: 30, desc: "Fase preparatória: documento de formalização da demanda, estudo técnico preliminar (ETP), análise de riscos, termo de referência, estimativa de preço; modalidade (pregão para serviço comum); pagamento por resultados/níveis de serviço (IMR); gestor e fiscais (técnico, administrativo, requisitante) acompanham a execução.",
      grupos: [["estudo técnico preliminar","etp"],["termo de referência"],["risco"],["pregão"],["fiscal","fiscalização","gestor do contrato"],["nível mínimo de serviço","imr","instrumento de medição","resultado"]] },
    { item: "Linguagem e correção", peso: 10, desc: "Terminologia precisa, coesão, norma-padrão.", grupos: [] }
  ],
  padrao: `<p><b>a)</b> Pelo ITIL 4, as demandas devem ser separadas na <b>central de serviço</b> (ponto único de contato): a instalação de software é <b>requisição de serviço</b>, pedido pré-definido e de baixo risco, tratado pela prática de gerenciamento de requisição de serviço, com fluxos padronizados e, se possível, automatizados; a queda do sistema de protocolo é <b>incidente</b> — interrupção não planejada —, tratado pelo gerenciamento de incidente, cujo objetivo é restaurar o serviço o mais rápido possível; a falha que se repete semanalmente caracteriza um <b>problema</b>, a ser tratado pelo gerenciamento de problema, que investiga a <b>causa raiz</b>, registra o erro conhecido e a solução de contorno e propõe a correção definitiva; as novas funcionalidades são demandas de <b>mudança</b>, avaliadas e autorizadas pela prática de habilitação de mudança e priorizadas no portfólio.</p>
<p><b>b)</b> O gerenciamento de nível de serviço estabeleceria <b>SLAs</b> com as áreas usuárias (por exemplo, incidente crítico atendido em 30 minutos e resolvido em 4 horas), apoiados por <b>OLAs</b> internos e pelos contratos com fornecedores. <b>Indicadores</b> — tempo médio de atendimento e de solução, percentual de chamados resolvidos no prazo, disponibilidade dos sistemas, taxa de reabertura e satisfação do usuário — dariam visibilidade ao desempenho e subsidiariam a <b>melhoria contínua</b>.</p>
<p><b>c)</b> Na fase preparatória da Lei 14.133/2021: formalização da demanda; <b>estudo técnico preliminar</b> (necessidade, alternativas de solução, estimativa de quantidades e valores, viabilidade); <b>mapa de riscos</b>; <b>termo de referência</b> com níveis mínimos de serviço; e pesquisa de preços. Por se tratar de serviço comum, a modalidade é o <b>pregão</b>. O pagamento deve vincular-se a <b>resultados</b>, com <b>instrumento de medição de resultado (IMR)</b> e glosas por descumprimento dos níveis de serviço. A execução é acompanhada pelo <b>gestor do contrato</b> e pelos <b>fiscais</b> (técnico, administrativo e requisitante), que registram ocorrências e atestam as entregas.</p>`,
  dicas: [
    "Classifique CADA demanda do enunciado; o espelho costuma pontuar uma a uma.",
    "Não confunda incidente (restaurar rápido) com problema (causa raiz).",
    "ETP e termo de referência são as palavras-chave da fase preparatória."
  ]
}
];
