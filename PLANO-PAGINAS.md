# Plano de páginas por objetivo

Regra do usuário: **todo item oficial do PDF é mencionado** em alguma página, e os **assuntos grandes têm página própria**. Os pequenos podem ser agrupados (como em "controles"). Ao terminar uma página, ligue-a aos itens no `src/data/objetivos.mjs` (campo `p`).

Critério para "grande": tem muitos subitens, é cobrado com frequência em provas ou exige explicação em várias etapas (definição, funcionamento, comparação). Os pequenos entram numa página-irmã, com seção própria e título na tabela de conteúdo.

Os objetivos dos domínios 3, 4 e 5 serão planejados quando forem abertos. Domínio 1 já escrito: ver `COBERTURA.md`.

## Temas transversais: aparecem em mais de um ponto, então ganham mais detalhe

Regra do usuário: **se um assunto se repete em mais de uma parte do sumário, aumentar o nível de detalhamento.** Cada tema abaixo tem uma **página-mãe detalhada** (a mais adequada ao tema), e os outros pontos do sumário **ligam a ela** e acrescentam só o ângulo próprio do objetivo.

| Tema | Onde aparece | Página-mãe (detalhada) |
|---|---|---|
| **Zero Trust** | 1.1 (princípios), 3.2 (arquitetura) | Já existe (1.1); aprofundar no 3.2 com plano de controle e de dados |
| **Menor privilégio** | 1.1, 2.5 (escalada), 3.2 (contas e acúmulo de privilégios), 4.5 (just-in-time) | Já existe (1.1); aprofundar no 4.5 |
| **Hash** | 1.3, 2.5 (indicador), 3.3, 4.8 (integridade de arquivos) | Já existe (1.3); os demais ligam a ela |
| **Criptografia, ofuscação, mascaramento e tokenização** | 1.3, 3.3 (métodos de proteger dados), 5.1 (padrão de criptografia) | 1.3 já escrito; 3.3 compara os métodos |
| **VPN e acesso remoto** | 2.3, 3.2, 4.x | Página própria no 3.2 |
| **Phishing e engenharia social** | 2.2 (atores), 2.3 (vetores por mensagem), 2.5 (ataques), 5.6 (treinamento) | Página própria no 2.5, com todas as variações |
| **Personificação (*impersonation*)** | 2.3, 2.5 | Dentro da página de engenharia social |
| **Pontuação e priorização de vulnerabilidades** | 2.1, 4.3 | Página própria no 2.1; o 4.3 liga a ela |
| **Risco: probabilidade e impacto** | 2.1, 5.2 | Página própria no 5.2; o 2.1 já a antecipa |
| **DLP** | 3.3, 4.1, 4.4 | Página própria no 4.1 |
| **Antivírus, EDR e XDR** | 4.1, 4.4 | Página própria no 4.1 |
| **SIEM e logs** | 4.4, 4.8 | Página própria no 4.4 |
| **Teste de intrusão** | 4.3, 5.3, 5.5 | Página própria no 5.5 |
| **Backup, recuperação de desastres e continuidade** | 3.4, 5.1 (planos) | Página própria no 3.4 |
| **Autenticação multifator** | 2.5 (contorno), 4.5 | Página própria no 4.5 |
| **Credenciais e senhas** | 2.4, 2.5, 4.5 | Página própria no 4.5 |
| **Dispositivos móveis** | 2.3, 2.4, 4.1 (MDM) | Página própria no 4.1 |
| **Virtualização** | 2.4, 3.4 | Página própria no 3.4 |
| **TI paralela (*shadow IT*)** | 2.2 (ator acidental), 2.4 | Dentro da página de vulnerabilidades do 2.4 |
| **Risco de terceiros e cadeia de suprimentos** | 2.3, 5.3 | Página própria no 5.3 |
| **Infraestrutura como código** | 1.2, 3.1, 4.6 | Já tratada no 1.2; aprofundar no 3.1 |
| **Segmentação** | 3.1, 3.2 (zonas), 4.1 | Página própria no 3.1 |
| **Classificação de dados** | 3.1, 3.3, 5.1 | Página própria no 3.3 |
| **Retenção de dados** | 3.3, 3.4, 5.1, 5.4 | Dentro da página de ciclo de vida dos dados (3.3) |
| **Playbooks, runbooks e POPs** | 1.2, 4.6, 4.7, 5.1 | Página própria no 4.7 |
| **Produtos legados e sem suporte** | 1.2, 2.4 | Já tratado no 1.2; aprofundar no 2.4 |
| **Listas de permissão e de bloqueio** | 1.2, 4.1 | Já tratadas no 1.2; aprofundar no 4.1 |
| **Privacidade** | 2.6, 5.1, 5.4 | Página própria no 5.4 |

