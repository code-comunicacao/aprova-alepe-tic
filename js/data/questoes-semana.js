// Questões INÉDITAS semanais — atualidades de TIC cobráveis em concursos de Assembleia Legislativa.
// Cada lote cita as notícias de origem (campo fonte). Para acrescentar uma semana, inclua um objeto em SEMANAS e as questões com semana: "<id>".
window.SEMANAS = (window.SEMANAS || []).concat([
  {
    id: "2026-12-13",
    periodo: "07 a 13 de dezembro de 2026",
    titulo: "Governança de dados federal, ataques a órgãos públicos, mercados digitais, IA e ECA Digital",
    fontes: [
      { titulo: "MGI — Governo estabelece Política de Governança de Dados na administração pública federal (Decreto 13.201, 10/12/2026)", url: "https://www.gov.br/gestao/pt-br/assuntos/noticias/2026/dezembro/governo-do-brasil-estabelece-politica-de-governanca-de-dados-na-administracao-publica-federal" },
      { titulo: "MGI — “Soberania digital também é soberania do país” (Esther Dweck)", url: "https://www.gov.br/gestao/pt-br/assuntos/noticias/2026/dezembro/soberania-digital-tambem-e-soberania-do-pais-afirma-esther-dweck-ao-apresentar-propostas-governamentais-para-proteger-dados-brasileiros" },
      { titulo: "TV Sim Brasil — Caixa desliga sistemas após ataque hacker atingir mais áreas (10/12/2026)", url: "https://tvsimbrasil.com.br/brasil/tecnologia/noticia/2026/12/10/caixa-desliga-sistemas-ataque-hacker-mais-areas" },
      { titulo: "Agência Brasil — Câmara aprova projeto para regular concorrência em mercados digitais (PL 4.675/2025)", url: "https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/camara-aprova-projeto-para-regular-concorrencia-em-mercados-digitais" },
      { titulo: "Câmara dos Deputados — Comissão debate regulação da inteligência artificial no Brasil (PL 2.338/2023)", url: "https://www.camara.leg.br/noticias/1326530-comissao-debate-regulacao-da-inteligencia-artificial-no-brasil" },
      { titulo: "O Tempo — Governo federal alerta para plataformas “viciantes”; ANPD estabelecerá regras (08/12/2026)", url: "https://otempo.com.br/tecnologia-e-games/2026/12/8/governo-federal-alerta-para-plataformas-viciantes-anpd-estabelecera-regras" },
      { titulo: "ANPD — Mapa de Temas Prioritários 2026-2027", url: "https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-publica-mapa-de-temas-prioritarios-para-o-bienio-2026-2027-e-atualiza-agenda-regulatoria-2025-2026" },
      { titulo: "Minuto da Segurança — Estudo apresentado à ANPD sobre dados de trabalhadores de aplicativos (08/12/2026)", url: "https://minutodaseguranca.blog.br/anpd-dados-trabalhadores-aplicativos-gestao-algoritmica/" }
    ]
  }
]);

