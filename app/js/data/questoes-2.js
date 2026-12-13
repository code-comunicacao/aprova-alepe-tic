window.QUESTOES = window.QUESTOES || [];
window.QUESTOES.push(
// ======================= REDES =======================
{
  id: "rd01", t: "redes", assunto: "Sub-redes IPv4", banca: "FCC", tipo: "me", dif: 2,
  base: "AL-PE 2014 (Infraestrutura) · ALEAM 2025 — Endereços IP, sub-rede",
  enunciado: "O plenário da Assembleia precisa de uma sub-rede para 50 estações. Partindo da rede 192.168.10.0/24 e usando a menor sub-rede que atenda à demanda, a máscara adequada e o número de hosts utilizáveis são, respectivamente,",
  alts: [
    "255.255.255.192 (/26) e 62 hosts.",
    "255.255.255.224 (/27) e 30 hosts.",
    "255.255.255.128 (/25) e 126 hosts.",
    "255.255.255.240 (/28) e 14 hosts.",
    "255.255.255.192 (/26) e 64 hosts."
  ],
  correta: 0,
  exp: [
    "Correta. /26 deixa 6 bits para hosts: 2⁶ − 2 = 62 endereços utilizáveis (descontam-se o endereço de rede e o de broadcast). É a menor que comporta 50.",
    "/27 oferece apenas 30 hosts, insuficiente.",
    "/25 atende (126), mas não é a menor sub-rede possível.",
    "/28 oferece apenas 14 hosts.",
    "64 é o total de endereços do bloco /26; os utilizáveis são 62."
  ]
},
{
  id: "rd02", t: "redes", assunto: "Protocolos de roteamento", banca: "Cebraspe", tipo: "ce", dif: 2,
  base: "AL-PE 2014 — OSPF, MPLS, RIP · ALEMS 2025 — OSPF e BGP",
  enunciado: "O OSPF é um protocolo de roteamento por vetor de distância que utiliza a contagem de saltos como métrica, limitada a 15 saltos.",
  alts: ["Certo", "Errado"], correta: 1,
  exp: [
    "A descrição é a do RIP.",
    "Errado. O OSPF é protocolo de ESTADO DE ENLACE (link-state), usa o algoritmo de Dijkstra (SPF), métrica de custo baseada na largura de banda e organiza a rede em áreas (área 0 = backbone). Vetor de distância com limite de 15 saltos é o RIP."
  ]
},
{
  id: "rd03", t: "redes", assunto: "Portas e protocolos", banca: "FGV", tipo: "me", dif: 1,
  base: "ALEMS 2025 — Protocolos TCP, UDP, SSH, SMTP, HTTP, LDAP, DNS, DHCP",
  enunciado: "Ao configurar o firewall do datacenter da Assembleia, o analista precisa liberar acesso administrativo remoto seguro aos servidores Linux, consultas de nomes e consultas ao diretório LDAP sem criptografia. As portas padrão são, respectivamente,",
  alts: ["23, 53 e 389.", "22, 53 e 389.", "22, 67 e 636.", "3389, 53 e 636.", "22, 25 e 389."],
  correta: 1,
  exp: [
    "23 é Telnet, que não é seguro (tráfego em texto claro).",
    "Correta. SSH = 22/TCP; DNS = 53 (UDP e TCP); LDAP = 389 (LDAPS, com TLS, = 636).",
    "67 é DHCP (servidor) e 636 é LDAPS, que é criptografado.",
    "3389 é RDP (acesso remoto Windows) e 636 é LDAPS.",
    "25 é SMTP, não DNS."
  ]
},
{
  id: "rd04", t: "redes", assunto: "VLAN e domínios de broadcast", banca: "FCC", tipo: "me", dif: 2,
  base: "AL-PE 2014 — Configuração de switches (camadas 2 e 3), VLAN",
  enunciado: "Para isolar o tráfego da rede de visitantes da rede administrativa da Assembleia, usando os mesmos switches físicos, e permitir comunicação controlada entre elas, a solução adequada é",
  alts: [
    "substituir os switches por hubs, que separam domínios de colisão.",
    "criar VLANs distintas (IEEE 802.1Q) e rotear entre elas por switch de camada 3 ou roteador, aplicando ACLs.",
    "habilitar o Spanning Tree Protocol em todas as portas.",
    "configurar todas as estações na mesma sub-rede com máscara /16.",
    "usar NAT entre as estações da mesma VLAN."
  ],
  correta: 1,
  exp: [
    "Hubs são de camada 1 e formam um único domínio de colisão e de broadcast; pioram o isolamento.",
    "Correta. VLANs segmentam domínios de broadcast em camada 2; a comunicação entre VLANs exige roteamento (camada 3), onde ACLs controlam o que pode passar.",
    "STP evita loops de camada 2; não isola redes.",
    "Uma única sub-rede grande mantém todos no mesmo domínio de broadcast.",
    "NAT traduz endereços entre redes; não faz segmentação de camada 2."
  ]
},
{
  id: "rd05", t: "redes", assunto: "TCP × UDP", banca: "Cebraspe", tipo: "ce", dif: 1,
  base: "ALEAM 2025 — Protocolos de transporte: UDP e TCP",
  enunciado: "Aplicações de voz sobre IP (VoIP) costumam usar UDP no transporte da mídia, pois a retransmissão de pacotes perdidos, típica do TCP, aumentaria a latência e prejudicaria a conversação em tempo real.",
  alts: ["Certo", "Errado"], correta: 0,
  exp: [
    "Certo. O RTP (mídia) roda sobre UDP. Em tempo real, um pacote retransmitido chega tarde demais para ser útil; é preferível descartá-lo.",
    "O item está correto."
  ]
},
{
  id: "rd06", t: "redes", assunto: "Modelo OSI", banca: "Vunesp", tipo: "me", dif: 1,
  base: "ALESP 2022 — Arquiteturas de rede · AL-PE 2014 — Modelo OSI",
  enunciado: "No modelo OSI, a camada responsável pelo endereçamento lógico e pelo roteamento de pacotes entre redes distintas é a camada de",
  alts: ["enlace.", "transporte.", "rede.", "sessão.", "física."],
  correta: 2,
  exp: [
    "Enlace (camada 2): quadros, endereço físico (MAC) e controle de acesso ao meio.",
    "Transporte (camada 4): comunicação fim a fim entre processos (portas), segmentação, controle de fluxo.",
    "Correta. Rede (camada 3): endereçamento lógico (IP) e roteamento.",
    "Sessão (camada 5): estabelecimento, manutenção e sincronização de diálogos.",
    "Física (camada 1): transmissão de bits pelo meio."
  ]
},
{
  id: "rd07", t: "redes", assunto: "IPv6", banca: "FGV", tipo: "me", dif: 2,
  base: "ALEAM 2025 · ALEMS 2025 — IPv4 e IPv6",
  enunciado: "Sobre o IPv6, assinale a afirmativa correta.",
  alts: [
    "Utiliza endereços de 64 bits e mantém o broadcast do IPv4.",
    "Usa o ARP para resolver endereços de camada 2, assim como o IPv4.",
    "Possui endereços de 128 bits, não tem broadcast e utiliza o protocolo NDP (sobre ICMPv6) para descoberta de vizinhos.",
    "Exige NAT obrigatório para comunicação com a internet.",
    "Não permite autoconfiguração de endereços."
  ],
  correta: 2,
  exp: [
    "IPv6 tem 128 bits e elimina o broadcast.",
    "No IPv6, o ARP é substituído pelo Neighbor Discovery Protocol (NDP).",
    "Correta. 128 bits, comunicação unicast/multicast/anycast e NDP para descoberta de vizinhos e roteadores.",
    "A abundância de endereços dispensa NAT na maior parte dos cenários.",
    "IPv6 suporta autoconfiguração sem estado (SLAAC) e DHCPv6."
  ]
},
{
  id: "rd08", t: "redes", assunto: "Wi-Fi e 802.1X", banca: "FCC", tipo: "me", dif: 2,
  base: "AL-PE 2014 — Gestão de rede sem fio corporativa · ALEAM 2025 — IEEE 802.1x, RADIUS",
  enunciado: "Para a rede sem fio corporativa da Assembleia, deseja-se autenticar cada servidor com suas credenciais individuais do diretório institucional, em vez de uma senha compartilhada. A solução adequada é",
  alts: [
    "WPA2-Personal (PSK) com senha forte trocada mensalmente.",
    "WEP com chave de 128 bits.",
    "WPA2/WPA3-Enterprise com IEEE 802.1X e servidor RADIUS integrado ao diretório.",
    "rede aberta com filtro por endereço MAC.",
    "ocultar o SSID da rede."
  ],
  correta: 2,
  exp: [
    "PSK é uma senha única compartilhada por todos; não identifica individualmente o usuário.",
    "WEP é inseguro e obsoleto.",
    "Correta. O modo Enterprise usa 802.1X/EAP: o ponto de acesso repassa a autenticação a um servidor RADIUS, que consulta o AD/LDAP — credencial individual e revogável.",
    "Endereços MAC são facilmente falsificáveis; não é autenticação de usuário.",
    "Ocultar o SSID não é controle de segurança efetivo."
  ]
},

// ======================= SEGURANÇA =======================
{
  id: "sg01", t: "seg", assunto: "Assinatura digital", banca: "FCC", tipo: "me", dif: 2,
  base: "ALEMS 2025 — Criptografia, certificados e assinaturas digitais",
  enunciado: "Um deputado assina digitalmente um parecer usando certificado ICP-Brasil. Esse mecanismo garante",
  alts: [
    "confidencialidade, integridade e autenticidade.",
    "integridade, autenticidade e não repúdio, mas não confidencialidade.",
    "apenas confidencialidade.",
    "disponibilidade e confidencialidade.",
    "autenticidade apenas, pois o hash não detecta alterações."
  ],
  correta: 1,
  exp: [
    "A assinatura não cifra o documento; qualquer pessoa pode lê-lo.",
    "Correta. O hash do documento é cifrado com a chave PRIVADA do signatário. Quem verifica usa a chave pública: confirma a autoria (autenticidade), detecta alterações (integridade) e o signatário não pode negar (não repúdio).",
    "Confidencialidade exigiria cifrar com a chave pública do destinatário.",
    "Assinatura não trata de disponibilidade nem de sigilo.",
    "O hash detecta qualquer alteração no conteúdo; por isso há integridade."
  ]
},
{
  id: "sg02", t: "seg", assunto: "IDS × IPS", banca: "Cebraspe", tipo: "ce", dif: 1,
  base: "ALEMS 2025 — IDS e IPS",
  enunciado: "Um IDS atua em linha com o tráfego e bloqueia automaticamente os pacotes maliciosos, ao passo que um IPS apenas monitora e gera alertas.",
  alts: ["Certo", "Errado"], correta: 1,
  exp: [
    "As definições estão invertidas.",
    "Errado. O IDS (Intrusion Detection System) é tipicamente passivo: detecta e alerta. O IPS (Intrusion Prevention System) fica em linha (inline) e pode bloquear o tráfego malicioso."
  ]
},
{
  id: "sg03", t: "seg", assunto: "Tipos de malware", banca: "FGV", tipo: "me", dif: 1,
  base: "ALESC 2024 — Softwares maliciosos",
  enunciado: "Um código malicioso se propagou entre os computadores da Assembleia explorando uma vulnerabilidade do serviço de compartilhamento de arquivos, sem que nenhum usuário abrisse anexos ou executasse programas. Esse comportamento é característico de",
  alts: ["vírus.", "worm.", "cavalo de Troia.", "spyware.", "keylogger."],
  correta: 1,
  exp: [
    "O vírus precisa de um hospedeiro e da execução do arquivo infectado para se propagar.",
    "Correta. O worm se autopropaga pela rede explorando vulnerabilidades, sem depender de ação do usuário nem de arquivo hospedeiro.",
    "O trojan se disfarça de programa legítimo e depende de o usuário executá-lo.",
    "O spyware coleta informações; propagação autônoma não o define.",
    "O keylogger captura teclas digitadas."
  ]
},
{
  id: "sg04", t: "seg", assunto: "OWASP — Injeção de SQL", banca: "FGV", tipo: "me", dif: 2,
  base: "ALEAM 2025 — Codificação segura OWASP · ALEP-PR 2024 — Segurança no desenvolvimento",
  enunciado: "O código do portal da Assembleia monta a consulta assim: <code>\"SELECT * FROM servidor WHERE cpf = '\" + cpf + \"'\"</code>. A medida MAIS eficaz para evitar injeção de SQL é",
  alts: [
    "ocultar as mensagens de erro do banco de dados.",
    "usar consultas parametrizadas (prepared statements).",
    "aplicar criptografia na coluna cpf.",
    "trocar o método HTTP de GET para POST.",
    "usar HTTPS em todo o portal."
  ],
  correta: 1,
  exp: [
    "Esconder erros dificulta a exploração, mas não elimina a vulnerabilidade (existe injeção 'às cegas').",
    "Correta. Com parâmetros vinculados, o SGBD trata a entrada sempre como DADO, nunca como parte do comando SQL. É a recomendação primária da OWASP.",
    "Criptografar a coluna não impede que a entrada altere a estrutura da consulta.",
    "POST apenas muda onde o parâmetro trafega; continua manipulável.",
    "HTTPS protege o canal, não a construção da consulta."
  ]
},
{
  id: "sg05", t: "seg", assunto: "ISO/IEC 27001 × 27002", banca: "Cebraspe", tipo: "ce", dif: 2,
  base: "ALEMS 2025 — ABNT NBR ISO/IEC 27001:2024 e 27002:2022",
  enunciado: "A ABNT NBR ISO/IEC 27002 estabelece os requisitos para certificação de um sistema de gestão da segurança da informação, enquanto a ISO/IEC 27001 é um guia de boas práticas sem caráter certificável.",
  alts: ["Certo", "Errado"], correta: 1,
  exp: [
    "Os papéis das normas estão trocados.",
    "Errado. A 27001 define os REQUISITOS do SGSI e é a norma certificável. A 27002 é o código de prática com orientações de implementação dos controles (na versão 2022: 93 controles em 4 temas)."
  ]
},
{
  id: "sg06", t: "seg", assunto: "Criptografia simétrica × assimétrica", banca: "FCC", tipo: "me", dif: 2,
  base: "ALEMS 2025 — Criptografia simétrica e assimétrica; SSL/TLS",
  enunciado: "No estabelecimento de uma sessão TLS entre o navegador do cidadão e o portal da Assembleia,",
  alts: [
    "toda a comunicação é cifrada exclusivamente com RSA, por ser mais seguro que o AES.",
    "a criptografia assimétrica é usada para autenticar o servidor e estabelecer uma chave de sessão, e a criptografia simétrica cifra os dados da sessão.",
    "a criptografia simétrica é usada para trocar chaves, e a assimétrica para cifrar o conteúdo.",
    "não há uso de certificados digitais.",
    "o hash SHA-256 é usado para cifrar e decifrar o conteúdo."
  ],
  correta: 1,
  exp: [
    "Cifras assimétricas são lentas demais para tráfego em massa; e segurança não se compara apenas pelo algoritmo.",
    "Correta. Modelo híbrido: certificado e algoritmos assimétricos (troca de chaves ECDHE/assinaturas) autenticam e acordam a chave; a cifra simétrica (por exemplo, AES-GCM) protege os dados por ser muito mais rápida.",
    "Está invertido.",
    "O servidor apresenta certificado X.509 para ser autenticado.",
    "Hash é função de mão única: não se 'decifra' um hash."
  ]
},
{
  id: "sg07", t: "seg", assunto: "XSS × CSRF", banca: "FGV", tipo: "me", dif: 3,
  base: "ALEP-PR 2024 — Controles e testes de segurança para aplicações web",
  enunciado: "Um atacante publica no campo 'comentário' do portal de consulta pública um trecho de JavaScript que é armazenado e executado no navegador de cada cidadão que abre a página. Trata-se de",
  alts: [
    "Cross-Site Request Forgery (CSRF).",
    "Cross-Site Scripting (XSS) armazenado.",
    "SQL injection cega.",
    "ataque de negação de serviço distribuído.",
    "Server-Side Request Forgery (SSRF)."
  ],
  correta: 1,
  exp: [
    "No CSRF o atacante induz o navegador da vítima, já autenticada, a enviar uma requisição indesejada a um site; não há injeção de script na página.",
    "Correta. XSS armazenado (persistente): o script fica gravado no servidor e é executado no navegador de quem visualiza. Mitigação: codificação da saída conforme o contexto (output encoding), validação da entrada e Content Security Policy (CSP).",
    "SQL injection atinge o banco de dados, não o navegador.",
    "DDoS busca indisponibilizar o serviço.",
    "SSRF faz o servidor realizar requisições a destinos escolhidos pelo atacante."
  ]
},
{
  id: "sg08", t: "seg", assunto: "Autenticação multifator", banca: "Cebraspe", tipo: "ce", dif: 1,
  base: "ALEMS 2025 — Autenticação baseada em múltiplos fatores",
  enunciado: "Exigir do usuário uma senha e, em seguida, uma pergunta secreta configura autenticação de dois fatores.",
  alts: ["Certo", "Errado"], correta: 1,
  exp: [
    "Senha e pergunta secreta pertencem à mesma categoria.",
    "Errado. Ambos são 'algo que você sabe'. O MFA exige fatores de categorias DIFERENTES: algo que você sabe (senha), algo que você possui (token, celular) e algo que você é (biometria)."
  ]
},

// ======================= DESENVOLVIMENTO =======================
{
  id: "dv01", t: "dev", assunto: "HTTP — códigos de status", banca: "FGV", tipo: "me", dif: 1,
  base: "ALEMS 2025 — APIs RESTful · ALESC 2024 — Web Services REST",
  enunciado: "Um servidor autenticado corretamente na API de tramitação tenta excluir uma proposição, mas seu perfil não tem permissão para essa operação. O código de status HTTP mais adequado para a resposta é",
  alts: ["400 Bad Request.", "401 Unauthorized.", "403 Forbidden.", "404 Not Found.", "500 Internal Server Error."],
  correta: 2,
  exp: [
    "400 indica requisição malformada.",
    "401 indica ausência ou invalidade da autenticação; aqui o usuário está autenticado.",
    "Correta. 403: o servidor entendeu quem é o usuário, mas ele não tem autorização para o recurso ou a operação.",
    "404 indica recurso inexistente (às vezes usado para não revelar a existência do recurso, mas não é o mais adequado aqui).",
    "500 indica falha interna do servidor."
  ]
},
{
  id: "dv02", t: "dev", assunto: "Java — modificadores e herança", banca: "FCC", tipo: "me", dif: 2,
  base: "ALESC 2024 · ALEP-PR 2024 — Linguagem Java",
  enunciado: "Em Java, assinale a afirmativa correta.",
  alts: [
    "Uma classe pode estender diretamente duas classes concretas.",
    "Um método declarado como final não pode ser sobrescrito em subclasses.",
    "Membros protected são visíveis apenas dentro da própria classe.",
    "O operador == compara o conteúdo de dois objetos String.",
    "Interfaces não podem ter métodos com implementação."
  ],
  correta: 1,
  exp: [
    "Java tem herança simples de classes; herança múltipla só por interfaces.",
    "Correta. final em método impede a sobrescrita (override); em classe, impede a herança; em variável, impede nova atribuição.",
    "protected é visível no mesmo pacote e em subclasses (mesmo em outros pacotes). Restrito à própria classe é private.",
    "== compara referências; para conteúdo, usa-se equals().",
    "Desde o Java 8, interfaces podem ter métodos default e static com implementação."
  ]
},
{
  id: "dv03", t: "dev", assunto: "JavaScript — escopo e comparação", banca: "FGV", tipo: "me", dif: 2,
  base: "ALESC 2024 — Javascript (ECMA 6) · ALEAM 2025 — Javascript",
  enunciado: "Considere o código JavaScript:<pre>for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0);\n}</pre>A saída no console é:",
  alts: ["0 1 2", "3 3 3", "0 0 0", "undefined undefined undefined", "erro de sintaxe"],
  correta: 1,
  exp: [
    "Essa seria a saída com 'let', que cria um novo vínculo de i a cada iteração.",
    "Correta. 'var' tem escopo de função: há uma única variável i, compartilhada. Quando os callbacks executam (após o laço terminar), i vale 3.",
    "Não há motivo para i valer 0 no momento da execução.",
    "i está definido (vale 3) quando o callback roda.",
    "O código é sintaticamente válido."
  ]
},
{
  id: "dv04", t: "dev", assunto: "Métodos HTTP e idempotência", banca: "Cebraspe", tipo: "ce", dif: 2,
  base: "ALEMS 2025 — Princípios de design de APIs (idempotência)",
  enunciado: "Os métodos HTTP GET, PUT e DELETE são idempotentes, enquanto o POST, em regra, não é idempotente.",
  alts: ["Certo", "Errado"], correta: 0,
  exp: [
    "Certo. Pela RFC 9110, repetir GET, PUT ou DELETE produz o mesmo efeito no servidor que executá-los uma vez. POST normalmente cria um novo recurso a cada chamada. (PATCH não é garantidamente idempotente.)",
    "O item está correto."
  ]
},
{
  id: "dv05", t: "dev", assunto: "CSS — especificidade", banca: "FCC", tipo: "me", dif: 2,
  base: "ALESC 2024 — HTML5 e CSS 3 · ALEAM 2025 — Folhas de estilo",
  enunciado: "Dadas as regras CSS: <code>p { color: blue; }</code>, <code>.ementa { color: green; }</code> e <code>#destaque { color: red; }</code>, um elemento <code>&lt;p class=\"ementa\" id=\"destaque\"&gt;</code>, sem estilo inline, será exibido na cor",
  alts: ["azul.", "verde.", "vermelha.", "preta, pois há conflito.", "a da regra declarada por último no arquivo."],
  correta: 2,
  exp: [
    "O seletor de elemento tem a menor especificidade (0,0,1).",
    "O seletor de classe (0,1,0) perde para o de id.",
    "Correta. O seletor de id (1,0,0) tem maior especificidade que classe e elemento, independentemente da ordem no arquivo.",
    "Conflitos são resolvidos pela cascata; não há cor padrão por conflito.",
    "A ordem só desempata seletores de MESMA especificidade."
  ]
},
{
  id: "dv06", t: "dev", assunto: "Python — tipos", banca: "FGV", tipo: "me", dif: 1,
  base: "ALEMS 2025 — Python · ALEP-PR 2024 — Python",
  enunciado: "Em Python, qual estrutura é imutável e pode ser usada como chave de dicionário?",
  alts: ["list", "dict", "set", "tuple (contendo apenas elementos imutáveis)", "bytearray"],
  correta: 3,
  exp: [
    "Listas são mutáveis, portanto não 'hasheáveis'.",
    "Dicionários são mutáveis.",
    "set é mutável (o imutável é frozenset).",
    "Correta. Tuplas são imutáveis e, se todos os seus elementos forem 'hasheáveis', podem ser chaves de dicionário.",
    "bytearray é a versão mutável de bytes."
  ]
},
{
  id: "dv07", t: "dev", assunto: "XML — XSD, XPath, XSLT", banca: "Cebraspe", tipo: "ce", dif: 2,
  base: "ALEP-PR 2024 — Padrões XML, XSLT, XPath · ALEMS 2025 — XML Schema",
  enunciado: "XML Schema (XSD) define a estrutura e os tipos de dados válidos de um documento XML, enquanto o XSLT é uma linguagem para transformar documentos XML em outros formatos, utilizando expressões XPath para selecionar nós.",
  alts: ["Certo", "Errado"], correta: 0,
  exp: [
    "Certo. XSD valida (estrutura e tipos); XPath navega e seleciona nós; XSLT transforma (por exemplo, XML em HTML), usando XPath internamente.",
    "O item está correto."
  ]
},

// ======================= ARQUITETURA =======================
{
  id: "aq01", t: "arq", assunto: "Restrições do REST", banca: "FGV", tipo: "me", dif: 2,
  base: "ALEP-PR 2024 — Estilo arquitetural REST · ALEAM 2025 — API Rest",
  enunciado: "Entre as restrições do estilo arquitetural REST, definidas por Roy Fielding, a única considerada OPCIONAL é",
  alts: ["cliente-servidor.", "comunicação sem estado (stateless).", "interface uniforme.", "código sob demanda.", "sistema em camadas."],
  correta: 3,
  exp: [
    "Cliente-servidor é obrigatória: separa interface e armazenamento.",
    "Stateless é obrigatória: cada requisição traz todo o contexto necessário.",
    "Interface uniforme é a restrição central do REST.",
    "Correta. Code-on-demand (o servidor enviar scripts ou applets ao cliente) é a única restrição opcional.",
    "Sistema em camadas é obrigatória (permite proxies, gateways, balanceadores)."
  ]
},
{
  id: "aq02", t: "arq", assunto: "SOAP × REST", banca: "Cebraspe", tipo: "ce", dif: 2,
  base: "AL-PE 2014 — Web services · ALESC 2024 — Web Services SOAP e REST",
  enunciado: "SOAP é um protocolo de troca de mensagens baseado em XML que só pode ser transportado sobre HTTP, enquanto REST é um protocolo baseado exclusivamente em JSON.",
  alts: ["Certo", "Errado"], correta: 1,
  exp: [
    "Há dois erros no item.",
    "Errado. SOAP pode ser transportado sobre HTTP, SMTP, JMS etc. REST não é protocolo, e sim estilo arquitetural, e admite várias representações (JSON, XML, HTML...)."
  ]
},
{
  id: "aq03", t: "arq", assunto: "Microsserviços — Circuit Breaker", banca: "FGV", tipo: "me", dif: 3,
  base: "ALEMS 2025 — API Gateway, Service Discovery, circuit breaker e padrões de resiliência",
  enunciado: "O serviço de Votação chama o serviço de Presença. Quando Presença fica lento, as chamadas acumulam e derrubam também a Votação. O padrão que interrompe temporariamente as chamadas a um serviço com falhas recorrentes, retornando erro rápido ou resposta alternativa até que o serviço se recupere, é o",
  alts: ["API Gateway.", "Circuit Breaker.", "Service Discovery.", "Saga.", "Strangler Fig."],
  correta: 1,
  exp: [
    "API Gateway é ponto único de entrada (roteamento, autenticação, limitação de taxa).",
    "Correta. O Circuit Breaker tem os estados fechado → aberto (falha rápida após atingir o limiar de erros) → semiaberto (testa a recuperação). Evita falhas em cascata.",
    "Service Discovery localiza dinamicamente as instâncias dos serviços.",
    "Saga coordena transações distribuídas por meio de transações locais e compensações.",
    "Strangler Fig migra sistemas legados gradualmente."
  ]
},
{
  id: "aq04", t: "arq", assunto: "MVC", banca: "FCC", tipo: "me", dif: 1,
  base: "ALESC 2024 — Padrão MVC aplicado à web",
  enunciado: "No padrão MVC aplicado a uma aplicação web, o componente que recebe a requisição do usuário, aciona as regras de negócio e seleciona a visão a ser apresentada é o",
  alts: ["Model.", "View.", "Controller.", "DAO.", "Front-end."],
  correta: 2,
  exp: [
    "O Model contém os dados e as regras de negócio.",
    "A View é responsável pela apresentação.",
    "Correta. O Controller intermedeia: interpreta a entrada, invoca o Model e escolhe a View.",
    "DAO é padrão de acesso a dados, não componente do MVC.",
    "Front-end é termo genérico de camada de interface."
  ]
},
{
  id: "aq05", t: "arq", assunto: "DDD e Arquitetura Hexagonal", banca: "FGV", tipo: "me", dif: 3,
  base: "ALEAM 2025 — DDD, Arquitetura Hexagonal · ALESC 2024 — Clean Architecture",
  enunciado: "Sobre Domain-Driven Design, Arquitetura Hexagonal e Clean Architecture, assinale a afirmativa correta.",
  alts: [
    "Na Arquitetura Hexagonal, o núcleo de domínio depende diretamente dos frameworks e do banco de dados.",
    "No DDD, um bounded context delimita a fronteira dentro da qual um modelo e sua linguagem ubíqua têm significado consistente.",
    "Na Clean Architecture, as entidades devem conhecer os controladores web.",
    "No DDD, objetos de valor possuem identidade própria e ciclo de vida independente.",
    "Agregados devem ser acessados preferencialmente por qualquer uma de suas entidades internas."
  ],
  correta: 1,
  exp: [
    "É o oposto: o domínio define portas (interfaces) e a infraestrutura as implementa por meio de adaptadores.",
    "Correta. Contextos delimitados evitam que um termo (por exemplo, 'Sessão') tenha significados conflitantes em partes diferentes do sistema.",
    "A regra da dependência diz que as dependências apontam para dentro; as entidades não conhecem camadas externas.",
    "Objetos de valor são definidos por seus atributos e são imutáveis; quem tem identidade são as entidades.",
    "Acesso externo deve ocorrer pela raiz do agregado, que garante as invariantes."
  ]
},
{
  id: "aq06", t: "arq", assunto: "Mensageria", banca: "Cebraspe", tipo: "ce", dif: 2,
  base: "ALEMS 2025 — Arquiteturas orientadas a eventos, filas e mensageria",
  enunciado: "Em uma arquitetura orientada a eventos com filas de mensagens, produtor e consumidor ficam desacoplados temporalmente, de modo que o consumidor pode processar a mensagem depois, mesmo que esteja indisponível no momento do envio.",
  alts: ["Certo", "Errado"], correta: 0,
  exp: [
    "Certo. O broker (RabbitMQ, Kafka) armazena a mensagem até que o consumidor a processe, garantindo desacoplamento no tempo e no espaço.",
    "O item está correto."
  ]
}
);
