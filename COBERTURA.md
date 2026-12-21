# COBERTURA — Matriz de cobertura dos objetivos da Security+ SY0-801

Fonte de verdade: PDF **Exam Objectives 2.0** (CompTIA). Conferência cruzada: sumário e dicas de prova do Study Guide da Dion Training (apenas como referência; texto do site é próprio).
Regra do projeto: **nenhum tópico dos objetivos fica sem página**. Atualizar esta matriz ao concluir cada tema.

Legenda: ✅ coberto · 🟡 coberto em parte (lacuna descrita) · ⬜ sem página

Última conferência: 20/12/2026 (objetivos 1.1, 1.2 e 1.3). Os objetivos 2.1 a 5.6 ainda não foram cruzados.

## 1.1 Conceitos e controles de segurança

### Tópicos do PDF da CompTIA

| Tópico oficial | Página | Situação |
|---|---|---|
| Defesa em profundidade | defesa-em-profundidade | ✅ |
| CID | cia | ✅ |
| AAA | aaa | ✅ |
| Não repúdio | nao-repudio | ✅ |
| Princípios de Zero Trust | zero-trust | ✅ |
| Menor privilégio | menor-privilegio | ✅ |
| Categorias de controle (4) | controles | ✅ |
| Tipos de controle (6) | controles | ✅ |

### Lacunas de profundidade apontadas pelo guia da Dion

Todas preenchidas em 20/12/2026.

| Lacuna | Onde entra | Situação |
|---|---|---|
| Modelos de controle de acesso: DAC, MAC, RBAC, ABAC e baseado em regras | aaa (autorização) | ✅ |
| Contabilização: trilha de auditoria, finalidades (conformidade, forense, responsabilização) e ferramentas (syslog, analisadores de rede, EDR, SIEM) | aaa (contabilização) | ✅ |
| Menor privilégio na prática: RBAC, acesso *just-in-time*, privilégio permanente, revisão periódica de acessos | menor-privilegio | ✅ |
| Menor privilégio: benefícios (limitar o raio de impacto, reduzir ameaça interna e superfície de ataque, conformidade) | menor-privilegio | ✅ |
| Defesa em profundidade: as sete camadas (perímetro, rede, endpoint, aplicação, dados, identidade, humana) | defesa-em-profundidade | ✅ |
| Zero Trust: identidade adaptativa, redução do escopo da ameaça, controle por política, zonas seguras | zero-trust | ✅ |
| Superfície de ataque (conceito base) | o-que-e-seguranca-da-informacao | ✅ |
| Tipo de controle "mitigador" aparece no guia, **mas não consta no PDF da CompTIA** (6 tipos). Tratar como complemento e conferir se a página já avisa | controles | ✅ |

## 1.2 Impacto do gerenciamento de mudanças

### Tópicos do PDF da CompTIA

| Tópico oficial | Página | Situação |
|---|---|---|
| Aprovação (CAB), proprietário, partes interessadas, POPs | mudancas-visao-geral, mudancas-processo | ✅ |
| Análise de impacto, resultados de teste, plano de retorno, *fail forward*, janela de manutenção | mudancas-processo | ✅ |
| Listas de permissão e negação, indisponibilidade, reinícios, legado, dependências | mudancas-implicacoes-tecnicas | ✅ |
| Atividades restritas | mudancas-implicacoes-tecnicas | ✅ corrigido em 20/12/2026 |
| Atualizar diagramas, políticas e procedimentos; controle de versão | mudancas-documentacao | ✅ |

### Lacunas e correções apontadas pelo guia da Dion

Todas preenchidas em 20/12/2026, exceto os estudos de caso, que dependem de fonte primária.