window.QUESTOES = window.QUESTOES || [];
window.QUESTOES.push(
{ id: "s261213-01", semana: "2026-12-13", t: "gov", assunto: "Governança de dados — Decreto 13.201/2026 (hospedagem externa)", banca: "FGV", tipo: "me", dif: 3,
  base: "Inédita — atualidades TIC (semana de 07 a 13/12/2026)", fonte: "https://www.gov.br/gestao/pt-br/assuntos/noticias/2026/dezembro/governo-do-brasil-estabelece-politica-de-governanca-de-dados-na-administracao-publica-federal",
  enunciado: "O Decreto nº 13.201, publicado em 10 de dezembro de 2026, instituiu a Política de Governança de Dados da administração pública federal e passou a tratar os dados governamentais como ativos estratégicos e de soberania nacional. Um órgão federal pretende contratar armazenamento em nuvem de um provedor privado com data centers no exterior. Segundo as regras divulgadas, a hospedagem externa só é admitida se, cumulativamente,",
  alts: [
    "os dados forem pessoais sensíveis, houver consentimento dos titulares e o contrato prever cláusula de foro brasileiro.",
    "os dados não tiverem restrição de acesso, houver decisão fundamentada do Comitê de Governança Digital do órgão com análise de riscos que inclua a soberania nacional, e existirem cópias de segurança no território brasileiro.",
    "o provedor possuir certificação ISO/IEC 27001 e a ANPD autorizar previamente a transferência internacional.",
    "o órgão comprovar economia superior a 30% em relação à Nuvem de Governo e publicar o contrato no Portal da Transparência.",
    "os dados forem classificados como reservados pela LAI e criptografados com chave mantida pelo provedor."],
  correta: 1,
  exp: [
    "Ao contrário: dados sensíveis são justamente os que devem ficar na Nuvem de Governo (Serpro e Dataprev). Consentimento e cláusula de foro não são as condições do decreto.",
    "Correta. O decreto exige que os dados sejam de acesso irrestrito, que haja decisão fundamentada do Comitê de Governança Digital com análise de riscos (incluída a soberania) e que existam cópias de segurança no Brasil.",
    "Certificação e autorização da ANPD não são as condições previstas. A ANPD trata da transferência internacional de dados pessoais, não da hospedagem de dados públicos em geral.",
    "Economicidade não é, por si só, condição de exceção, e o percentual citado não existe no decreto.",
    "Dados com restrição de acesso (sigilosos) não podem ir para hospedagem externa, e manter a chave com o provedor contraria a lógica de soberania."] },

{ id: "s261213-02", semana: "2026-12-13", t: "gov", assunto: "Governança de dados — Executivo de Dados e Políticas Internas", banca: "FGV", tipo: "me", dif: 2,
  base: "Inédita — atualidades TIC (semana de 07 a 13/12/2026)", fonte: "https://www.gov.br/gestao/pt-br/assuntos/noticias/2026/dezembro/governo-do-brasil-estabelece-politica-de-governanca-de-dados-na-administracao-publica-federal",
  enunciado: "Sobre a Política de Governança de Dados da administração pública federal (Decreto nº 13.201/2026), analise as afirmativas.\nI. Os órgãos terão 120 dias para elaborar e publicar suas Políticas Internas de Governança de Dados.\nII. Foi criada a figura do Executivo de Dados, que deve atuar em nível estratégico, conectando o uso de dados aos objetivos institucionais, de forma independente da área de TI.\nIII. Por tratar de dados não pessoais, a política afasta a aplicação da LGPD aos compartilhamentos entre órgãos federais.\nEstá correto o que se afirma em",
  alts: ["I, apenas.", "II, apenas.", "I e II, apenas.", "II e III, apenas.", "I, II e III."],
  correta: 2,
  exp: [
    "Incompleta: II também está correta.",
    "Incompleta: I também está correta (prazo de 120 dias).",
    "Correta. O prazo é de 120 dias, e o Executivo de Dados (equivalente ao Chief Data Officer) atua no nível estratégico, separado da TI. III está errada: a política reforça a LGPD.",
    "III está errada: o decreto reforça a LGPD e atualiza as regras de interoperabilidade do Decreto 10.046/2019.",
    "III está errada."] },

{ id: "s261213-03", semana: "2026-12-13", t: "devops", assunto: "Soberania digital e Nuvem de Governo", banca: "FGV", tipo: "me", dif: 2,
  base: "Inédita — atualidades TIC (semana de 07 a 13/12/2026)", fonte: "https://www.gov.br/gestao/pt-br/assuntos/noticias/2026/dezembro/soberania-digital-tambem-e-soberania-do-pais-afirma-esther-dweck-ao-apresentar-propostas-governamentais-para-proteger-dados-brasileiros",
  enunciado: "Ao apresentar as medidas de soberania digital do governo federal em dezembro de 2026, o MGI destacou a migração de órgãos para a Nuvem de Governo, operada pelas estatais Serpro e Dataprev, e a garantia de que o Estado mantenha controle sobre seus sistemas independentemente de legislações estrangeiras. Considerando os modelos de implantação de computação em nuvem do NIST, uma infraestrutura provisionada para uso exclusivo da administração pública e operada por empresas estatais caracteriza, essencialmente, uma nuvem",
  alts: ["pública, pois é mantida com recursos públicos.", "híbrida, pois envolve mais de uma empresa estatal.", "privada (ou comunitária de governo), pois o uso é restrito a uma organização ou a um grupo com interesses comuns.", "de borda (edge), pois os dados ficam em território nacional.", "SaaS, pois os órgãos consomem software pronto."],
  correta: 2,
  exp: [
    "No NIST, “pública” significa aberta ao público em geral, não “financiada com dinheiro público”.",
    "Híbrida é a composição de duas ou mais nuvens distintas (por exemplo, privada + pública), não a participação de duas empresas.",
    "Correta. Nuvem de uso exclusivo de uma organização (privada) ou de um grupo de organizações com interesses comuns (comunitária) é o modelo da nuvem governamental.",
    "Edge computing é processamento próximo à fonte dos dados. Localização geográfica não define o modelo de implantação.",
    "SaaS é um modelo de serviço, não de implantação, e a Nuvem de Governo oferece também IaaS e PaaS."] },

{ id: "s261213-04", semana: "2026-12-13", t: "lgpd", assunto: "LGPD — incidente de segurança (vazamento de dados de clientes)", banca: "FGV", tipo: "me", dif: 2,
  base: "Inédita — atualidades TIC (semana de 07 a 13/12/2026)", fonte: "https://tvsimbrasil.com.br/brasil/tecnologia/noticia/2026/12/10/caixa-desliga-sistemas-ataque-hacker-mais-areas",
  enunciado: "Em dezembro de 2026, um banco público informou que um ataque cibernético, iniciado mais de um mês antes, expôs nome, CPF, telefone, e-mail e data de nascimento de cerca de 7,6 milhões de clientes, e que passou a desligar sistemas internos atingidos. À luz da LGPD, é correto afirmar que",
  alts: [
    "os dados expostos são dados pessoais sensíveis, o que dispensa a comunicação à ANPD por se tratar de instituição financeira.",
    "a comunicação do incidente só é obrigatória se houver prejuízo financeiro comprovado aos clientes.",
    "o controlador deve comunicar à ANPD e aos titulares a ocorrência de incidente que possa acarretar risco ou dano relevante, informando, entre outros pontos, a natureza dos dados afetados e as medidas adotadas.",
    "por ser empresa pública, o banco não se submete às sanções administrativas da LGPD.",
    "cabe ao operador, e não ao controlador, decidir se os titulares devem ser avisados."],
  correta: 2,
  exp: [
    "Nome, CPF, contatos e data de nascimento são dados pessoais comuns, não sensíveis (art. 5º, II). E não há dispensa para instituições financeiras.",
    "O critério do art. 48 é o risco ou dano relevante aos titulares, que inclui o risco de golpes, não só o prejuízo financeiro já comprovado.",
    "Correta. O art. 48 obriga o controlador a comunicar a ANPD e os titulares, descrevendo a natureza dos dados, os titulares envolvidos, os riscos e as medidas tomadas.",
    "Empresas públicas e sociedades de economia mista se submetem à LGPD, inclusive à fiscalização da ANPD.",
    "A comunicação é dever do controlador. O operador age em nome dele."] },

{ id: "s261213-05", semana: "2026-12-13", t: "seg", assunto: "Engenharia social após vazamento", banca: "FGV", tipo: "me", dif: 2,
  base: "Inédita — atualidades TIC (semana de 07 a 13/12/2026)", fonte: "https://tvsimbrasil.com.br/brasil/tecnologia/noticia/2026/12/10/caixa-desliga-sistemas-ataque-hacker-mais-areas",
  enunciado: "Depois do vazamento de dados de milhões de clientes de um banco público, criminosos passaram a contatar as vítimas por aplicativo de mensagens, fazendo-se passar por gerentes, citando corretamente nome, CPF e data de nascimento de cada cliente e cobrando boletos de “serviços” falsos. Essa técnica é mais bem classificada como",
  alts: ["ataque de negação de serviço distribuído.", "spear phishing (phishing direcionado), uma forma de engenharia social que usa dados pessoais da vítima para dar credibilidade à fraude.", "ransomware, pois há cobrança de valores.", "SQL injection, pois os dados vieram de um banco de dados.", "pharming, pois a vítima é redirecionada por envenenamento de DNS."],
  correta: 1,
  exp: [
    "DDoS busca indisponibilizar serviços e não envolve contato com as vítimas.",
    "Correta. A mensagem personalizada com dados reais vazados, enviada a alvos específicos e se passando por pessoa de confiança, é spear phishing, potencializado pelo vazamento.",
    "Ransomware criptografa dados e exige resgate. Aqui há fraude por persuasão, não sequestro de dados.",
    "SQL injection pode ter sido o vetor do vazamento, mas a técnica descrita (abordar a vítima) é engenharia social.",
    "No pharming a vítima digita o endereço certo e é desviada para um site falso. Aqui o contato parte do criminoso."] },

{ id: "s261213-06", semana: "2026-12-13", t: "seg", assunto: "Resposta a incidentes — fases (NIST SP 800-61)", banca: "FGV", tipo: "me", dif: 2,
  base: "Inédita — atualidades TIC (semana de 07 a 13/12/2026)", fonte: "https://tvsimbrasil.com.br/brasil/tecnologia/noticia/2026/12/10/caixa-desliga-sistemas-ataque-hacker-mais-areas",
  enunciado: "Diante de um ataque cibernético que já durava semanas e passou a atingir as áreas de licitações e jurídica, a instituição decidiu desligar os sistemas internos afetados para impedir que o invasor avançasse para outros ambientes. No ciclo de resposta a incidentes do NIST (SP 800-61), essa ação pertence predominantemente à fase de",
  alts: ["preparação.", "detecção e análise.", "contenção, erradicação e recuperação.", "atividades pós-incidente (lições aprendidas).", "planejamento da continuidade de negócios."],
  correta: 2,
  exp: [
    "A preparação acontece antes do incidente: políticas, equipe (CSIRT), ferramentas e treinamento.",
    "Detectar e analisar é identificar e dimensionar o incidente. Isolar sistemas já é reagir.",
    "Correta. Isolar ou desligar sistemas comprometidos para limitar o alcance do ataque é contenção, etapa seguida da erradicação da causa e da recuperação.",
    "O pós-incidente é a revisão das lições aprendidas e a melhoria dos controles depois do evento.",
    "A continuidade de negócios é um plano mais amplo. A ação descrita é uma medida tática de resposta ao incidente."] },

{ id: "s261213-07", semana: "2026-12-13", t: "const", assunto: "Mercados digitais (PL 4.675/2025) e processo legislativo bicameral", banca: "FGV", tipo: "me", dif: 3,
  base: "Inédita — atualidades TIC (semana de 07 a 13/12/2026)", fonte: "https://agenciabrasil.ebc.com.br/politica/noticia/2026-12/camara-aprova-projeto-para-regular-concorrencia-em-mercados-digitais",
  enunciado: "Em 3 de dezembro de 2026, a Câmara dos Deputados aprovou, por 311 votos a 160, o PL 4.675/2025, que cria uma superintendência no CADE para designar “agentes econômicos de relevância sistêmica em mercados digitais” e impor-lhes obrigações especiais. O texto usa como referência grupos com faturamento superior a R$ 5 bilhões no Brasil ou R$ 50 bilhões no mundo. Sobre o tema e a tramitação, é correto afirmar que",
  alts: [
    "como foi aprovado na Câmara, o projeto segue diretamente à sanção presidencial.",
    "o projeto segue ao Senado, que atuará como Casa revisora; se o Senado o emendar, a matéria retorna à Câmara apenas para apreciar as emendas.",
    "a regulação concorrencial de plataformas digitais é competência legislativa dos Estados, por envolver comércio local.",
    "a designação dos agentes de relevância sistêmica caberá à ANPD, e não ao CADE.",
    "por tratar de concorrência, o projeto exige quórum de lei complementar (maioria absoluta) nas duas Casas."],
  correta: 1,
  exp: [
    "Projeto aprovado por uma Casa é revisto pela outra (art. 65 da CF) antes de ir à sanção.",
    "Correta. Pelo art. 65 da CF, a Casa revisora aprova (vai à sanção), rejeita (é arquivado) ou emenda (volta à Casa iniciadora só para apreciar as emendas).",
    "A defesa da concorrência é tema federal: direito econômico em norma geral da União, aplicado pelo CADE (Lei 12.529/2011).",
    "O projeto atribui a designação a uma superintendência especial do CADE, a autoridade antitruste. A ANPD cuida de proteção de dados.",
    "Não há exigência constitucional de lei complementar para a matéria. Trata-se de lei ordinária, aprovada por maioria simples."] },

{ id: "s261213-08", semana: "2026-12-13", t: "lgpd", assunto: "Marco legal da IA (PL 2.338/2023) — abordagem baseada em risco", banca: "FGV", tipo: "me", dif: 2,
  base: "Inédita — atualidades TIC (semana de 07 a 13/12/2026)", fonte: "https://www.camara.leg.br/noticias/1326530-comissao-debate-regulacao-da-inteligencia-artificial-no-brasil",
  enunciado: "Em 8 de dezembro de 2026, comissão da Câmara dos Deputados voltou a debater o PL 2.338/2023 (marco legal da inteligência artificial), aprovado pelo Senado em dezembro de 2024. Inspirado no AI Act europeu, o texto vindo do Senado",
  alts: [
    "proíbe todo uso de IA pelo Poder Público até a criação de uma agência reguladora própria.",
    "adota uma regulação baseada em risco, que distingue sistemas de risco excessivo (vedados) e de alto risco (sujeitos a obrigações reforçadas), e assegura às pessoas afetadas direitos como explicação e contestação de decisões.",
    "trata a IA apenas sob a ótica do direito autoral, sem regras de governança.",
    "atribui personalidade jurídica aos sistemas de IA de alto risco, que passam a responder civilmente por seus atos.",
    "limita-se a criar incentivos fiscais para startups de IA, sem prever sanções."],
  correta: 1,
  exp: [
    "Não há proibição geral. O projeto regula os usos conforme o risco.",
    "Correta. O núcleo do PL é a classificação por risco (excessivo, alto), com governança, avaliação de impacto, direitos dos afetados (informação, explicação, contestação, revisão humana) e um sistema nacional de regulação (SIA).",
    "Direitos autorais são apenas um dos capítulos. O projeto tem regras amplas de governança e de supervisão.",
    "O projeto não reconhece a IA como sujeito de direito: a responsabilidade é de fornecedores e operadores.",
    "O texto prevê sanções administrativas (multa de até R$ 50 milhões por infração, entre outras)."] },

{ id: "s261213-09", semana: "2026-12-13", t: "lgpd", assunto: "ECA Digital — design manipulativo e competência da ANPD", banca: "FGV", tipo: "me", dif: 2,
  base: "Inédita — atualidades TIC (semana de 07 a 13/12/2026)", fonte: "https://otempo.com.br/tecnologia-e-games/2026/12/8/governo-federal-alerta-para-plataformas-viciantes-anpd-estabelecera-regras",
  enunciado: "Em dezembro de 2026, o governo federal anunciou que a ANPD editará regras para conter funcionalidades de interfaces digitais como a rolagem infinita e as notificações excessivas, com base no ECA Digital (Lei nº 15.211/2025) e em seu decreto regulamentador. Interfaces que dificultam o cancelamento de um serviço, fabricam senso de urgência ou escondem controles de privacidade para induzir o usuário a decisões contrárias ao seu interesse são conhecidas como",
  alts: ["dark patterns (padrões de design manipulativos).", "design responsivo.", "acessibilidade por padrão (accessibility by default).", "privacy by design.", "testes A/B."],
  correta: 0,
  exp: [
    "Correta. Dark patterns são escolhas de interface que manipulam o usuário. O decreto do ECA Digital os classifica em famílias (dificultar tarefas, explorar vulnerabilidades, prejudicar direitos), e a ANPD é a autoridade que regulamenta e fiscaliza.",
    "Design responsivo é a adaptação do layout a diferentes telas, sem relação com manipulação.",
    "Acessibilidade busca permitir o uso por todos, inclusive pessoas com deficiência, que é o oposto de induzir o erro.",
    "Privacy by design é incorporar a proteção de dados desde a concepção (LGPD, art. 46, §2º). É a prática desejável, não o problema.",
    "Teste A/B é uma técnica de experimentação de interfaces, que pode ser ética ou não. Não é o nome da prática manipulativa."] },

{ id: "s261213-10", semana: "2026-12-13", t: "lgpd", assunto: "ANPD — Mapa de Temas Prioritários 2026-2027", banca: "FGV", tipo: "me", dif: 2,
  base: "Inédita — atualidades TIC (semana de 07 a 13/12/2026)", fonte: "https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-publica-mapa-de-temas-prioritarios-para-o-bienio-2026-2027-e-atualiza-agenda-regulatoria-2025-2026",
  enunciado: "A ANPD definiu quatro temas prioritários para a fiscalização no biênio 2026-2027. Assinale a opção que NÃO corresponde a um desses temas.",
  alts: [
    "Direitos dos titulares.",
    "Proteção de crianças e adolescentes no ambiente digital.",
    "Tratamento de dados pessoais pelo Poder Público.",
    "Inteligência artificial e tecnologias emergentes no tratamento de dados pessoais.",
    "Fiscalização de concorrência e preços nos mercados digitais."],
  correta: 4,
  exp: [
    "É tema prioritário (atendimento aos direitos do art. 18 da LGPD).",
    "É tema prioritário, reforçado pelo ECA Digital, cuja fiscalização cabe à ANPD.",
    "É tema prioritário. O Poder Público, inclusive as Assembleias Legislativas, é controlador de grande volume de dados pessoais.",
    "É tema prioritário (IA e tecnologias emergentes no tratamento de dados).",
    "Correta (não é tema). Concorrência e preços são da alçada do CADE (como prevê o PL 4.675/2025), não da ANPD."] },

{ id: "s261213-11", semana: "2026-12-13", t: "lgpd", assunto: "LGPD — decisões automatizadas (gestão algorítmica)", banca: "FGV", tipo: "me", dif: 3,
  base: "Inédita — atualidades TIC (semana de 07 a 13/12/2026)", fonte: "https://minutodaseguranca.blog.br/anpd-dados-trabalhadores-aplicativos-gestao-algoritmica/",
  enunciado: "Estudo apresentado à ANPD em dezembro de 2026 apontou falta de transparência sobre os dados usados por plataformas para distribuir corridas, avaliar e bloquear trabalhadores de aplicativos (gestão algorítmica). Segundo a LGPD, o trabalhador afetado por uma decisão tomada unicamente com base em tratamento automatizado",
  alts: [
    "não tem direito algum, pois a relação é regida exclusivamente pelo contrato com a plataforma.",
    "pode solicitar a revisão da decisão, e o controlador deve fornecer, quando solicitado, informações claras e adequadas sobre os critérios e procedimentos utilizados, observados os segredos comercial e industrial.",
    "pode exigir a divulgação integral do código-fonte do algoritmo, sem qualquer ressalva.",
    "só pode questionar a decisão perante a Justiça do Trabalho, pois a ANPD não tem competência para auditar algoritmos.",
    "tem direito à revisão apenas se comprovar dano material superior a um salário mínimo."],
  correta: 1,
  exp: [
    "O art. 20 da LGPD assegura direitos ao titular, qualquer que seja o contrato.",
    "Correta. Art. 20, caput e §1º: direito à revisão de decisões exclusivamente automatizadas e à informação sobre critérios e procedimentos, ressalvados os segredos comercial e industrial. Se a informação for negada com base no segredo, a ANPD pode auditar (§2º).",
    "A lei ressalva os segredos comercial e industrial. Não há direito ao código-fonte integral.",
    "A ANPD pode realizar auditoria para verificar aspectos discriminatórios (art. 20, §2º), sem prejuízo do acesso ao Judiciário.",
    "A LGPD não condiciona o direito de revisão a um valor de dano."] },

{ id: "s261213-12", semana: "2026-12-13", t: "aces", assunto: "Governo digital — Carteira de Identidade Nacional e IA", banca: "FGV", tipo: "me", dif: 2,
  base: "Inédita — atualidades TIC (semana de 07 a 13/12/2026)", fonte: "https://www.gov.br/gestao/pt-br/assuntos/noticias/2026/dezembro/mgi-fortalece-soberania-digital-do-brasil-com-infraestrutura-publica-de-tecnologia-e-investimentos-em-inteligencia-artificial",
  enunciado: "Em dezembro de 2026, o MGI informou que mais de 300 soluções de inteligência artificial estão em operação na administração federal, incluindo o uso de IA no controle de qualidade da emissão da Carteira de Identidade Nacional (CIN). Sobre a CIN e o governo digital, é correto afirmar que",
  alts: [
    "a CIN adota o CPF como número único de identificação do cidadão em todo o país.",
    "cada Estado mantém numeração própria e independente na CIN, como no antigo RG.",
    "a CIN dispensa qualquer validação biométrica, por ser apenas digital.",
    "o uso de IA na emissão substitui a análise humana e afasta a aplicação da LGPD aos dados biométricos.",
    "a CIN só pode ser emitida em formato físico, sem versão digital no aplicativo gov.br."],
  correta: 0,
  exp: [
    "Correta. A CIN usa o CPF como registro geral único e nacional (Lei 14.534/2023), o que integra bases e reduz fraudes com múltiplos RGs.",
    "Esse era justamente o problema do RG estadual. A CIN unifica o número pelo CPF.",
    "A emissão envolve coleta biométrica (impressões e foto), e a IA auxilia no controle de qualidade desses dados.",
    "Dados biométricos são dados pessoais sensíveis (LGPD, art. 5º, II), e a LGPD se aplica integralmente, inclusive quando há IA no tratamento.",
    "A CIN tem versão física e digital (no aplicativo gov.br)."] }
);