Ao escrever a página-mãe, **cubra a profundidade completa** (definição, funcionamento, comparação, pegadinhas, teste). Nos demais pontos, use uma seção curta com o ângulo do objetivo e um link para a página-mãe. No `src/data/objetivos.mjs`, todos os itens repetidos apontam para a mesma página.

## Domínio 1 (escrito): pontos a rever

- **PKI e certificados** é a página mais densa do 1.3 (10 itens oficiais). Candidata a dividir em: (a) PKI e autoridades certificadoras, (b) tipos de certificado e CSR, (c) revogação (CRL e OCSP) e ciclo de vida.
- Os demais seguem a regra: Zero Trust, AAA, menor privilégio e defesa em profundidade têm página própria, e categorias e tipos de controle ficam agrupados.

## Domínio 2: Ameaças, Vulnerabilidades e Ataques

| Objetivo | Páginas planejadas | Itens cobertos |
|---|---|---|
| **2.1** | 1. Ameaças: probabilidade, impacto, feeds, fontes de inteligência e ciclo de vida | Threats (5 itens) |
| | 2. Vulnerabilidades: pontuação (CVSS), CVE, priorização e tipos | Vulnerabilities (4 itens) |
| **2.2** | 3. Atores de ameaça e seus atributos | 8 atores, 3 atributos |
| | 4. Motivações | 12 motivações |
| **2.3** | 5. Vetores por mensagem, imagem e anexo, mais APT | APT, message, image, attachment |
| | 6. Vetores por navegador, rede, acesso remoto e endpoint | browser, network, remote access, endpoint |
| | 7. Cadeia de suprimentos, mídia externa, humano, IoT, OT, físico e sinal | os 7 grupos restantes |
| **2.4** | 8. Vulnerabilidades de produtos, sistemas, aplicações, código, SO e virtualização | primeiros 10 grupos |
| | 9. Vulnerabilidades de credenciais, dispositivos, TI paralela, configuração e exposição pública | grupos restantes |
| **2.5** | 10. Ataques de malware | 10 itens |
| | 11. Ataques físicos e de rede | 4 + 8 itens |
| | 12. Engenharia social, phishing e suas variações (página-mãe do tema) | 8 itens |
| | 13. Indicadores de comprometimento | 12 itens |
| | 14. Ataques a aplicações e a credenciais | 6 + 5 itens |
| **2.6** | 15. Ameaças e vulnerabilidades da inteligência artificial | 13 itens |

Ordem de escrita (didática): 2.2 (quem ataca e por quê), 2.1 (como medir), 2.3 e 2.4 (por onde entram), 2.5 (o que se observa) e 2.6.

## Domínio 3 — Arquitetura de segurança (16 páginas)

| Obj. | Página (`arquitetura/`) | Cobre |
|---|---|---|
| 3.1 | `modelos-nuvem` | Nuvem, serverless, multicloud, modelos de implantação (privada, pública, híbrida, comunitária), responsabilidade compartilhada |
| 3.1 | `iac-microsservicos-ot` | IaC, microsserviços, OT, on-premises, rede isolada (*air-gapped*) |
| 3.1 | `segmentacao` | Segmentação lógica e física |
| 3.1 | `consideracoes-tecnicas-negocio` | Disponibilidade, resiliência, proprietário × aberto, usabilidade, computação, energia, recuperação; soberania, classificação, custo, propriedade, ambiente, escala, risco |
| 3.2 | `infraestrutura-zonas` | Posicionamento de dispositivos, zonas de segurança, superfície de ataque, diversidade, modos de falha |
| 3.2 | `zero-trust-arquitetura` | Zero Trust na prática (liga a `fundamentos/zero-trust`, página-mãe) |
| 3.2 | `comunicacao-acesso-seguro` | VPN, acesso remoto, túnel, mensagens E2E, gestão fora de banda, transferência de arquivos, SSE |
| 3.2 | `gestao-identidade` | gMSA, contas de menor privilégio, *privilege creep* |
| 3.3 | `dados-tipos-estados-classificacao` | Estruturado × não estruturado, estados, classificações |
| 3.3 | `dados-metodos-protecao` | Mascaramento, hash, filtragem, tokenização, criptografia, transposição, desidentificação, ofuscação |
| 3.3 | `dados-papeis-manuseio` | Papéis, marcação, geofencing, localização |
| 3.3 | `dados-ciclo-vida-conformidade` | Ciclo de vida e tipos de dado regulados |
| 3.4 | `resiliencia-sites-redundancia` | Sites quente/morno/frio, diversidade de plataforma, redundância, energia, armazenamento |
| 3.4 | `resiliencia-backups` | Retenção, imutabilidade, escopo, teste de restauração |
| 3.4 | `resiliencia-testes-dr-bc` | Failover, simulação, DR, BC, planejamento de capacidade |
| 3.4 | `resiliencia-metricas` | RTO, RPO, MTTR, MTBF |