| Item | Onde entra | Situação |
|---|---|---|
| **Atividades restritas**: o guia define como operações sinalizadas pelo impacto na saúde, segurança ou conformidade (ex.: tirar um controlador de domínio do ar, reiniciar banco crítico, alterar regra de firewall em produção, mexer em sistemas PCI DSS), que exigem aprovações extras. Nossa página trata do **congelamento de mudanças**. Reescrever com a definição do guia e manter o congelamento como exemplo | mudancas-implicacoes-tecnicas | ✅ |
| Tipos de mudança: padrão, normal e emergencial; **ECAB** (CAB de emergência) | mudancas-visao-geral | ✅ |
| Quatro tipos de partes interessadas (técnicas, de negócio, usuários finais, executivos) | mudancas-visao-geral | ✅ |
| Dimensões da análise de impacto: técnica, operacional, segurança, conformidade, financeira | mudancas-processo | ✅ |
| Mapeamento de dependências (CMDB, ferramentas de monitoramento de aplicações) | mudancas-implicacoes-tecnicas | ✅ |
| Ambientes de teste: desenvolvimento → QA → homologação (*staging*) → produção | mudancas-processo | ✅ |
| Tipos de teste: funcional, regressão, desempenho, segurança, aceitação do usuário (UAT) | mudancas-processo | ✅ |
| Mecanismos de retorno: snapshot/backup, versão anterior na gestão de configuração, imagem anterior, desvio de tráfego, *feature flag* | mudancas-processo | ✅ |
| Padrões de implantação para reduzir indisponibilidade: *rolling*, *blue-green*, *canary* | mudancas-processo | ✅ |
| Critérios do plano de retorno: passos em ordem, quando acionar, tempo máximo, verificação, quem autoriza | mudancas-processo | ✅ |
| Reinício de serviço × reinício de aplicação: ordem correta dos componentes e verificações de saúde | mudancas-implicacoes-tecnicas | ✅ |
| Estudos de caso públicos: queda da CrowdStrike (19/07/2024) e da Fastly (2021). **Verificar em fonte primária antes de citar** | mudancas-processo | ⬜ |
| Infraestrutura como código, GitOps, solicitações de mesclagem como aprovação, trilha de auditoria (SOC 2, ISO 27001, PCI DSS) | mudancas-documentacao | ✅ |
| Diagramas como código; lições aprendidas após a mudança | mudancas-documentacao | ✅ |

## 1.3 Soluções criptográficas

Conferido item a item com o texto oficial do PDF *Exam Objectives 2.0* (20/12/2026). A tabela segue os itens da CompTIA; a da Dion fica como apoio.

| Item oficial | Onde está | Situação |
|---|---|---|
| PKI: chave pública, chave privada | [Fundamentos](src/content/docs/fundamentos/cripto-fundamentos.mdx) | ✅ |
| PKI: custódia de chaves (*key escrow*) | [Gestão de chaves](src/content/docs/fundamentos/cripto-gestao-chaves.mdx) | ✅ |
| Certificados: autoridades certificadoras | [PKI e certificados](src/content/docs/fundamentos/cripto-pki-certificados.mdx) | ✅ |
| Certificados: CRL e OCSP | PKI e certificados | ✅ |
| Certificados: autoassinado, de terceiros, raiz de confiança, curinga | PKI e certificados | ✅ |
| Certificados: geração de CSR | PKI e certificados | ✅ |
| Criptografia: protocolos | [Níveis e transporte](src/content/docs/fundamentos/cripto-niveis-transporte.mdx) | ✅ |
| Criptografia: simétrica e assimétrica | Fundamentos | ✅ |
| Criptografia: nível (disco, partição, arquivo, volume, banco, registro) | Níveis e transporte | ✅ |
| Criptografia: transporte/comunicação | Níveis e transporte | ✅ |
| Criptografia: troca de chaves | [Algoritmos e tamanho de chave](src/content/docs/fundamentos/cripto-algoritmos-chaves.mdx) | ✅ |
| Criptografia: algoritmos e tamanho de chave | Algoritmos e tamanho de chave | ✅ |
| Assinaturas digitais | [Assinatura digital](src/content/docs/fundamentos/cripto-assinatura-digital.mdx) | ✅ |
| *Salting* | [Hash, salting e ofuscação](src/content/docs/fundamentos/cripto-hash-salting-ofuscacao.mdx) | ✅ |
| Ferramentas (*Tools*) | Gestão de chaves (TPM, HSM, KMS, *secure enclave*, segundo a Dion) | ✅ |
| Ofuscação | Hash, salting e ofuscação | ✅ |
| Algoritmos de hash | Hash, salting e ofuscação | ✅ |

Observação: o PDF não detalha "Tools" nem "Obfuscation". Os subitens vêm do guia da Dion e de materiais do SY0-701, e as páginas indicam isso.

Conferência com o **guia de estudo da Dion**: os 14 tópicos do 1.3 (soluções criptográficas, simétrica × assimétrica, algoritmos, níveis, hash e salting, PKI, autoridades, certificados, ciclo de vida, assinaturas, gestão de chaves, transporte, ferramentas e ofuscação) foram lidos e comparados com as páginas em 20/12/2026. Lacunas pequenas foram fechadas (técnicas de ofuscação de código, ACME, uma ida e volta no TLS 1.3, Ed25519 no SSH). Os textos do guia não foram copiados.

