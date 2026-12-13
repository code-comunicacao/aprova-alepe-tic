window.QUESTOES = window.QUESTOES || [];
window.QUESTOES.push(
// ======================= SO / INFRA =======================
{
  id: "so01", t: "so", assunto: "RAID", banca: "FCC", tipo: "me", dif: 2,
  base: "AL-PE 2014 (Infraestrutura) — Gerenciamento de discos; RAID 0, 1, 5",
  enunciado: "Um servidor de arquivos da Assembleia possui 4 discos de 2 TB em RAID 5. A capacidade útil e a tolerância a falhas desse arranjo são, respectivamente,",
  alts: [
    "8 TB e nenhuma falha.",
    "6 TB e falha de 1 disco.",
    "4 TB e falha de 2 discos quaisquer.",
    "6 TB e falha de 2 discos.",
    "4 TB e falha de 1 disco."
  ],
  correta: 1,
  exp: [
    "8 TB sem tolerância seria RAID 0.",
    "Correta. No RAID 5, a paridade distribuída consome o equivalente a 1 disco: (n − 1) × 2 TB = 6 TB. Tolera a falha de 1 disco.",
    "4 TB com 2 falhas seria RAID 6 com 4 discos (n − 2), não RAID 5.",
    "RAID 5 não tolera duas falhas simultâneas.",
    "4 TB seria a capacidade de um RAID 10 (ou RAID 6) com 4 discos; o RAID 5 entrega 6 TB."
  ]
},
{
  id: "so02", t: "so", assunto: "Backup incremental × diferencial", banca: "Cebraspe", tipo: "ce", dif: 2,
  base: "AL-PE 2014 — Operações de Backup e Restauração · ALESC 2024 — backup/restore",
  enunciado: "Em uma política com backup completo no domingo e backups diferenciais de segunda a sábado, a restauração dos dados após falha na sexta-feira exige o backup completo de domingo e apenas o diferencial de quinta-feira.",
  alts: ["Certo", "Errado"], correta: 0,
  exp: [
    "Certo. O diferencial copia tudo o que mudou desde o último backup COMPLETO; o de quinta-feira já contém as mudanças de segunda a quinta. (Com incrementais, seriam necessários o completo e todos os incrementais de segunda a quinta.)",
    "O item está correto."
  ]
},
{
  id: "so03", t: "so", assunto: "Deadlock", banca: "FGV", tipo: "me", dif: 2,
  base: "ALEMS 2025 — Impasses (deadlocks) · ALESC 2024 — gestão de processos",
  enunciado: "NÃO é uma das condições necessárias para a ocorrência de deadlock (condições de Coffman):",
  alts: ["exclusão mútua.", "posse e espera.", "não preempção.", "espera circular.", "escalonamento por prioridade."],
  correta: 4,
  exp: [
    "Exclusão mútua é condição necessária: o recurso só pode ser usado por um processo de cada vez.",
    "Posse e espera é condição: o processo retém recursos enquanto espera outros.",
    "Não preempção é condição: recursos não podem ser retirados à força.",
    "Espera circular é condição: há um ciclo de processos, cada um esperando recurso do seguinte.",
    "Correta. Escalonamento por prioridade pode causar starvation (inanição), mas não é condição de deadlock."
  ]
},
{
  id: "so04", t: "so", assunto: "Permissões Linux", banca: "FCC", tipo: "me", dif: 1,
  base: "ALEMS 2025 — Ambiente Linux · ALESC 2024 — Linux Enterprise",
  enunciado: "Após o comando <code>chmod 750 relatorio.sh</code>, as permissões do arquivo serão:",
  alts: ["rwxr-x---", "rwxrwx---", "rw-r-x---", "rwxr-xr-x", "r-xrwx---"],
  correta: 0,
  exp: [
    "Correta. 7 = 4+2+1 (rwx) para o dono; 5 = 4+1 (r-x) para o grupo; 0 (---) para os outros.",
    "Isso seria 770.",
    "Isso seria 650.",
    "Isso seria 755.",
    "Isso seria 570."
  ]
},
{
  id: "so05", t: "so", assunto: "Active Directory — GPO", banca: "FCC", tipo: "me", dif: 2,
  base: "AL-PE 2014 — Gerência de Group Policy Object no Active Directory",
  enunciado: "No Active Directory, quando GPOs conflitantes são vinculadas ao site, ao domínio e à Unidade Organizacional do usuário, sem uso de 'Imposto' (Enforced) nem bloqueio de herança, prevalece a configuração da GPO vinculada",
  alts: [
    "ao site, por ser processada primeiro.",
    "ao domínio, por ter maior abrangência.",
    "à Unidade Organizacional, por ser processada por último (ordem LSDOU).",
    "à política local do computador, que sempre prevalece.",
    "à que tiver sido criada mais recentemente."
  ],
  correta: 2,
  exp: [
    "Ser processada primeiro significa justamente ser sobrescrita pelas seguintes.",
    "O domínio é processado antes da UO.",
    "Correta. Ordem de processamento: Local → Site → Domínio → UO (das mais externas para as mais internas). A última aplicada vence em caso de conflito.",
    "A política local é processada primeiro e, portanto, tem a menor precedência.",
    "A data de criação não define a precedência."
  ]
},
{
  id: "so06", t: "so", assunto: "Virtualização — hipervisores", banca: "Cebraspe", tipo: "ce", dif: 1,
  base: "AL-PE 2014 — Ambiente virtualizado em Hyper-V · ALESC 2024 — virtualização",
  enunciado: "Hyper-V, VMware ESXi e KVM são exemplos de hipervisores do tipo 1 (bare metal), que executam diretamente sobre o hardware, enquanto o VirtualBox é exemplo de hipervisor do tipo 2, executado sobre um sistema operacional hospedeiro.",
  alts: ["Certo", "Errado"], correta: 0,
  exp: [
    "Certo. Tipo 1 roda diretamente no hardware (melhor desempenho, uso em datacenters); tipo 2 roda como aplicação sobre um SO hospedeiro.",
    "O item está correto."
  ]
},
{
  id: "so07", t: "so", assunto: "Memória virtual", banca: "FGV", tipo: "me", dif: 3,
  base: "ALEMS 2025 — Gerenciamento de memória: paginação, memória virtual",
  enunciado: "A situação em que o sistema operacional passa mais tempo trocando páginas entre a memória principal e o disco do que executando processos, devido à insuficiência de quadros para os conjuntos de trabalho, é denominada",
  alts: ["fragmentação externa.", "thrashing.", "anomalia de Belady.", "starvation.", "swapping preventivo."],
  correta: 1,
  exp: [
    "Fragmentação externa é a sobra de espaços livres não contíguos (típica da segmentação).",
    "Correta. Thrashing: taxa de faltas de página altíssima e queda drástica do uso útil da CPU.",
    "A anomalia de Belady é o fato de o FIFO poder gerar MAIS faltas de página com MAIS quadros.",
    "Starvation é a postergação indefinida de um processo.",
    "Não é termo técnico usual para esse fenômeno."
  ]
},

// ======================= DEVOPS / NUVEM =======================
{
  id: "do01", t: "devops", assunto: "Git — fetch × pull × revert", banca: "FGV", tipo: "me", dif: 2,
  base: "ALESC 2024 — Git e Github · ALEMS 2025 — Git, GitFlow",
  enunciado: "Um commit com defeito já foi enviado ao branch principal compartilhado. Para desfazer seus efeitos SEM reescrever o histórico público, o comando adequado é",
  alts: ["git reset --hard HEAD~1 seguido de git push --force", "git revert &lt;hash-do-commit&gt;", "git stash", "git fetch", "git checkout -- ."],
  correta: 1,
  exp: [
    "reset + push --force reescreve o histórico remoto e prejudica quem já baixou o commit.",
    "Correta. git revert cria um NOVO commit que aplica o inverso das alterações, preservando o histórico.",
    "stash guarda alterações locais não commitadas.",
    "fetch apenas baixa as referências remotas, sem integrar.",
    "checkout -- . descarta alterações locais não commitadas no diretório de trabalho."
  ]
},
{
  id: "do02", t: "devops", assunto: "Entrega × implantação contínua", banca: "Cebraspe", tipo: "ce", dif: 2,
  base: "ALEMS 2025 — Integração contínua (CI) e entrega contínua (CD)",
  enunciado: "Na entrega contínua (continuous delivery), toda alteração aprovada no pipeline é implantada automaticamente em produção, sem qualquer intervenção humana.",
  alts: ["Certo", "Errado"], correta: 1,
  exp: [
    "O item descreve a implantação contínua.",
    "Errado. Na entrega contínua, o software fica sempre PRONTO para produção, mas a implantação depende de decisão ou aprovação (geralmente manual). Implantação automática em produção é a implantação contínua (continuous deployment)."
  ]
},
{
  id: "do03", t: "devops", assunto: "Docker — imagem × contêiner", banca: "FGV", tipo: "me", dif: 1,
  base: "ALESC 2024 · ALEAM 2025 · ALEMS 2025 — Docker e Kubernetes",
  enunciado: "Sobre contêineres Docker, assinale a afirmativa correta.",
  alts: [
    "Cada contêiner executa seu próprio kernel completo, como uma máquina virtual.",
    "Uma imagem é um modelo somente leitura, composto por camadas, a partir do qual são criados contêineres.",
    "Dados gravados no sistema de arquivos do contêiner persistem após sua remoção, sem uso de volumes.",
    "A instrução FROM do Dockerfile define o comando executado quando o contêiner inicia.",
    "Contêineres não podem expor portas de rede."
  ],
  correta: 1,
  exp: [
    "Contêineres compartilham o kernel do host; isolamento via namespaces e cgroups.",
    "Correta. A imagem é imutável e em camadas; o contêiner é uma instância em execução com uma camada gravável por cima.",
    "A camada gravável é descartada com o contêiner; para persistir, usam-se volumes ou bind mounts.",
    "FROM define a imagem base; o comando de início é definido por CMD/ENTRYPOINT.",
    "Portas são publicadas com EXPOSE e -p/--publish."
  ]
},
{
  id: "do04", t: "devops", assunto: "Kubernetes", banca: "FCC", tipo: "me", dif: 2,
  base: "ALESC 2024 — Kubernetes · ALEAM 2025 — containers",
  enunciado: "No Kubernetes, o objeto que fornece um endereço de rede estável e balanceamento de carga para um conjunto de Pods, cujos IPs mudam a cada recriação, é o",
  alts: ["Deployment.", "Service.", "ConfigMap.", "Namespace.", "kubelet."],
  correta: 1,
  exp: [
    "Deployment gerencia réplicas e atualizações (rolling update) dos Pods.",
    "Correta. O Service seleciona Pods por rótulos (labels) e expõe um IP/DNS estável (ClusterIP, NodePort, LoadBalancer).",
    "ConfigMap guarda configurações não sensíveis.",
    "Namespace isola logicamente os recursos do cluster.",
    "kubelet é o agente que roda em cada nó."
  ]
},
{
  id: "do05", t: "devops", assunto: "Modelos de serviço em nuvem", banca: "Cebraspe", tipo: "ce", dif: 1,
  base: "ALESC 2024 — arquitetura em nuvem (SaaS, IaaS e PaaS)",
  enunciado: "No modelo PaaS, o cliente gerencia as aplicações e os dados, enquanto o provedor gerencia a infraestrutura, o sistema operacional e o ambiente de execução.",
  alts: ["Certo", "Errado"], correta: 0,
  exp: [
    "Certo. No IaaS o cliente gerencia do SO para cima; no PaaS, só a aplicação e os dados; no SaaS, consome o software pronto.",
    "O item está correto."
  ]
},

// ======================= GOVERNANÇA =======================
{
  id: "gv01", t: "gov", assunto: "COBIT 2019 — governança × gestão", banca: "FCC", tipo: "me", dif: 2,
  base: "ALESC 2024 — COBIT (2019) · ALEMS 2025 — COBIT 2019",
  enunciado: "No COBIT 2019, o domínio que reúne os objetivos de GOVERNANÇA, de responsabilidade do órgão de governança (conselho ou alta administração), é",
  alts: ["APO — Alinhar, Planejar e Organizar.", "BAI — Construir, Adquirir e Implementar.", "DSS — Entregar, Servir e Suportar.", "EDM — Avaliar, Dirigir e Monitorar.", "MEA — Monitorar, Avaliar e Analisar."],
  correta: 3,
  exp: [
    "APO é domínio de gestão.",
    "BAI é domínio de gestão.",
    "DSS é domínio de gestão.",
    "Correta. EDM (Evaluate, Direct and Monitor) é o único domínio de governança; os outros quatro (APO, BAI, DSS, MEA) são de gestão.",
    "MEA é domínio de gestão, apesar de também ter 'monitorar' no nome."
  ]
},
{
  id: "gv02", t: "gov", assunto: "ITIL 4 — incidente × problema", banca: "FGV", tipo: "me", dif: 1,
  base: "ALESC 2024 — Fundamentos ITILv4 · ALEMS 2025 — ITIL V4",
  enunciado: "O sistema de votação eletrônica ficou indisponível durante a sessão. A equipe reiniciou o servidor e restabeleceu o serviço em 10 minutos; depois, abriu um registro para investigar a causa raiz das quedas recorrentes. Segundo o ITIL 4, essas atividades correspondem, respectivamente, às práticas de",
  alts: [
    "gerenciamento de problema e gerenciamento de incidente.",
    "gerenciamento de incidente e gerenciamento de problema.",
    "gerenciamento de mudança e gerenciamento de liberação.",
    "central de serviço e gerenciamento de nível de serviço.",
    "gerenciamento de incidente e habilitação de mudança."
  ],
  correta: 1,
  exp: [
    "Ordem invertida.",
    "Correta. Incidente: restaurar o serviço o mais rápido possível (a reinicialização é uma solução de contorno). Problema: identificar e tratar a causa de um ou mais incidentes.",
    "Mudança e liberação tratam de alterações planejadas.",
    "A central de serviço é o ponto de contato; o nível de serviço trata de metas e acordos (SLAs).",
    "A investigação de causa raiz é do gerenciamento de problema."
  ]
},
{
  id: "gv03", t: "gov", assunto: "ITIL 4 — princípios orientadores", banca: "Cebraspe", tipo: "ce", dif: 2,
  base: "ALEMS 2025 — ITIL V4",
  enunciado: "'Começar onde você está', 'progredir iterativamente com feedback' e 'otimizar e automatizar' estão entre os sete princípios orientadores do ITIL 4.",
  alts: ["Certo", "Errado"], correta: 0,
  exp: [
    "Certo. Os sete princípios são: foco no valor; começar onde você está; progredir iterativamente com feedback; colaborar e promover visibilidade; pensar e trabalhar holisticamente; manter simples e prático; otimizar e automatizar.",
    "O item está correto."
  ]
},
{
  id: "gv04", t: "gov", assunto: "PMBOK — gerenciamento do valor agregado", banca: "FCC", tipo: "me", dif: 3,
  base: "ALESC 2024 — Noções do PMBOK (6ª edição)",
  enunciado: "No projeto de modernização do portal da Assembleia, em determinada data: Valor Planejado (VP) = R$ 200 mil, Valor Agregado (VA) = R$ 160 mil e Custo Real (CR) = R$ 180 mil. É correto afirmar que o projeto está",
  alts: [
    "adiantado e abaixo do orçamento.",
    "atrasado e acima do orçamento.",
    "atrasado e abaixo do orçamento.",
    "adiantado e acima do orçamento.",
    "no prazo e no orçamento."
  ],
  correta: 1,
  exp: [
    "IDP e IDC são ambos menores que 1, indicando atraso e estouro de custo.",
    "Correta. IDP = VA/VP = 160/200 = 0,8 (< 1: atrasado); IDC = VA/CR = 160/180 ≈ 0,89 (< 1: gastou mais do que o trabalho realizado vale, ou seja, acima do orçamento). VPR = VA − VP = −40 mil; VC = VA − CR = −20 mil.",
    "IDC < 1 indica custo acima do previsto.",
    "IDP < 1 indica atraso.",
    "Os índices diferem de 1."
  ]
},
{
  id: "gv05", t: "gov", assunto: "PMBOK 7 — domínios de desempenho", banca: "FGV", tipo: "me", dif: 2,
  base: "ALEMS 2025 — PMBOK 7ª Edição",
  enunciado: "A 7ª edição do Guia PMBOK substituiu a estrutura de grupos de processos e áreas de conhecimento por",
  alts: [
    "cinco fases de ciclo de vida e 49 processos.",
    "12 princípios de gerenciamento de projetos e 8 domínios de desempenho.",
    "34 práticas de gerenciamento e uma cadeia de valor.",
    "40 objetivos de governança e gestão.",
    "sete princípios orientadores e quatro dimensões."
  ],
  correta: 1,
  exp: [
    "Grupos de processos e 49 processos caracterizam a 6ª edição.",
    "Correta. A 7ª edição é baseada em princípios (12) e domínios de desempenho (8: partes interessadas, equipe, abordagem de desenvolvimento e ciclo de vida, planejamento, trabalho do projeto, entrega, medição, incerteza).",
    "34 práticas e cadeia de valor são do ITIL 4.",
    "40 objetivos são do COBIT 2019.",
    "Sete princípios orientadores e quatro dimensões são do ITIL 4."
  ]
},

// ======================= LGPD / LAI / CONTRATAÇÕES =======================
{
  id: "lg01", t: "lgpd", assunto: "LGPD — dados sensíveis", banca: "FGV", tipo: "me", dif: 1,
  base: "ALESC 2024 — Noções de LGPD · ALEMS 2025 — LGPD",
  enunciado: "De acordo com a LGPD, é considerado dado pessoal SENSÍVEL:",
  alts: ["o endereço residencial do servidor.", "o número do CPF.", "a filiação a sindicato.", "o salário do cargo efetivo.", "o e-mail funcional."],
  correta: 2,
  exp: [
    "Endereço é dado pessoal, mas não sensível.",
    "CPF é dado pessoal identificador, não sensível.",
    "Correta. O art. 5º, II, lista como sensíveis: origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou a organização de caráter religioso, filosófico ou político, dados de saúde ou vida sexual, genéticos ou biométricos.",
    "Remuneração de servidor é, inclusive, objeto de transparência ativa pela LAI.",
    "E-mail funcional é dado pessoal comum."
  ]
},
{
  id: "lg02", t: "lgpd", assunto: "LGPD — agentes de tratamento", banca: "Cebraspe", tipo: "ce", dif: 1,
  base: "ALEMS 2025 — Agentes de tratamento e papel da ANPD",
  enunciado: "Na LGPD, o operador é a pessoa a quem competem as decisões referentes ao tratamento de dados pessoais, enquanto o controlador realiza o tratamento em nome do operador.",
  alts: ["Certo", "Errado"], correta: 1,
  exp: [
    "As definições estão invertidas.",
    "Errado. CONTROLADOR é quem toma as decisões sobre o tratamento; OPERADOR realiza o tratamento em nome do controlador. Ex.: a Assembleia (controladora) contrata uma empresa de nuvem (operadora)."
  ]
},
{
  id: "lg03", t: "lgpd", assunto: "LGPD — Poder Público", banca: "FCC", tipo: "me", dif: 2,
  base: "ALEMS 2025 — Hipóteses de tratamento pelo Poder Público",
  enunciado: "A Assembleia Legislativa trata dados pessoais de servidores para processar a folha de pagamento e cumprir obrigações previdenciárias. Segundo a LGPD, esse tratamento",
  alts: [
    "depende de consentimento específico e destacado de cada servidor.",
    "pode ser realizado sem consentimento, com base no cumprimento de obrigação legal ou regulatória e na execução de políticas públicas.",
    "é proibido, pois o Poder Público não pode tratar dados pessoais.",
    "só pode ocorrer com autorização prévia da ANPD.",
    "exige a anonimização prévia de todos os dados."
  ],
  correta: 1,
  exp: [
    "O consentimento é apenas uma das bases legais; quando há obrigação legal, ele é dispensado.",
    "Correta. O art. 7º, II (obrigação legal) e o art. 23 (tratamento pelo Poder Público para finalidade pública) amparam o tratamento, sem consentimento, observados os princípios e a transparência.",
    "O Poder Público pode tratar dados pessoais, observadas as regras dos arts. 23 a 32.",
    "Não há exigência de autorização prévia da ANPD.",
    "A folha precisa identificar os servidores; anonimizar inviabilizaria a finalidade."
  ]
},
{
  id: "lg04", t: "lgpd", assunto: "LAI — prazos", banca: "FGV", tipo: "me", dif: 1,
  base: "AL-PE 2014 — Lei 15.224/2013 (acesso a informações na ALEPE) · LAI 12.527/2011",
  enunciado: "Pela Lei de Acesso à Informação (Lei 12.527/2011), não sendo possível o acesso imediato, o órgão deve responder ao pedido em prazo não superior a",
  alts: ["10 dias, prorrogáveis por mais 5.", "20 dias, prorrogáveis por mais 10, mediante justificativa.", "30 dias, improrrogáveis.", "15 dias úteis, prorrogáveis por mais 15.", "60 dias."],
  correta: 1,
  exp: [
    "Prazo incorreto.",
    "Correta. Art. 11, §§ 1º e 2º: até 20 dias, prorrogáveis por mais 10, com justificativa expressa e ciência do requerente.",
    "Prazo incorreto.",
    "Prazo incorreto.",
    "Prazo incorreto."
  ]
},
{
  id: "lg05", t: "lgpd", assunto: "Lei 14.133/2021 — contratações de TIC", banca: "FCC", tipo: "me", dif: 2,
  base: "ALEMS 2025 — Gestão de contratos de TI (Lei nº 14.133/2021)",
  enunciado: "A Assembleia pretende contratar solução inovadora de inteligência artificial para triagem de proposições, ainda sem solução de mercado definida, e precisa dialogar com licitantes previamente selecionados para desenvolver alternativas. A modalidade prevista na Lei 14.133/2021 para esse cenário é",
  alts: ["pregão.", "concorrência pelo menor preço.", "diálogo competitivo.", "leilão.", "tomada de preços."],
  correta: 2,
  exp: [
    "Pregão destina-se a bens e serviços comuns, com padrões de desempenho definidos objetivamente.",
    "Concorrência é usada para bens e serviços especiais e obras, mas não prevê diálogos para construir a solução.",
    "Correta. O diálogo competitivo (art. 32) é voltado a inovação tecnológica ou técnica, quando a Administração não consegue definir a solução sem diálogo com os licitantes.",
    "Leilão serve à alienação de bens.",
    "Tomada de preços existia na Lei 8.666/93 e foi extinta pela 14.133."
  ]
},

// ======================= BI / DADOS ANALÍTICOS =======================
{
  id: "bi01", t: "bi", assunto: "Operações OLAP", banca: "FGV", tipo: "me", dif: 1,
  base: "ALEP-PR 2024 — Data warehousing e sistemas OLAP",
  enunciado: "Um analista visualiza o total de proposições por ANO e, em seguida, detalha para o nível de MÊS. Essa operação OLAP é o",
  alts: ["roll-up.", "drill-down.", "slice.", "pivot.", "dice."],
  correta: 1,
  exp: [
    "Roll-up é o inverso: agrega para um nível menos detalhado (mês → ano).",
    "Correta. Drill-down desce na hierarquia da dimensão, aumentando o nível de detalhe.",
    "Slice fixa um valor em uma dimensão (ex.: só 2025), gerando um 'fatia' do cubo.",
    "Pivot rotaciona os eixos de visualização.",
    "Dice seleciona um subcubo filtrando várias dimensões."
  ]
},
{
  id: "bi02", t: "bi", assunto: "Modelagem dimensional", banca: "Cebraspe", tipo: "ce", dif: 2,
  base: "ALEMS 2025 — Modelagem dimensional (data warehouse, data mart, OLAP)",
  enunciado: "No esquema estrela, a tabela fato armazena as métricas do negócio e as chaves estrangeiras para as dimensões, que são tipicamente desnormalizadas; no esquema floco de neve, as dimensões são normalizadas em várias tabelas.",
  alts: ["Certo", "Errado"], correta: 0,
  exp: [
    "Certo. A estrela privilegia a simplicidade e o desempenho das consultas; o floco de neve reduz a redundância nas dimensões ao custo de mais junções.",
    "O item está correto."
  ]
},
{
  id: "bi03", t: "bi", assunto: "Características do DW (Inmon)", banca: "FCC", tipo: "me", dif: 1,
  base: "ALESP 2022 · ALEP-PR 2024 — Data warehouse",
  enunciado: "Segundo Inmon, um Data Warehouse é uma coleção de dados orientada a assunto, integrada, variante no tempo e",
  alts: ["volátil.", "não volátil.", "normalizada na 5FN.", "transacional.", "descentralizada."],
  correta: 1,
  exp: [
    "Dados do DW não são alterados por operações transacionais do dia a dia.",
    "Correta. Não volátil: os dados são carregados e consultados, mas não atualizados nem excluídos como em sistemas OLTP.",
    "Não é parte da definição.",
    "DW é analítico (OLAP), não transacional (OLTP).",
    "A definição clássica fala em dados integrados, não descentralizados."
  ]
},
{
  id: "bi04", t: "bi", assunto: "Aprendizado de máquina", banca: "FGV", tipo: "me", dif: 2,
  base: "ALEMS 2025 — Ciência de dados e inteligência artificial",
  enunciado: "A Assembleia deseja agrupar automaticamente milhares de manifestações da Ouvidoria por similaridade de conteúdo, sem dispor de rótulos prévios. A técnica adequada é",
  alts: ["regressão linear.", "classificação com árvore de decisão.", "agrupamento (clustering), como o k-means.", "regressão logística.", "aprendizado por reforço."],
  correta: 2,
  exp: [
    "Regressão é supervisionada e prevê valores numéricos.",
    "Classificação exige exemplos rotulados (supervisionada).",
    "Correta. Sem rótulos, trata-se de aprendizado não supervisionado; o clustering forma grupos por similaridade.",
    "Regressão logística é técnica supervisionada de classificação.",
    "Reforço aprende por recompensas na interação com um ambiente."
  ]
},

// ======================= BPM =======================
{
  id: "bp01", t: "bpm", assunto: "BPMN — gateways", banca: "FCC", tipo: "me", dif: 1,
  base: "AL-PE 2014 — BPMN e BPMS · ALEAM 2025 — Modelagem de processos BPMN",
  enunciado: "No processo de tramitação, após o protocolo a proposição é enviada SIMULTANEAMENTE à Comissão de Justiça e à Comissão de Finanças, e só segue para o Plenário quando ambas emitirem parecer. Em BPMN, a divisão e a junção desse fluxo devem usar o gateway",
  alts: ["exclusivo (XOR).", "paralelo (AND).", "inclusivo (OR).", "baseado em eventos.", "complexo, obrigatoriamente."],
  correta: 1,
  exp: [
    "O exclusivo escolhe exatamente um caminho.",
    "Correta. O paralelo (+) dispara todos os caminhos na divisão e, na junção, aguarda a chegada de todos (sincronização).",
    "O inclusivo é para um ou mais caminhos conforme condições; aqui os dois sempre ocorrem.",
    "O baseado em eventos escolhe o caminho conforme o primeiro evento que ocorrer.",
    "O gateway complexo serve a regras de sincronização não padronizadas; desnecessário aqui."
  ]
},
{
  id: "bp02", t: "bpm", assunto: "BPMN — fluxos", banca: "Cebraspe", tipo: "ce", dif: 2,
  base: "ALEAM 2025 — BPMN: notação, artefatos e atividades",
  enunciado: "Em BPMN, a comunicação entre dois pools distintos — por exemplo, a Assembleia e o Tribunal de Contas — deve ser representada por fluxo de mensagem, e não por fluxo de sequência.",
  alts: ["Certo", "Errado"], correta: 0,
  exp: [
    "Certo. O fluxo de sequência (linha cheia) ordena atividades dentro de um mesmo pool; o fluxo de mensagem (linha tracejada) representa a troca de mensagens entre participantes (pools).",
    "O item está correto."
  ]
},
{
  id: "bp03", t: "bpm", assunto: "Ciclo BPM", banca: "FGV", tipo: "me", dif: 1,
  base: "ALEAM 2025 — Mapeamento AS-IS, modelagem TO-BE",
  enunciado: "No ciclo de gerenciamento de processos de negócio, o modelo que representa o processo como ele é executado atualmente, base para identificar gargalos e retrabalho, é o modelo",
  alts: ["TO-BE.", "AS-IS.", "de referência setorial.", "de maturidade.", "de capacidade."],
  correta: 1,
  exp: [
    "TO-BE representa o processo futuro, redesenhado.",
    "Correta. AS-IS ('como é') documenta o estado atual; após a análise, desenha-se o TO-BE ('como será').",
    "Modelo de referência é um padrão de mercado, não o retrato do processo atual.",
    "Modelo de maturidade avalia o grau de evolução da organização.",
    "Não se aplica."
  ]
},

// ======================= ALGORITMOS =======================
{
  id: "al01", t: "alg", assunto: "Complexidade de ordenação", banca: "FCC", tipo: "me", dif: 2,
  base: "AL-PE 2014 — Algoritmos e estruturas de dados · ALESC 2024 — algoritmos",
  enunciado: "Sobre algoritmos de ordenação, assinale a afirmativa correta.",
  alts: [
    "O quicksort tem complexidade O(n log n) no pior caso.",
    "O merge sort tem complexidade O(n log n) em todos os casos e é estável.",
    "O bubble sort é O(n log n) no caso médio.",
    "A busca binária pode ser aplicada a vetores não ordenados.",
    "O insertion sort é O(n²) mesmo quando o vetor já está ordenado."
  ],
  correta: 1,
  exp: [
    "O pior caso do quicksort é O(n²), por exemplo com pivô sempre extremo.",
    "Correta. O merge sort divide e intercala, sempre O(n log n), é estável, mas usa memória auxiliar O(n).",
    "Bubble sort é O(n²) no caso médio.",
    "A busca binária exige vetor ordenado.",
    "Com vetor já ordenado, o insertion sort é O(n) (melhor caso)."
  ]
},
{
  id: "al02", t: "alg", assunto: "Pilha e fila", banca: "Cebraspe", tipo: "ce", dif: 1,
  base: "AL-PE 2014 — Algoritmos e estruturas de dados",
  enunciado: "Inserindo-se, em uma pilha inicialmente vazia, os elementos A, B, C, nessa ordem, e removendo-se dois elementos, o elemento restante na pilha será A.",
  alts: ["Certo", "Errado"], correta: 0,
  exp: [
    "Certo. Pilha é LIFO: saem C e depois B; resta A. (Em uma fila, FIFO, sairiam A e B e restaria C.)",
    "O item está correto."
  ]
},
{
  id: "al03", t: "alg", assunto: "Árvore binária de busca", banca: "FGV", tipo: "me", dif: 2,
  base: "AL-PE 2014 — estruturas de dados",
  enunciado: "Inserindo-se, em uma árvore binária de busca inicialmente vazia, as chaves 50, 30, 70, 20, 40, 60 e 80, nessa ordem, o percurso em ordem (in-order) produz:",
  alts: [
    "50 30 20 40 70 60 80",
    "20 30 40 50 60 70 80",
    "20 40 30 60 80 70 50",
    "50 30 70 20 40 60 80",
    "80 70 60 50 40 30 20"
  ],
  correta: 1,
  exp: [
    "Esse é o percurso em pré-ordem (raiz, esquerda, direita).",
    "Correta. Em ordem (esquerda, raiz, direita) em uma BST sempre produz as chaves em ordem crescente.",
    "Esse é o percurso em pós-ordem (esquerda, direita, raiz).",
    "Essa é a ordem de inserção, que coincide com o percurso em nível (BFS) nesta árvore.",
    "Ordem decrescente seria um percurso direita–raiz–esquerda."
  ]
},

// ======================= ACESSIBILIDADE =======================
{
  id: "ac01", t: "aces", assunto: "WCAG — princípios", banca: "FGV", tipo: "me", dif: 1,
  base: "ALEMS 2025 — Acessibilidade digital conforme WCAG · ALEP-PR 2024 — eMAG",
  enunciado: "Os quatro princípios das Diretrizes de Acessibilidade para Conteúdo Web (WCAG) são:",
  alts: [
    "perceptível, operável, compreensível e robusto.",
    "visível, audível, navegável e legível.",
    "seguro, disponível, íntegro e confidencial.",
    "responsivo, leve, semântico e validado.",
    "eficaz, eficiente, satisfatório e seguro."
  ],
  correta: 0,
  exp: [
    "Correta. POUR: Perceptível, Operável, Compreensível e Robusto.",
    "Não são os princípios da WCAG.",
    "Isso lembra os princípios de segurança da informação.",
    "São boas práticas de desenvolvimento, não os princípios da WCAG.",
    "Eficácia, eficiência e satisfação definem usabilidade (ISO 9241-11)."
  ]
},
{
  id: "ac02", t: "aces", assunto: "Acessibilidade — texto alternativo", banca: "Cebraspe", tipo: "ce", dif: 1,
  base: "ALEP-PR 2024 — Modelo de Acessibilidade do Governo Eletrônico",
  enunciado: "Fornecer texto alternativo (atributo alt) para imagens informativas e garantir que todas as funcionalidades possam ser acessadas pelo teclado são recomendações de acessibilidade previstas na WCAG e no eMAG.",
  alts: ["Certo", "Errado"], correta: 0,
  exp: [
    "Certo. O texto alternativo atende ao princípio 'perceptível'; o acesso por teclado atende ao 'operável'.",
    "O item está correto."
  ]
},
{
  id: "ac03", t: "aces", assunto: "Heurísticas de Nielsen", banca: "FCC", tipo: "me", dif: 2,
  base: "ALESC 2024 — Ergonomia e Usabilidade",
  enunciado: "O sistema de protocolo exibe uma barra de progresso e a mensagem 'Enviando documento (3 de 5)...' durante o upload. Essa decisão de projeto atende principalmente à heurística de Nielsen de",
  alts: [
    "prevenção de erros.",
    "visibilidade do status do sistema.",
    "estética e design minimalista.",
    "flexibilidade e eficiência de uso.",
    "ajuda e documentação."
  ],
  correta: 1,
  exp: [
    "Prevenção de erros é evitar que o problema ocorra (confirmações, restrições).",
    "Correta. O sistema deve manter o usuário informado sobre o que está acontecendo, com feedback adequado e em tempo razoável.",
    "Minimalismo é sobre não exibir informação irrelevante.",
    "Flexibilidade trata de atalhos para usuários experientes.",
    "Ajuda e documentação tratam de suporte ao usuário."
  ]
}
);