Temas repetidos (página-mãe já existe ou fica em um só lugar): Zero Trust (`fundamentos/zero-trust`), hash e criptografia (`fundamentos/cripto-*`), menor privilégio (`fundamentos/menor-privilegio`), classificação de dados (3.3, citada em 3.1).

## Domínio 4 — Operações de segurança (≈ 22 páginas, `operacoes/`)

Regra deste domínio: cada objetivo é publicado ao ficar pronto; links só para páginas já existentes ou da mesma seção (referências futuras ficam em texto, sem link).

| Obj. | Página | Cobre |
|---|---|---|
| 4.1 | `controles-acesso-hardening-sandbox` | Segmentação (liga ao 3.1), controles de acesso, hardening, sandboxing |
| 4.1 | `controles-engano-monitoramento` | Honeypot, honeynet, honeyfile, honeytoken, conta canário; monitoramento e alertas |
| 4.1 | `controles-ids-firewall-filtro` | NIDS/NIPS, HIDS/HIPS, WIPS, firewalls (WAF, UTM, L4/L7, regras), filtro de conteúdo, DLP |
| 4.1 | `controles-endpoint-nac-mdm` | MDM, controle de aplicações, EDR/XDR, antivírus, NAC (802.1X, portal cativo, postura) |
| 4.1 | `controles-aplicacao-email-so` | Repositórios, secrets scanning, segurança de aplicações, e-mail (SPF, DKIM, DMARC, BIMI), SO (GPO, SELinux) |
| 4.2 | `ativos-ciclo-de-vida` | Ciclo de vida do ativo (planejamento a descarte) |
| 4.3 | `vulnerabilidades-identificacao-priorizacao` | Varredura, IPAM, CSPM, revisão de código, severidade, relatório de pentest |
| 4.3 | `vulnerabilidades-remediacao-relatorio` | Correção, verificação, relatórios internos e externos, bug bounty, divulgação responsável |
| 4.4 | `monitoramento-atividades` | Recursos monitorados, agregação, alertas, arquivamento, ajuste de alertas |
| 4.4 | `monitoramento-ferramentas-protocolos` | SIEM, agentes, benchmarks, NetFlow, SNMP, syslog, SCAP, espelhamento de porta |
| 4.5 | `iam-provisionamento-contas` | Provisionamento, comprovação de identidade, tipos de conta |
| 4.5 | `iam-autenticacao-mfa-senhas` | Fatores, MFA, senhas, passkey, gerenciadores |
| 4.5 | `iam-federacao-sso` | Federação, SSO, SAML, LDAP, OAuth |
| 4.5 | `iam-modelos-acesso-revisao` | RBAC, DAC, MAC, regras, tempo, JIT; gestão e revisão de acesso |
| 4.6 | `automacao-orquestracao` | Casos de uso, considerações, IA, SecOps, CI/CD |
| 4.7 | `incidentes-preparacao-deteccao` | Preparação e identificação |
| 4.7 | `incidentes-contencao-recuperacao-pos` | Investigação, contenção, erradicação, notificação, pós-incidente |
| 4.8 | `investigacao-logs-fontes` | Tipos de log e rastros, fontes de dados, análise de logs |
| 4.8 | `investigacao-forense-evidencias` | Integridade, imagem de sistema, dump de memória, cadeia de custódia, partes interessadas |