Tópicos da Dion sem item oficial próprio, tratados como complemento: ciclo de vida do certificado, ICP-Brasil, MD5/SHA-1 obsoletos, ameaça quântica, mascaramento e tokenização.

## Domínios 4 e 5

Domínio 4 em andamento (abaixo); domínio 5 pendente de cruzamento. O índice `indice-topicos-dion.tsv` (fora do repositório) lista 299 tópicos, com destaque para 4.1 (19 tópicos).

## Domínio 2 (concluído)

Conferência dupla: bullets do PDF oficial e seção do guia da Dion (atores de ameaça, ciclo de vida, CVE/NVD/CVSS).

| Objetivo | Item oficial | Página | Status |
|---|---|---|---|
| 2.1 | Threats: feeds, likelihood, impact, intelligence sources, life cycle | `ameacas/ameacas-probabilidade-inteligencia` | ✅ |
| 2.1 | Vulnerabilities: scoring (CVSS), prioritization, types (visão geral), CVE | `ameacas/vulnerabilidades-pontuacao` | ✅ (tipos detalhados no 2.4) |
| 2.2 | Threat actors (8) e Attributes of actors (3) | `ameacas/atores-de-ameaca` | ✅ |
| 2.2 | Motivations (12) | `ameacas/motivacoes` | ✅ |
| 2.3 | APT | `ameacas/atores-de-ameaca` (seção Estado) | ✅ |
| 2.3 | Message-based (5), Image-based (3), Attachment-based (3) | `ameacas/vetores-mensagem-imagem-anexo` | ✅ |
| 2.3 | Browser-based (5), Network-based (3), Remote access (3), Endpoint-based (7) | `ameacas/vetores-navegador-rede-acesso-endpoint` | ✅ |
| 2.3 | Supply chain-based (4), External media (USB), Human-based (5) | `ameacas/vetores-cadeia-midia-humano` | ✅ |
| 2.3 | IoT (3), OT, Physical (3), Signal-based (3) | `ameacas/vetores-iot-ot-fisico-sinal` | ✅ |
| 2.4 | Unsupported, Unpatched, Obsolete, Unmanaged, Rogue devices, Shadow IT; Ports and services, Misconfiguration, Public repositories, Public object storage | `ameacas/vulnerabilidades-sistemas-configuracao` | ✅ |
| 2.4 | Applications (race conditions TOC/TOU, malicious update), Code (hardcoded secrets, unsafe exception handling), OS-based, Virtualization, Zero-day | `ameacas/vulnerabilidades-aplicacao-codigo-so` | ✅ |
| 2.4 | Cryptographic vulnerabilities, Unmanaged/stale credentials, Identity providers | `ameacas/vulnerabilidades-cripto-credenciais-identidade` | ✅ |
| 2.4 | Wireless and low-powered communications, Mobile devices, LLMs | `ameacas/vulnerabilidades-semfio-movel-llm` | ✅ |
| 2.5 | Malware attacks (10) | `ameacas/ataques-malware` | ✅ |
| 2.5 | Social engineering attacks (8) | `ameacas/ataques-engenharia-social` | ✅ |
| 2.5 | Physical attacks (4), Network attacks (8) | `ameacas/ataques-fisicos-e-rede` | ✅ |
| 2.5 | Indicators of compromise (12) | `ameacas/ataques-indicadores-comprometimento` | ✅ |
| 2.5 | Application attacks (6), Credential attacks (5) | `ameacas/ataques-aplicacao-credenciais` | ✅ |
| 2.6 | Poisoning, Model manipulation, Prompt injection, Jailbreaking, Evasion, Session hijacking, Code execution | `ameacas/ia-ataques-ao-modelo` | ✅ |
| 2.6 | Data loss, Privacy, Bias, Explainability, Hallucinations, Ethical considerations | `ameacas/ia-riscos-de-uso` | ✅ |

Divergências a registrar: o guia numera os atores como 2.1 e o PDF os coloca no 2.2 (vale o PDF); a Cyber Kill Chain original tem 7 etapas e o guia a resume em 5.

## Domínio 3 (concluído)

Conferência dupla: bullets do PDF oficial e seções do guia da Dion (lidas por inteiro, não só os pontos-chave). Os temas repetidos têm página-mãe: Zero Trust (`fundamentos/zero-trust`), criptografia e hash (`fundamentos/cripto-*`), menor privilégio (`fundamentos/menor-privilegio`).

