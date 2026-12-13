// Tópicos ordenados por PESO (incidência nos editais legislativos 2014–2025) e, dentro do mesmo peso, por DIFICULDADE.
// incidencia = em quantos dos 7 editais analisados o tema aparece no conteúdo específico de TI.
// A teoria é deliberadamente enxuta: ela é os 20% do método; os 80% são as questões.
window.TOPICOS = [
  {
    id: "bd", nome: "Banco de Dados", incidencia: 7, peso: 10, dificuldade: 3,
    editais: ["ALEPE 2014", "ALESC 2024", "ALEAM 2025", "ALEMS 2025", "ALEP-PR 2024", "ALETO 2023", "ALESP 2022"],
    teoria: `
<h3>Modelagem e modelo relacional</h3>
<ul>
<li><b>MER</b>: entidades, atributos (simples, compostos, multivalorados, derivados), relacionamentos e cardinalidades (1:1, 1:N, N:N). N:N vira <b>tabela associativa</b> no modelo lógico.</li>
<li><b>Chaves</b>: superchave ⊃ chave candidata (mínima) → uma é a primária; as demais são alternativas. Chave estrangeira garante <b>integridade referencial</b>.</li>
<li><b>Álgebra relacional</b>: seleção σ (linhas), projeção π (colunas), junção ⋈, união, diferença, produto cartesiano ×.</li>
</ul>
<h3>Normalização (cai sempre)</h3>
<ul>
<li><b>1FN</b>: atributos atômicos, sem grupos repetitivos.</li>
<li><b>2FN</b>: 1FN + nenhum atributo não-chave depende de <i>parte</i> da chave composta (dependência parcial).</li>
<li><b>3FN</b>: 2FN + nenhum atributo não-chave depende de outro não-chave (dependência <i>transitiva</i>).</li>
<li><b>FNBC</b>: todo determinante é chave candidata. <b>4FN</b>: elimina dependências multivaloradas.</li>
</ul>
<h3>SQL</h3>
<ul>
<li>DDL (CREATE, ALTER, DROP, TRUNCATE) · DML (SELECT, INSERT, UPDATE, DELETE) · DCL (GRANT, REVOKE) · DTL/TCL (COMMIT, ROLLBACK, SAVEPOINT).</li>
<li>Ordem lógica: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY. <b>WHERE filtra linhas; HAVING filtra grupos.</b></li>
<li>JOINs: INNER (interseção), LEFT/RIGHT (preserva um lado, completa com NULL), FULL, CROSS. <code>NULL = NULL</code> não é verdadeiro: use <code>IS NULL</code>. <code>COUNT(*)</code> conta linhas; <code>COUNT(col)</code> ignora NULL.</li>
<li>Visões (views), índices (B-tree para faixa; hash para igualdade), triggers, procedures, funções; CTE (<code>WITH</code>) e funções analíticas (<code>ROW_NUMBER() OVER (PARTITION BY ...)</code>).</li>
</ul>
<h3>Transações e concorrência</h3>
<ul>
<li><b>ACID</b>: Atomicidade, Consistência, Isolamento, Durabilidade.</li>
<li>Anomalias: leitura suja, leitura não repetível, fantasma. Níveis: READ UNCOMMITTED → READ COMMITTED → REPEATABLE READ → SERIALIZABLE (este evita as três).</li>
<li>Bloqueio em duas fases (2PL) garante serializabilidade; pode gerar <b>deadlock</b>.</li>
</ul>
<h3>NoSQL</h3>
<ul>
<li>Tipos: chave-valor (Redis), documento (MongoDB), colunar/família de colunas (Cassandra), grafo (Neo4j).</li>
<li><b>Teorema CAP</b>: em partição de rede, escolhe-se entre Consistência e Disponibilidade. NoSQL costuma seguir <b>BASE</b> (consistência eventual).</li>
</ul>
<p class="pegadinha">Pegadinhas de banca: TRUNCATE é DDL (não dispara trigger de DELETE na maioria dos SGBDs); 3FN exige 2FN; HAVING pode usar agregação, WHERE não; índice acelera leitura mas onera escrita.</p>`
  },
  {
    id: "engsw", nome: "Engenharia de Software, OO e UML", incidencia: 7, peso: 9, dificuldade: 2,
    editais: ["ALEPE 2014", "ALESC 2024", "ALEAM 2025", "ALEMS 2025", "ALEP-PR 2024", "ALETO 2023", "ALESP 2022"],
    teoria: `
<h3>Ciclos de vida</h3>
<ul>
<li><b>Cascata</b>: sequencial, requisitos estáveis. <b>Incremental</b>: entregas parciais. <b>Espiral</b> (Boehm): ciclos guiados por <b>análise de riscos</b>. <b>RUP</b>: fases Concepção, Elaboração, Construção, Transição; iterativo, guiado por casos de uso, centrado na arquitetura.</li>
</ul>
<h3>Requisitos</h3>
<ul>
<li><b>Funcionais</b> (o que o sistema faz) × <b>não funcionais</b> (desempenho, segurança, usabilidade, disponibilidade). Regras de negócio são restrições do domínio.</li>
<li>Técnicas: entrevistas, workshops/JAD, prototipação, observação, análise de documentos. Validação ≠ verificação: <i>validação</i> = construir o produto certo; <i>verificação</i> = construir o produto corretamente.</li>
</ul>
<h3>Orientação a objetos</h3>
<ul>
<li>Pilares: <b>abstração, encapsulamento, herança, polimorfismo</b>. Sobrecarga (overload) = mesmo nome, assinaturas diferentes (estático); sobrescrita (override) = subclasse redefine (dinâmico).</li>
<li>Alta <b>coesão</b>, baixo <b>acoplamento</b>. SOLID: Responsabilidade única, Aberto/fechado, Substituição de Liskov, Segregação de interfaces, Inversão de dependência.</li>
</ul>
<h3>UML 2.x</h3>
<ul>
<li>Estruturais: classes, objetos, componentes, implantação, pacotes. Comportamentais: casos de uso, atividades, máquina de estados; de interação: sequência, comunicação, visão geral, tempo.</li>
<li>Casos de uso: <b>&lt;&lt;include&gt;&gt;</b> é obrigatório (sempre executa); <b>&lt;&lt;extend&gt;&gt;</b> é opcional/condicional. Classes: associação, <b>agregação</b> (losango vazio, partes vivem sem o todo), <b>composição</b> (losango cheio, partes morrem com o todo), generalização, dependência.</li>
</ul>
<h3>Padrões de projeto (GoF)</h3>
<ul>
<li>Criacionais: Singleton, Factory Method, Abstract Factory, Builder, Prototype. Estruturais: Adapter, Facade, Decorator, Composite, Proxy, Bridge, Flyweight. Comportamentais: Observer, Strategy, Command, State, Template Method, Iterator, Chain of Responsibility, Mediator, Memento, Visitor.</li>
</ul>
<h3>Testes</h3>
<ul>
<li>Níveis: unidade → integração → sistema → aceitação. Caixa-preta (partição de equivalência, valor-limite) × caixa-branca (cobertura de comandos, desvios, caminhos; complexidade ciclomática V(G)=E−N+2).</li>
<li>Regressão: reexecutar testes após mudança. Mocks/stubs isolam dependências. <b>APF</b>: ALI, AIE (dados); EE, SE, CE (transações).</li>
</ul>
<p class="pegadinha">Pegadinhas: espiral é guiado a <b>riscos</b>; extend ≠ include; composição exige dependência de ciclo de vida; teste não prova ausência de defeitos.</p>`
  },
  {
    id: "agil", nome: "Metodologias Ágeis e Qualidade", incidencia: 6, peso: 8, dificuldade: 1,
    editais: ["ALEPE 2014", "ALESC 2024", "ALEAM 2025", "ALEMS 2025", "ALEP-PR 2024", "ALESP 2022"],
    teoria: `
<h3>Scrum (Guia 2020)</h3>
<ul>
<li><b>Papéis/responsabilidades</b>: Product Owner (maximiza valor, ordena o Product Backlog), Scrum Master (eficácia do time, remove impedimentos), Developers. Time pequeno (≤10 pessoas), sem sub-times nem hierarquia.</li>
<li><b>Eventos</b>: Sprint (≤1 mês, contêiner), Sprint Planning (≤8h para sprint de 1 mês), Daily Scrum (15 min, para os Developers), Sprint Review (≤4h), Sprint Retrospective (≤3h).</li>
<li><b>Artefatos e compromissos</b>: Product Backlog → <b>Meta do Produto</b>; Sprint Backlog → <b>Meta da Sprint</b>; Incremento → <b>Definição de Pronto</b>.</li>
<li>Só o PO pode cancelar a Sprint (quando a Meta da Sprint fica obsoleta).</li>
</ul>
<h3>XP</h3>
<ul><li>Valores: comunicação, simplicidade, feedback, coragem, respeito. Práticas: programação em par, TDD, integração contínua, refatoração, propriedade coletiva, releases pequenos, ritmo sustentável, cliente presente.</li></ul>
<h3>Kanban</h3>
<ul><li>Visualizar o fluxo, <b>limitar o WIP</b>, gerenciar o fluxo, políticas explícitas, melhoria contínua. Métricas: lead time, cycle time, throughput (vazão).</li></ul>
<h3>TDD / BDD</h3>
<ul><li>TDD: <b>Red → Green → Refactor</b> (escreve teste que falha, código mínimo para passar, refatora). BDD: comportamento em linguagem ubíqua — <i>Dado / Quando / Então</i> (Gherkin).</li></ul>
<h3>Qualidade</h3>
<ul><li>ISO/IEC 25010 (SQuaRE): adequação funcional, eficiência de desempenho, compatibilidade, usabilidade, confiabilidade, segurança, manutenibilidade, portabilidade. CMMI e MPS.BR: níveis de maturidade (MPS.BR: G a A, sendo A o mais alto).</li></ul>
<p class="pegadinha">Pegadinhas: Scrum Master não é gerente do time; Daily não é reunião de status para o PO; a "Definição de Pronto" é compromisso do Incremento; no MPS.BR o nível G é o inicial.</p>`
  },
  {
    id: "redes", nome: "Redes de Computadores", incidencia: 6, peso: 8, dificuldade: 3,
    editais: ["ALEPE 2014", "ALESC 2024", "ALEAM 2025", "ALEMS 2025", "ALEP-PR 2024", "ALESP 2022"],
    teoria: `
<h3>Modelos de referência</h3>
<ul>
<li><b>OSI</b> (7): Física, Enlace, Rede, Transporte, Sessão, Apresentação, Aplicação. <b>TCP/IP</b>: Acesso à rede, Internet, Transporte, Aplicação.</li>
<li>Equipamentos: hub (L1), switch/bridge (L2, endereço MAC), roteador (L3, IP), switch L3 (roteia entre VLANs).</li>
</ul>
<h3>Endereçamento IPv4</h3>
<ul>
<li>/24 = 255.255.255.0 → 256 endereços, 254 hosts. Hosts úteis = 2<sup>(32−prefixo)</sup> − 2. /26 → 62 hosts; /27 → 30; /28 → 14; /30 → 2 (enlaces ponto-a-ponto).</li>
<li>Privados (RFC 1918): 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. NAT traduz privado ↔ público. IPv6: 128 bits, sem broadcast (usa multicast/anycast), NDP substitui ARP.</li>
</ul>
<h3>Transporte</h3>
<ul><li><b>TCP</b>: orientado a conexão (handshake SYN, SYN-ACK, ACK), confiável, controle de fluxo (janela) e de congestionamento. <b>UDP</b>: sem conexão, baixa latência (DNS consultas, VoIP, streaming).</li></ul>
<h3>Portas e serviços (decorar)</h3>
<ul><li>FTP 20/21 · SSH 22 · Telnet 23 · SMTP 25 (587 submissão) · DNS 53 · DHCP 67/68 · HTTP 80 · POP3 110 · IMAP 143 · SNMP 161/162 · LDAP 389 · HTTPS 443 · LDAPS 636 · RDP 3389.</li></ul>
<h3>Roteamento e enlace</h3>
<ul>
<li><b>RIP</b>: vetor de distância, métrica = saltos (máx. 15). <b>OSPF</b>: estado de enlace, algoritmo de Dijkstra, áreas (área 0 = backbone). <b>BGP</b>: vetor de caminho, entre sistemas autônomos (EGP). <b>MPLS</b>: comutação por rótulos.</li>
<li><b>VLAN</b> (802.1Q) segmenta domínios de broadcast; <b>STP</b> (802.1D; RSTP 802.1w) evita loops; <b>802.1X</b> controle de acesso por porta (com RADIUS).</li>
<li>Wi-Fi: 802.11n (Wi-Fi 4), 802.11ac (Wi-Fi 5, 5 GHz), 802.11ax (Wi-Fi 6). Segurança: WPA2 (AES-CCMP), WPA3 (SAE).</li>
</ul>
<p class="pegadinha">Pegadinhas: switch segmenta domínio de colisão, mas não de broadcast (isso é VLAN/roteador); DNS usa UDP e também TCP (transferência de zona e respostas grandes); OSPF não é vetor de distância.</p>`
  },
  {
    id: "seg", nome: "Segurança da Informação", incidencia: 6, peso: 8, dificuldade: 2,
    editais: ["ALESC 2024", "ALEAM 2025", "ALEMS 2025", "ALEP-PR 2024", "ALETO 2023", "ALESP 2022"],
    teoria: `
<h3>Princípios</h3>
<ul><li><b>CID</b>: Confidencialidade, Integridade, Disponibilidade + Autenticidade e Não repúdio (irretratabilidade).</li></ul>
<h3>Criptografia</h3>
<ul>
<li><b>Simétrica</b> (mesma chave; rápida): AES, 3DES, ChaCha20. <b>Assimétrica</b> (par de chaves): RSA, ECC, Diffie-Hellman (troca de chaves).</li>
<li>Para <b>sigilo</b>: cifra-se com a chave <b>pública do destinatário</b>. Para <b>assinatura</b>: cifra-se o hash com a chave <b>privada do remetente</b> → garante autenticidade, integridade e não repúdio (não garante sigilo).</li>
<li><b>Hash</b>: SHA-256/SHA-3 (MD5 e SHA-1 obsoletos); unidirecional, tamanho fixo. HMAC = hash + chave secreta. Certificado digital (X.509) vincula chave pública a titular, assinado por AC (ICP-Brasil).</li>
<li>TLS: handshake usa assimétrica para estabelecer chave de sessão simétrica.</li>
</ul>
<h3>Defesa</h3>
<ul>
<li>Firewall (filtro de pacotes, stateful, de aplicação/NGFW), <b>WAF</b> (camada 7, protege aplicações web), <b>IDS</b> (detecta, passivo) × <b>IPS</b> (bloqueia, em linha), DMZ, proxy, VPN (IPSec, SSL/TLS), NAC, SIEM, EDR.</li>
<li>Zero Trust: "nunca confie, sempre verifique". MFA: dois ou mais fatores de categorias diferentes (sabe, possui, é).</li>
</ul>
<h3>Ameaças</h3>
<ul>
<li>Malware: vírus (precisa de hospedeiro), worm (autopropaga-se pela rede), trojan, ransomware, spyware, rootkit, botnet. Engenharia social, phishing, spear phishing.</li>
<li>Ataques: DoS/DDoS, MITM, SQL injection, XSS, CSRF, força bruta. <b>OWASP Top 10 (2021)</b>: A01 Broken Access Control, A02 Cryptographic Failures, A03 Injection, A04 Insecure Design, A05 Security Misconfiguration...</li>
</ul>
<h3>Normas</h3>
<ul><li><b>ISO/IEC 27001</b>: requisitos do SGSI (certificável). <b>27002</b>: código de prática/controles (versão 2022: 93 controles em 4 temas — organizacionais, pessoas, físicos, tecnológicos). <b>27005</b>: gestão de riscos. ISO 22301: continuidade de negócios.</li></ul>
<p class="pegadinha">Pegadinhas: assinatura digital NÃO dá confidencialidade; IDS não bloqueia; a 27002 não é certificável; backup é controle de disponibilidade/integridade.</p>`
  },
  {
    id: "dev", nome: "Desenvolvimento Web e Linguagens", incidencia: 6, peso: 7, dificuldade: 2,
    editais: ["ALEPE 2014", "ALESC 2024", "ALEAM 2025", "ALEMS 2025", "ALEP-PR 2024", "ALETO 2023"],
    teoria: `
<h3>Java</h3>
<ul>
<li>Compilado para bytecode, executado na JVM. Tipos primitivos × objetos (wrappers, autoboxing). <code>==</code> compara referências; <code>equals()</code> compara conteúdo.</li>
<li>Modificadores: private (classe), default (pacote), protected (pacote + subclasses), public. <code>final</code>: classe não herdável / método não sobrescrevível / variável constante. <code>static</code>: pertence à classe.</li>
<li>Herança simples de classes; múltiplas interfaces. Exceções checadas (Exception) × não checadas (RuntimeException). Coleções: List (ordenada, permite duplicatas), Set (sem duplicatas), Map (chave-valor).</li>
<li>Ecossistema: Spring Boot, JPA/Hibernate (ORM), Maven/Gradle (build), JUnit/Mockito (testes).</li>
</ul>
<h3>JavaScript / TypeScript</h3>
<ul>
<li><code>var</code> (escopo de função, hoisting) × <code>let</code>/<code>const</code> (escopo de bloco). <code>===</code> compara sem coerção de tipo. Promises, <code>async/await</code>, arrow functions (não têm <code>this</code> próprio), destructuring, spread, módulos ES.</li>
<li>TypeScript: superset tipado que transpila para JS; interfaces, generics, tipos união.</li>
</ul>
<h3>PHP e Python</h3>
<ul><li>PHP 8: tipagem de união, <code>match</code>, named arguments, JIT, nullsafe <code>?-></code>. Python: indentação significativa, listas mutáveis × tuplas imutáveis, dicionários, list comprehensions, tipagem dinâmica forte.</li></ul>
<h3>HTML5 / CSS3</h3>
<ul><li>Tags semânticas: header, nav, main, article, section, aside, footer. CSS: especificidade (inline > id > classe/atributo/pseudo-classe > elemento), box model, Flexbox (1D) e Grid (2D), media queries para responsividade.</li></ul>
<h3>HTTP e integração</h3>
<ul>
<li>Métodos: GET (seguro, idempotente), POST (não idempotente), PUT (idempotente, substitui), PATCH (parcial), DELETE (idempotente).</li>
<li>Status: 2xx sucesso (200, 201 Created, 204), 3xx redirecionamento (301, 304), 4xx erro do cliente (400, 401 não autenticado, 403 proibido, 404, 409, 429), 5xx erro do servidor (500, 502, 503).</li>
<li>JSON × XML (XSD valida estrutura; XPath navega; XSLT transforma).</li>
</ul>
<p class="pegadinha">Pegadinhas: 401 = falta autenticação, 403 = autenticado sem permissão; PUT é idempotente, POST não; em Java, String é imutável.</p>`
  },
  {
    id: "arq", nome: "Arquitetura de Software e Integração", incidencia: 5, peso: 6, dificuldade: 3,
    editais: ["ALEPE 2014", "ALESC 2024", "ALEAM 2025", "ALEMS 2025", "ALEP-PR 2024"],
    teoria: `
<h3>Estilos arquiteturais</h3>
<ul>
<li><b>Camadas / multicamadas</b> (apresentação, negócio, dados); <b>cliente-servidor</b>; <b>MVC</b>: Model (dados e regras), View (apresentação), Controller (trata a entrada e coordena).</li>
<li><b>SOA</b>: serviços reutilizáveis com contratos (WSDL), barramento ESB. <b>Microsserviços</b>: serviços pequenos, implantação independente, banco por serviço, comunicação leve (HTTP/REST, mensageria).</li>
<li>Padrões de resiliência: API Gateway, Service Discovery, <b>Circuit Breaker</b>, retry com backoff, bulkhead. Saga para transações distribuídas.</li>
<li>Arquitetura orientada a eventos: produtores/consumidores, filas e tópicos (Kafka, RabbitMQ), desacoplamento temporal.</li>
</ul>
<h3>DDD, Hexagonal e Clean Architecture</h3>
<ul>
<li><b>DDD</b>: linguagem ubíqua, contextos delimitados (bounded contexts), entidades, objetos de valor, agregados (raiz de agregado), repositórios, serviços de domínio.</li>
<li><b>Hexagonal (Portas e Adaptadores)</b>: o núcleo de domínio não depende de infraestrutura; adaptadores implementam portas.</li>
<li><b>Clean Architecture</b> (Uncle Bob): regra da dependência — dependências apontam para dentro (entidades ← casos de uso ← adaptadores ← frameworks).</li>
</ul>
<h3>Web services</h3>
<ul>
<li><b>SOAP</b>: protocolo baseado em XML, envelope/header/body, contrato WSDL, WS-Security; pode usar HTTP, SMTP etc.</li>
<li><b>REST</b> (Fielding): estilo arquitetural com restrições — cliente-servidor, <b>stateless</b>, cache, interface uniforme (recursos identificados por URI, HATEOAS), sistema em camadas, código sob demanda (opcional).</li>
<li>APIs: versionamento (/v1), paginação, idempotência, OpenAPI/Swagger, autenticação OAuth 2.0 / OpenID Connect, JWT.</li>
</ul>
<p class="pegadinha">Pegadinhas: REST não é protocolo; SOAP não se limita a HTTP; em microsserviços, compartilhar banco entre serviços é antipadrão; código sob demanda é a única restrição opcional do REST.</p>`
  },
  {
    id: "so", nome: "Sistemas Operacionais e Infraestrutura", incidencia: 5, peso: 6, dificuldade: 2,
    editais: ["ALEPE 2014", "ALESC 2024", "ALEMS 2025", "ALETO 2023", "ALESP 2022"],
    teoria: `
<h3>Fundamentos</h3>
<ul>
<li>Processo × thread (threads compartilham memória do processo). Estados: novo, pronto, executando, bloqueado, terminado.</li>
<li>Escalonamento: FCFS, SJF (menor tempo médio de espera), Round Robin (quantum), prioridades (risco de <i>starvation</i> → envelhecimento/aging).</li>
<li><b>Deadlock</b> — 4 condições de Coffman: exclusão mútua, posse e espera, não preempção, espera circular.</li>
<li>Memória virtual: paginação (páginas de tamanho fixo, tabela de páginas, TLB), segmentação; <i>thrashing</i>. Substituição: FIFO (anomalia de Belady), LRU, Ótimo.</li>
</ul>
<h3>Linux</h3>
<ul><li>Permissões rwx (r=4, w=2, x=1): <code>chmod 750</code> = dono rwx, grupo r-x, outros ---. Comandos: ls, cd, cp, mv, rm, grep, find, ps, top, kill, chmod, chown, tar, df, du, systemctl. Sistemas de arquivos: ext4, XFS.</li></ul>
<h3>Windows Server</h3>
<ul>
<li><b>Active Directory</b>: domínio, árvore, floresta, UOs; controladores de domínio; <b>GPO</b> aplicada na ordem LSDOU (Local, Site, Domínio, UO — a última prevalece). Grupos de segurança × distribuição; escopos domínio local, global, universal.</li>
<li>NTFS (permissões, cotas, criptografia EFS), ReFS (resiliência). WSUS distribui atualizações. PowerShell para automação. Hyper-V para virtualização.</li>
</ul>
<h3>Armazenamento e continuidade</h3>
<ul>
<li><b>RAID 0</b> (striping, sem redundância), <b>1</b> (espelhamento), <b>5</b> (paridade distribuída, mín. 3 discos, tolera 1 falha), <b>6</b> (dupla paridade, tolera 2), <b>10</b> (espelho + striping).</li>
<li>Backup completo, <b>incremental</b> (desde o último backup de qualquer tipo; restauração = completo + todos os incrementais) e <b>diferencial</b> (desde o último completo; restauração = completo + último diferencial). Regra 3-2-1. RPO (perda de dados tolerável) × RTO (tempo para restabelecer).</li>
<li>Storage: DAS, NAS (arquivo, NFS/SMB), SAN (bloco, Fibre Channel/iSCSI). Virtualização: hipervisor tipo 1 (bare metal: Hyper-V, ESXi, KVM) × tipo 2 (hospedado).</li>
</ul>
<p class="pegadinha">Pegadinhas: RAID não é backup; incremental faz backup mais rápido, mas restauração mais lenta; diferencial cresce até o próximo completo.</p>`
  },
  {
    id: "devops", nome: "DevOps, Contêineres, Git e Nuvem", incidencia: 4, peso: 5, dificuldade: 2,
    editais: ["ALESC 2024", "ALEAM 2025", "ALEMS 2025", "ALEP-PR 2024"],
    teoria: `
<h3>Git</h3>
<ul>
<li>Áreas: diretório de trabalho → <b>staging</b> (<code>git add</code>) → repositório local (<code>git commit</code>) → remoto (<code>git push</code>). <code>git fetch</code> baixa sem integrar; <code>git pull</code> = fetch + merge (ou rebase).</li>
<li><code>merge</code> preserva histórico (commit de merge); <code>rebase</code> reescreve, linearizando. <code>git revert</code> cria commit que desfaz (seguro em branch compartilhado); <code>git reset</code> move o ponteiro (reescreve). <code>git stash</code> guarda alterações temporariamente.</li>
<li>Fluxos: GitFlow (main, develop, feature, release, hotfix), trunk-based. Pull requests e code review.</li>
</ul>
<h3>CI/CD e DevOps</h3>
<ul><li>Integração contínua (build e testes a cada commit); <b>entrega</b> contínua (sempre pronto para produção, deploy com aprovação manual) × <b>implantação</b> contínua (deploy automático). Estratégias: blue/green, canary, rolling. IaC (Terraform, Ansible). DevSecOps: segurança no pipeline (SAST, DAST, SCA). Observabilidade: logs, métricas, traces.</li></ul>
<h3>Contêineres</h3>
<ul>
<li>Contêiner compartilha o kernel do host (mais leve que VM). <b>Imagem</b> (somente leitura, em camadas) → <b>contêiner</b> (instância em execução). Dockerfile: FROM, RUN, COPY, CMD, ENTRYPOINT, EXPOSE. Volumes para persistência.</li>
<li><b>Kubernetes</b>: Pod (menor unidade, 1+ contêineres), Deployment (réplicas, rolling update), Service (endereço estável/balanceamento), Ingress, ConfigMap, Secret, Namespace; control plane (kube-apiserver, etcd, scheduler) e nós (kubelet).</li>
</ul>
<h3>Computação em nuvem (NIST)</h3>
<ul>
<li>Características: autoatendimento sob demanda, amplo acesso à rede, pool de recursos, elasticidade rápida, serviço medido.</li>
<li><b>IaaS</b> (cliente gerencia SO para cima), <b>PaaS</b> (cliente gerencia aplicação e dados), <b>SaaS</b> (software pronto). Implantação: pública, privada, comunitária, híbrida.</li>
</ul>
<p class="pegadinha">Pegadinhas: entrega contínua ≠ implantação contínua; contêiner não traz kernel próprio; git fetch não altera o diretório de trabalho.</p>`
  },
  {
    id: "gov", nome: "Governança e Gestão de TI (ITIL, COBIT, PMBOK)", incidencia: 4, peso: 5, dificuldade: 2,
    editais: ["ALESC 2024", "ALEMS 2025", "ALESP 2022", "ALETO 2023"],
    teoria: `
<h3>COBIT 2019</h3>
<ul>
<li>Separa <b>governança</b> (EDM — Avaliar, Dirigir, Monitorar; responsabilidade do conselho/alta administração) de <b>gestão</b> (APO, BAI, DSS, MEA).</li>
<li>40 objetivos de governança e gestão; 7 componentes do sistema de governança (processos, estruturas organizacionais, princípios/políticas, informação, cultura/ética/comportamento, pessoas/habilidades, serviços/infraestrutura/aplicações); fatores de desenho; cascata de metas; níveis de capacidade 0–5.</li>
</ul>
<h3>ITIL 4</h3>
<ul>
<li><b>Sistema de Valor de Serviço (SVS)</b>: oportunidade/demanda → valor; componentes: princípios orientadores, governança, <b>cadeia de valor de serviço</b>, práticas, melhoria contínua.</li>
<li>Cadeia de valor: Planejar, Melhorar, Engajar, Desenho e transição, Obter/construir, Entregar e suportar.</li>
<li>7 princípios orientadores: foco no valor; começar onde você está; progredir iterativamente com feedback; colaborar e promover visibilidade; pensar e trabalhar holisticamente; manter simples e prático; otimizar e automatizar. 4 dimensões: organizações e pessoas; informação e tecnologia; parceiros e fornecedores; fluxos de valor e processos. 34 práticas.</li>
<li><b>Incidente</b> = interrupção não planejada (restaurar o serviço rápido); <b>problema</b> = causa de incidentes (erro conhecido, contorno); <b>requisição de serviço</b> = pedido do usuário pré-definido; <b>mudança</b>: padrão (pré-autorizada), normal, emergencial.</li>
</ul>
<h3>PMBOK</h3>
<ul>
<li>6ª ed.: 5 grupos de processos (Iniciação, Planejamento, Execução, Monitoramento e Controle, Encerramento) e 10 áreas de conhecimento; 49 processos. Termo de abertura autoriza o projeto (Iniciação).</li>
<li>7ª ed.: 12 princípios e 8 <b>domínios de desempenho</b> (partes interessadas, equipe, abordagem de desenvolvimento e ciclo de vida, planejamento, trabalho do projeto, entrega, medição, incerteza).</li>
<li>Caminho crítico: sequência mais longa, folga total zero. EVM: VA (EV), VP (PV), CR (AC); IDC = VA/CR; IDP = VA/VP (&lt;1 = ruim).</li>
</ul>
<p class="pegadinha">Pegadinhas: EDM é governança, não gestão; ITIL 4 trocou "ciclo de vida" pela cadeia de valor; IDC &gt; 1 = abaixo do orçamento.</p>`
  },
  {
    id: "lgpd", nome: "LGPD, LAI e Contratações de TIC", incidencia: 4, peso: 5, dificuldade: 1,
    editais: ["ALESC 2024", "ALEMS 2025", "ALEPE 2014 (LAI)", "Conhecimentos gerais de todos"],
    teoria: `
<h3>LGPD (Lei 13.709/2018)</h3>
<ul>
<li><b>Dado pessoal</b>: informação relacionada a pessoa natural identificada ou identificável. <b>Sensível</b>: origem racial/étnica, convicção religiosa, opinião política, filiação sindical, saúde, vida sexual, genético, biométrico. <b>Anonimizado</b> não é dado pessoal (salvo reversão).</li>
<li>Agentes: <b>controlador</b> (decide), <b>operador</b> (trata em nome do controlador); <b>encarregado</b> (DPO) é o canal com titulares e ANPD.</li>
<li>Bases legais (art. 7º): consentimento, obrigação legal, <b>execução de políticas públicas pela administração pública</b>, estudos por órgão de pesquisa, contrato, exercício regular de direitos, proteção da vida, tutela da saúde, legítimo interesse, proteção do crédito.</li>
<li>Princípios (art. 6º): finalidade, adequação, necessidade, livre acesso, qualidade, transparência, segurança, prevenção, não discriminação, responsabilização e prestação de contas.</li>
<li>Poder Público (arts. 23–32): tratamento para atender finalidade pública, no interesse público. Incidente de segurança relevante deve ser comunicado à ANPD e ao titular. ANPD aplica sanções (multa até 2% do faturamento, limitada a R$ 50 milhões por infração — multas não se aplicam a órgãos públicos).</li>
</ul>
<h3>LAI (Lei 12.527/2011)</h3>
<ul><li>Publicidade é a regra, sigilo a exceção. Transparência ativa (divulgar sem pedido) e passiva (pedido). Prazo de resposta: até 20 dias, prorrogável por 10. Classificação: ultrassecreta (25 anos), secreta (15), reservada (5).</li></ul>
<h3>Contratações de TIC (Lei 14.133/2021)</h3>
<ul>
<li>Fases: preparatória (ETP — estudo técnico preliminar, mapa de riscos, termo de referência), divulgação do edital, propostas e lances, julgamento, habilitação, recursal, homologação.</li>
<li>Modalidades: pregão, concorrência, concurso, leilão, <b>diálogo competitivo</b> (novidade). Critérios: menor preço, maior desconto, melhor técnica ou conteúdo artístico, técnica e preço, maior lance, maior retorno econômico.</li>
<li>Bens e serviços comuns → pregão. Fiscal e gestor de contrato acompanham a execução.</li>
</ul>
<p class="pegadinha">Pegadinhas: o Poder Público não depende de consentimento para executar políticas públicas; o operador não decide finalidade; diálogo competitivo não existia na Lei 8.666.</p>`
  },
  {
    id: "bi", nome: "Dados Analíticos: DW, OLAP, ETL e Ciência de Dados", incidencia: 4, peso: 4, dificuldade: 2,
    editais: ["ALEMS 2025", "ALEP-PR 2024", "ALESP 2022", "ALESC 2024"],
    teoria: `
<h3>Data Warehouse (Inmon × Kimball)</h3>
<ul>
<li>Inmon: DW orientado a assunto, integrado, <b>não volátil</b> e variante no tempo; abordagem top-down (DW corporativo normalizado → data marts). Kimball: bottom-up, modelagem dimensional, data marts conformados (barramento).</li>
<li><b>Esquema estrela</b>: tabela fato central + dimensões desnormalizadas. <b>Floco de neve</b>: dimensões normalizadas. Fato guarda métricas (aditivas, semiaditivas, não aditivas) e chaves das dimensões; granularidade define o nível de detalhe.</li>
<li>Dimensões de mudança lenta (SCD): tipo 1 sobrescreve; tipo 2 cria nova linha (preserva histórico); tipo 3 adiciona coluna.</li>
</ul>
<h3>OLAP</h3>
<ul><li>Operações: <b>drill-down</b> (mais detalhe), <b>roll-up</b> (agrega), <b>slice</b> (fixa uma dimensão), <b>dice</b> (subcubo com vários filtros), <b>pivot</b> (rotaciona). ROLAP (relacional), MOLAP (multidimensional), HOLAP (híbrido).</li></ul>
<h3>Integração</h3>
<ul><li>ETL: transformação antes da carga (staging). ELT: carrega bruto e transforma no destino (comum em data lakes/nuvem). Data lake guarda dados brutos de qualquer formato (schema-on-read); lakehouse combina lake + recursos de DW.</li></ul>
<h3>Ciência de dados e IA</h3>
<ul><li>Aprendizado supervisionado (classificação, regressão), não supervisionado (agrupamento/clustering, regras de associação), por reforço. Overfitting: modelo decora o treino; mitigação com validação cruzada e regularização. Métricas: acurácia, precisão, recall (revocação), F1.</li></ul>
<p class="pegadinha">Pegadinhas: DW é não volátil (não sofre update transacional); slice fixa UMA dimensão; k-means é não supervisionado.</p>`
  },
  {
    id: "bpm", nome: "Processos de Negócio (BPM/BPMN)", incidencia: 3, peso: 3, dificuldade: 1,
    editais: ["ALEPE 2014", "ALEAM 2025", "ALESP 2022"],
    teoria: `
<h3>BPM</h3>
<ul><li>Ciclo de vida (CBOK): planejamento, análise (AS-IS), desenho (TO-BE), implementação, monitoramento e controle, refinamento. BPMS automatiza e executa processos modelados.</li></ul>
<h3>BPMN 2.0</h3>
<ul>
<li><b>Objetos de fluxo</b>: eventos (círculos: início fino, intermediário duplo, fim grosso), atividades (retângulos arredondados: tarefa, subprocesso), gateways (losangos).</li>
<li>Gateways: <b>exclusivo (XOR, "X")</b> — exatamente um caminho; <b>paralelo (AND, "+")</b> — todos os caminhos, sincroniza na junção; <b>inclusivo (OR, "O")</b> — um ou mais; baseado em eventos.</li>
<li><b>Fluxo de sequência</b> (linha cheia) ocorre dentro de um pool; <b>fluxo de mensagem</b> (linha tracejada) liga pools diferentes. Pools = participantes; raias (lanes) = papéis dentro do participante.</li>
<li>Artefatos: objeto de dados, grupo, anotação (associação pontilhada).</li>
</ul>
<p class="pegadinha">Pegadinhas: fluxo de sequência não cruza a fronteira do pool; gateway paralelo não avalia condições.</p>`
  },
  {
    id: "alg", nome: "Algoritmos e Estruturas de Dados", incidencia: 2, peso: 3, dificuldade: 3,
    editais: ["ALEPE 2014", "ALESC 2024"],
    teoria: `
<h3>Estruturas</h3>
<ul>
<li><b>Pilha</b> (LIFO: push/pop), <b>fila</b> (FIFO: enqueue/dequeue), lista encadeada (inserção O(1) conhecida a posição; acesso O(n)), vetor (acesso O(1)).</li>
<li><b>Árvore binária de busca</b>: esquerda &lt; nó &lt; direita; busca O(log n) se balanceada (AVL, rubro-negra), O(n) no pior caso. Percursos: pré-ordem (R-E-D), em ordem (E-R-D, dá a sequência ordenada na BST), pós-ordem (E-D-R).</li>
<li><b>Heap</b>: árvore completa; base de filas de prioridade. <b>Tabela hash</b>: acesso médio O(1); colisões por encadeamento ou endereçamento aberto.</li>
<li>Grafos: BFS (fila, menor caminho em arestas não ponderadas), DFS (pilha/recursão), Dijkstra (pesos não negativos).</li>
</ul>
<h3>Complexidade e ordenação</h3>
<ul>
<li>O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(2ⁿ).</li>
<li>Bubble, insertion e selection: O(n²) (insertion é O(n) com entrada já ordenada). <b>Merge sort</b>: O(n log n) sempre, estável, usa memória extra. <b>Quick sort</b>: O(n log n) médio, O(n²) pior caso. Heap sort: O(n log n), não estável. Busca binária: O(log n), exige vetor ordenado.</li>
</ul>
<p class="pegadinha">Pegadinhas: o percurso em ordem da BST sai ordenado; quick sort tem pior caso quadrático; busca binária exige ordenação prévia.</p>`
  },
  {
    id: "aces", nome: "Acessibilidade, Usabilidade e Governo Digital", incidencia: 3, peso: 2, dificuldade: 1,
    editais: ["ALEP-PR 2024", "ALEMS 2025", "ALESC 2024"],
    teoria: `
<h3>WCAG 2.x</h3>
<ul>
<li>Quatro princípios <b>POUR</b>: Perceptível, Operável, Compreensível, Robusto. Níveis de conformidade A, AA, AAA (AA é a meta usual).</li>
<li>Exemplos: texto alternativo em imagens (perceptível); toda funcionalidade via teclado (operável); contraste mínimo 4.5:1 para texto normal no AA; rótulos em formulários; HTML válido e ARIA corretamente usado (robusto).</li>
</ul>
<h3>eMAG e normas brasileiras</h3>
<ul><li>eMAG (Modelo de Acessibilidade em Governo Eletrônico) adapta a WCAG ao governo brasileiro; recomendações em seções: marcação, comportamento, conteúdo/informação, apresentação/design, multimídia, formulário. Lei Brasileira de Inclusão (13.146/2015) torna obrigatória a acessibilidade em sítios públicos. ABNT NBR 17225:2025 trata de acessibilidade em conteúdo web.</li></ul>
<h3>Usabilidade</h3>
<ul><li>10 heurísticas de Nielsen: visibilidade do status do sistema; correspondência com o mundo real; controle e liberdade do usuário; consistência e padrões; prevenção de erros; reconhecer em vez de lembrar; flexibilidade e eficiência; estética minimalista; ajudar a reconhecer, diagnosticar e recuperar erros; ajuda e documentação. ISO 9241-11: eficácia, eficiência e satisfação.</li></ul>
<p class="pegadinha">Pegadinhas: a conformidade AAA não é exigida de forma geral; acessibilidade não se resume a leitor de tela.</p>`
  }
];