| Objetivo | Item oficial | Página | Status |
|---|---|---|---|
| 3.1 | Cloud (Serverless, Multicloud, modelos de implantação), On-premises; Responsibility | `arquitetura/modelos-nuvem` | ✅ |
| 3.1 | IaC, OT, Air-gapped, Microservices | `arquitetura/iac-microsservicos-ot` | ✅ |
| 3.1 | Logical segmentation, Physical segmentation | `arquitetura/segmentacao` | ✅ |
| 3.1 | Technical considerations (8) e Business considerations (7) | `arquitetura/consideracoes-tecnicas-negocio` | ✅ |
| 3.2 | Device placement, Security zones, Attack surface, Diversity, Failure modes | `arquitetura/infraestrutura-zonas` | ✅ |
| 3.2 | Zero Trust architecture (autenticação, dispositivos, acesso por aplicação) | `arquitetura/zero-trust-arquitetura` | ✅ |
| 3.2 | VPN, Remote access, Tunneling, User management, E2EE messaging, OOB, File transfer, SSE | `arquitetura/comunicacao-acesso-seguro` | ✅ |
| 3.2 | gMSAs, Least privilege access accounts, Privilege creep | `arquitetura/gestao-identidade` | ✅ |
| 3.3 | Data types, Data states, Data classifications (7) | `arquitetura/dados-tipos-estados-classificacao` | ✅ |
| 3.3 | Methods used to secure data (8) | `arquitetura/dados-metodos-protecao` | ✅ |
| 3.3 | Data protection roles (6), Data handling (5) | `arquitetura/dados-papeis-manuseio` | ✅ |
| 3.3 | Data management life cycle (5), Data compliance | `arquitetura/dados-ciclo-vida-conformidade` | ✅ |
| 3.4 | Site considerations, Platform diversity, Redundancy strategies, Power, Storage | `arquitetura/resiliencia-sites-redundancia` | ✅ |
| 3.4 | Backups (retention, immutability, scope, restoration testing) | `arquitetura/resiliencia-backups` | ✅ |
| 3.4 | Testing, Disaster recovery, Business continuity, Capacity planning | `arquitetura/resiliencia-testes-dr-bc` | ✅ |
| 3.4 | Recovery metrics (RTO, RPO, MTTR, MTBF) | `arquitetura/resiliencia-metricas` | ✅ |

Divergências a registrar: no guia, o 3.1 enumera IaaS/PaaS/SaaS (o PDF lista só serverless, multicloud e modelos de implantação; mantidos por serem a base da responsabilidade). O guia usa exemplos dos EUA (HIPAA, GLBA, COPPA); foram acrescentados LGPD, LAI e Marco Civil para concursos brasileiros.

## Domínio 4 (em andamento)

| Objetivo | Item oficial | Página | Status |
|---|---|---|---|
| 4.1 | Segmentation, Access controls, Hardening, Sandboxing | `operacoes/controles-acesso-hardening-sandbox` | ✅ |
| 4.1 | Deception and disruption (5 tipos), Monitoring/alerting | `operacoes/controles-engano-monitoramento` | ✅ (monitoramento detalhado no 4.4) |
| 4.1 | IDS/IPS (NIDS/NIPS, HIDS/HIPS, WIPS), Firewalls (WAF, UTM, L4/L7, regras, limitação de taxa), Content filter, DLP | `operacoes/controles-ids-firewall-filtro` | ✅ |
| 4.1 | MDM, Application control (allow/block), Endpoint security (EDR, XDR, antivírus), NAC (portal cativo, 802.1X, postura) | `operacoes/controles-endpoint-nac-mdm` | ✅ |
| 4.1 | Repositories/Secrets scanning, Application security, Email security (SPF, DKIM, DMARC, BIMI), OS security (GPO, SELinux) | `operacoes/controles-aplicacao-email-so` | ✅ |

| 4.2 | Asset management life cycle (5 fases), com enumeração, procurement e sanitização NIST 800-88 | `operacoes/ativos-ciclo-de-vida` | ✅ |
| 4.3 | Identification methods (scanning, IPAM, CSPM, source code review), Prioritization | `operacoes/vulnerabilidades-identificacao-priorizacao` | ✅ |
| 4.3 | Remediation, Verification, Reporting (interno e externo, bounty, divulgação responsável) | `operacoes/vulnerabilidades-remediacao-relatorio` | ✅ |

| 4.4 | Monitoring computing resources, Activities (agregação, alertas, varredura, arquivamento, relatórios, ajuste), Automated alerts | `operacoes/monitoramento-atividades` | ✅ |
| 4.4 | Tools (SIEM, agentes, benchmarks, analisador de pacotes), Protocols (NetFlow, SNMP, syslog, SCAP), Port mirroring, Dashboards, NMS | `operacoes/monitoramento-ferramentas-protocolos` | ✅ |
| 4.5 | Provisioning/deprovisioning, Permissions assignments, Identity proofing, Account types | `operacoes/iam-provisionamento-contas` | ✅ |
| 4.5 | MFA, Password concepts (passkey, gerenciadores, sem senha, boas práticas) | `operacoes/iam-autenticacao-mfa-senhas` | ✅ |
| 4.5 | Federation, SSO (SAML, LDAP, OAuth) | `operacoes/iam-federacao-sso` | ✅ |
| 4.5 | Access control models, Access management, Access review | `operacoes/iam-modelos-acesso-revisao` | ✅ |
| 4.6 | Use cases (user/resource provisioning, desired state, anomaly detection, tickets), Considerations (7), Intended outcomes (6), SecOps/CI/CD, AI capabilities (4), Workflows (automation, integrations) | `operacoes/automacao-orquestracao` | ✅ |
| 4.7 | Preparação (6), Identificação (4), Investigação (4), Contenção, Negociação, Erradicação/recuperação, Notificação (4), Pós-incidente (3) | `operacoes/incidentes-preparacao-deteccao`, `operacoes/incidentes-contencao-recuperacao-pos` | ✅ |
| 4.8 | Tipos de log (11), Fontes de dados (7), Integridade, Imagem do sistema (3), Partes interessadas (3), Análise de logs | `operacoes/investigacao-logs-fontes`, `operacoes/investigacao-forense-evidencias` | ✅ |

Guia da Dion: seções de hardening a deception, ativos (4.2), gestão de vulnerabilidades (4.3), monitoramento (4.4), IAM (4.5) e automação (4.6) lidas por inteiro. Pendentes: nenhum no domínio 4.

## Domínio 5: Gestão e Supervisão do Programa de Segurança

| Obj. | Itens | Páginas | Status |
|---|---|---|---|
| 5.1 | Diretrizes, padrões, procedimentos, planos, políticas | `programa/governanca-diretrizes-padroes-planos`, `programa/governanca-politicas` | ✅ |
| 5.2 | Identificação, avaliação, análise (SLE/ARO/ALE), registro, tratamento, considerações de negócio | `programa/risco-identificacao-analise`, `programa/risco-tratamento-registro` | ✅ |
| 5.3 | Seleção, acordos, monitoramento, limitações, regras de engajamento | `programa/terceiros-selecao-acordos`, `programa/terceiros-monitoramento-restricoes` | ✅ |
| 5.4 | Treinamento, monitoramento, consequências, privacidade, conformidade legal | `programa/conformidade-monitoramento-consequencias`, `programa/conformidade-privacidade-legal` | ✅ |
| 5.5 | Coleta, escopo, tipos, pentest, frameworks, testes funcionais e comportamentais | `programa/auditoria-coleta-escopo-tipos`, `programa/auditoria-pentest-frameworks` | ✅ |
| 5.6 | Tipos, entrega, temas, BEC, campanhas antiphishing, métricas | `programa/conscientizacao-treinamento` | ✅ |

Guia da Dion: seções 5.1 a 5.6 lidas. Pendentes: nenhum no domínio 5.

## Extras (além da CompTIA) — 21/12/2026

Seções fora dos objetivos do exame, em `src/content/docs/extras/` (dados em `src/data/extras.mjs`, quiz em `src/data/questoes/extras.mjs`, temas E1 e E2):

- **E1 ISO/IEC 27000 e família:** mapa da família, 27001 (SGSI, cláusulas 4 a 10, SoA, certificação), 27002 (93 controles, 4 temas, 11 novos, atributos).
- **E2 NIST CSF 2.0:** seis funções e 22 categorias; perfis, níveis (tiers) e como usar.
- Aparecem em bloco separado do sumário (fora da contagem oficial), no grupo "Extras" do menu lateral (com filtro "Mostrar assuntos extras") e no quiz (grupo "Extras").
