# MELHORIAS — Backlog do site de Segurança da Informação

Base: **CompTIA Security+ SY0-801 (V8)** + foco em concursos. Priorizado por **utilidade ÷ esforço**.
Marque `[x]` ao concluir; novas ideias entram na prioridade adequada.
Padrão de escrita e checklist: skill `.claude/skills/curadoria-seguranca-informacao/SKILL.md`.

Legenda: **P0** fazer já · **P1** próximo · **P2** depois · **P3** ideias

---

## Fila de execução (tarefas pendentes, em ordem)

Ordem = prioridade. Critério: **risco de perder trabalho** > **correção de erro** > **cobertura do exame** > **funcionalidades** > **expansão**. Esforço: **P** (até 1 h), **M** (algumas horas), **G** (dia ou mais). Detalhes de cada item estão nas seções abaixo.

| # | Tarefa | Esforço | Depende de | Status |
|---|---|---|---|---|
| 1 | ~~Corrigir "atividades restritas" e preencher as lacunas de 1.2~~ (feito em 20/12/2026; falta só verificar os casos CrowdStrike e Fastly) | M | nada | **concluído** |
| 2 | ~~Validar e publicar~~ (commit `2fb1344`, 36 links externos OK, deploy com sucesso em 20/12/2026) | P | 1 | **concluído** |
| 3 | ~~Revisar a linkagem do glossário e verificá-la no CI~~ (sem falsos positivos; `npm run glossario:verificar`) | P | 2 | **concluído** |
| 4 | ~~Lacunas de 1.1~~ (modelos DAC/MAC/RBAC/ABAC, contabilização e SIEM, JIT, sete camadas, princípios do Zero Trust, superfície de ataque, tipo "mitigador") | M | 2 | **concluído** |
| 5 | **Objetivo 1.3** (criptografia): 14 tópicos do guia, na ordem lógica simétrica → hash → PKI → certificados → assinatura | G | 4 | ✅ concluído |
| 5a | **Sumário da home organizado pelos 27 objetivos oficiais** (domínios, objetivos e status), com títulos do PDF; atualizar a cada página nova | P | 5 | ✅ concluído em 21/12/2026 |
| 6 | **Validador do banco de questões** (`npm run validar`) e ampliar as questões de 1.1 a 1.3 | M | 4, 5 | 🟡 validador criado; falta corrigir o viés da certa mais longa (59%, máx. 45%) e escrever as questões de 1.3. Depois, incluir `validar` em `npm run verificar` |
| 7 | **Páginas Quiz e Flashcards** (filtros, níveis, correção comentada, revisão espaçada no navegador) | G | 6 | pendente |
| 8 | Figuras e tabelas que faltam nas 13 páginas + seção "Como isso se liga" | M | 2 | pendente |
| 9 | Grupos **Frameworks** e **Legislação** no menu e primeiras páginas (LGPD, NIST CSF, MITRE ATT&CK, OWASP) | G | 2 | pendente |
| 10 | `npm run cobertura` e percentual de cobertura na home | M | 4 | pendente |
| 11 | ~~CI: build, links internos e externos antes do deploy~~ (links externos avisam, sem bloquear) | P | 2 | **concluído** |
| 12 | **Domínio 4** (27%), depois 2, 3 e 5; cruzar cada um com o índice da Dion antes de escrever | G | 5 | pendente |
| 13 | Simulado no formato oficial e PBQ interativo | G | 7 | pendente |
| 14 | Página "Materiais de estudo recomendados" e pesquisa de materiais em português | M | nada | pendente |
| 15 | Vídeos em português e troca dos vídeos SY0-701 pelos do SY0-801 | M | nada | pendente |
| 16 | Renomear a pasta local `untitled` | P | você fechar o WebStorm | **bloqueado** (só você pode fechar o IDE) |
| 17 | Acessibilidade (contraste, teclado) e mapa em versão vertical para celular | M | 8 | pendente |
| 18 | Itens de "Oportunidades futuras" (PWA, exportar Anki, analytics, revisão por pares) | G | 12 | ideias |

Itens 1 a 3 evitam acumular trabalho sem commit; 4 a 7 entregam o que você mais pediu (cobertura e fixação).

---

## Roadmap de conteúdo (objetivos oficiais da V8)

Fonte: PDF de objetivos linkado em https://www.comptia.org/en-us/certifications/security/v8/

| # | Domínio | Peso | Status |
|---|---------|------|--------|
| 1 | Conceitos Gerais de Segurança | 16% | ✅ 1.1, 1.2 e 1.3 prontos (falta cruzar as questões e os casos reais) |
| 2 | Ameaças, Vulnerabilidades e Ataques | 24% | ⬜ |
| 3 | Arquitetura de Segurança | 19% | ⬜ |
| 4 | Operações de Segurança | 27% | ⬜ |
| 5 | Gestão e Supervisão do Programa de Segurança | 14% | ⬜ |

### Domínio 1 — Conceitos Gerais de Segurança
- **1.1 Conceitos e controles**
  - [x] O que é segurança da informação (dado, informação, ativo, ameaça, vulnerabilidade, risco)
  - [x] Tríade CID, com história e linha do tempo
  - [x] Hexagrama Parkeriano (complemento, fora do exame)
  - [x] AAA
  - [x] Não repúdio
  - [x] Menor privilégio
  - [x] Defesa em profundidade
  - [x] Zero Trust
  - [x] Categorias e tipos de controles
- **1.2 Impacto do gerenciamento de mudanças na segurança**
  - [x] Visão geral: CAB, aprovação, proprietário, partes interessadas (tipos de mudança do ITIL como complemento)
  - [x] Processo: análise de impacto, resultados de teste, plano de retorno, *fail forward*, janela de manutenção, POPs/SOPs
  - [x] Implicações técnicas: listas de permissão/negação, atividades restritas, indisponibilidade, reinícios, sistemas legados, dependências
  - [x] Documentação (diagramas, políticas e procedimentos) e controle de versão
  - [ ] Questões de fixação e cenários do 1.2 (cobrança em formato de cenário)
  - [ ] Conferir o sentido de "atividades restritas" quando a CompTIA publicar material oficial de apoio
- **1.3 Soluções criptográficas**
  - [x] PKI (chave pública e privada, custódia de chaves), certificados (AC, CRL, OCSP, autoassinado, raiz de confiança, CSR, curinga)
  - [x] Criptografia simétrica × assimétrica, níveis (disco, partição, arquivo, volume, banco, registro), troca de chaves, tamanho de chave
  - [x] Assinatura digital, *salting*, hash, ofuscação

### Domínio 2 — Ameaças, Vulnerabilidades e Ataques (24%)
- [ ] 2.1 Características de ameaças e vulnerabilidades
- [ ] 2.2 Atores de ameaça e motivações
- [ ] 2.3 Vetores e fontes de ameaça
- [ ] 2.4 Tipos de vulnerabilidades e superfícies de ataque
- [ ] 2.5 Indicadores de atividade maliciosa
- [ ] 2.6 Ameaças e vulnerabilidades ligadas à inteligência artificial (novo na V8)

### Domínio 3 — Arquitetura de Segurança (19%)
- [ ] 3.1 Implicações de segurança dos modelos de arquitetura
- [ ] 3.2 Gerenciar a arquitetura para proteger o ambiente
- [ ] 3.3 Conceitos e estratégias de proteção de dados
- [ ] 3.4 Resiliência e recuperação

### Domínio 4 — Operações de Segurança (27%)
- [ ] 4.1 Controles mitigadores, técnicas e soluções
- [ ] 4.2 Gestão segura de ativos de hardware, software e dados
- [ ] 4.3 Gestão de vulnerabilidades
- [ ] 4.4 Alertas e monitoramento
- [ ] 4.5 Gestão de identidade e acesso (IAM)
- [ ] 4.6 Automação e orquestração
- [ ] 4.7 Resposta a incidentes
- [ ] 4.8 Dados, artefatos e fontes de apoio a investigações

### Domínio 5 — Gestão e Supervisão do Programa (14%)
- [ ] 5.1 Governança, riscos e conformidade (GRC)
- [ ] 5.2 Impacto da gestão de riscos
- [ ] 5.3 Avaliação e gestão de terceiros
- [ ] 5.4 Elementos de conformidade eficaz
- [ ] 5.5 Auditoria e avaliação
- [ ] 5.6 Conscientização em segurança

### Eixo A — Frameworks, normas e padrões (transversal aos domínios)
Cada framework ganha: origem, para que serve, estrutura, como se relaciona com os domínios da V8, exemplo de uso e "cai em prova". Ligar cada um ao glossário e às páginas dos domínios.
- [ ] NIST CSF 2.0 (Govern, Identify, Protect, Detect, Respond, Recover)
- [ ] NIST SP 800-53 (catálogo de controles) e SP 800-37 / RMF (gestão de riscos)
- [ ] NIST SP 800-61 (resposta a incidentes), 800-207 (Zero Trust), 800-128 (configuração)
- [ ] CIS Controls (v8) e CIS Benchmarks (confirmar se "sys control" = CIS Controls)
- [ ] MITRE ATT&CK (táticas, técnicas, matrizes), além de D3FEND e CAPEC
- [ ] Cyber Kill Chain e Diamond Model
- [ ] OWASP Top 10, ASVS, SAMM e Top 10 de APIs
- [ ] ISO/IEC 27001, 27002 e 27005 (e 27701 para privacidade)
- [ ] COBIT, ITIL e PCI DSS
- [ ] Mapa comparativo "qual framework usar para quê" (tabela) e questões de fixação

### Eixo B — Legislação e regulação no Brasil
Foco em concursos. Citar sempre a norma, o artigo e o link oficial verificado (Planalto), sem inventar número ou data.
- [ ] LGPD (Lei 13.709/2018): princípios, bases legais, direitos do titular, agentes, incidentes, sanções, ANPD
- [ ] Marco Civil da Internet (Lei 12.965/2014): guarda de logs, neutralidade, responsabilidade
- [ ] Lei de Crimes Cibernéticos (Lei 12.737/2012, Carolina Dieckmann) e alterações posteriores
- [ ] Lei 14.155/2021 (fraude eletrônica) e demais alterações do Código Penal
- [ ] ICP-Brasil (MP 2.200-2/2001) e assinatura eletrônica (Lei 14.063/2020)
- [ ] Lei de Acesso à Informação (Lei 12.527/2011) e classificação de sigilo
- [ ] Política Nacional de Segurança da Informação (Decreto 9.637/2018) e Estratégia Nacional de Cibersegurança
- [ ] Normas do GSI/PR, Resolução CD/ANPD, Resoluções do Bacen (Res. CMN 4.893 e Res. BCB) e SUSEP, quando cair em prova
- [ ] Mapa "norma × tema × pegadinhas" e questões de fixação

---

## P0 — Fazer já

### Conteúdo e didática
- [x] Caixas com **cor fixa por tipo** (resumo azul, analogia roxa, exemplo verde, pegadinha vermelha, cai em prova âmbar, referências cinza)
- [x] **Ícones flat** de traço único (sem emoji colorido)
- [x] Matriz "qual mecanismo garante o quê" corrigida, com coluna de disponibilidade (backup e redundância)
- [x] **Links internos** para conceitos com página própria e para o glossário
- [x] **Glossário** com entradas ancoradas
- [x] Referências com **vídeo da teoria** + **leitura importante**
- [x] Diagramas SVG próprios (CID, Hexagrama, AAA, Defesa em profundidade, Zero Trust)
- [x] **Tempo de leitura** estimado por página
- [x] Verificador de links (`npm run links`)
- [x] **Sumário** na home
- [x] Faixa **Foco** (item oficial da V8 + foco em concursos) em todo tema
- [x] Página de **autores e fontes de referência**, com o CID comparado em seis fontes
- [ ] Repetir a comparação "um conceito, vários autores" para risco, controle, Zero Trust e criptografia
- [ ] Conferir na obra (e não por citação) as definições de Sêmola e a edição de referência
- [ ] Conferir diretamente a tese de Marsh (1994) e o relatório de Kindervag (2010)
- [ ] Validar o link da LGPD (o site do Planalto não respondeu ao verificador automático)
- [ ] Revisão de acessibilidade das caixas e tabelas (contraste AA nos dois temas)

### Cobertura total dos objetivos (pedido: "devemos cobrir todos esses assuntos")
- [x] Confirmado: o PDF "Exam Objectives 2.0" da Dion Training é idêntico ao da CompTIA já usado (5 domínios, 27 objetivos)
- [ ] **Matriz de cobertura por tópico** (`COBERTURA.md`): cada subtópico de cada objetivo (os exemplos listados no PDF) com a página do site que o cobre, ou "pendente"
- [x] Study Guide da Dion lido e indexado: `indice-topicos-dion.tsv` (299 tópicos nos 27 objetivos), fora do repositório; uso descrito na skill, seção 7.2
- [x] Cruzar o índice da Dion com as páginas atuais de 1.1, 1.2 e 1.3 (20/12/2026): resultado em `COBERTURA.md`
- [x] **Corrigir "atividades restritas"** em `mudancas-implicacoes-tecnicas`: o guia define como operações sensíveis que exigem aprovação extra, e não como congelamento de mudanças
- [x] **Preencher as lacunas de 1.2** (ECAB e tipos de mudança, tipos de teste e ambientes, rolling/blue-green/canary, dimensões do impacto, IaC e GitOps, lições aprendidas)
- [x] **Preencher as lacunas de 1.1** (modelos DAC/MAC/RBAC/ABAC, contabilização e SIEM, JIT e revisão de acessos, camadas e escopo do Zero Trust)
- [ ] Verificar em fonte primária os casos CrowdStrike (2024) e Fastly (2021) antes de citá-los
- [ ] Cruzar os domínios 2 a 5 com o índice da Dion (próxima conferência), um domínio por vez
- [x] Confirmar se a página `controles` avisa que "mitigador" não é tipo oficial da V8 (aviso adicionado)
- [ ] Domínios com mais tópicos no guia (2.5 indicadores de atividade maliciosa: 50; 4.1: 19) merecem várias páginas; planejar a divisão
- [ ] Regra: nenhum tópico do PDF fica sem página; tópico sem página aparece como "pendente" no menu
- [ ] Script `npm run cobertura` que lê o `<Foco item="…">` de cada página e aponta tópicos do PDF ainda não cobertos
- [ ] Mostrar na home o **percentual de cobertura** por domínio, com o peso do exame

### Orientar-se pelo formato do exame (pedido: "orientar por esse exemplo do exame")
Fonte: Exam Objectives 2.0 (máx. 90 questões, múltipla escolha e **baseadas em desempenho (PBQ)**, 90 min, nota mínima 750 em 100–900). O PDF não traz questões de amostra.
- [ ] **O verbo do objetivo define o tipo de questão**: "Explain/Summarize" → definição e comparação; "Compare and contrast" → tabela de diferenças; "Given a scenario" → cenário com decisão. Rotular cada questão com o verbo do objetivo
- [ ] Questões em formato de **cenário** ("Given a scenario") para todos os objetivos que começam assim (1.2, 2.5, 3.2, 4.1, 4.3 a 4.8, 5.6 etc.)
- [ ] **PBQ simulado** (arrastar e soltar, ligar conceito a controle, ordenar etapas, classificar categoria × tipo), feito com HTML/JS simples e acessível
- [ ] **Simulado no formato oficial**: até 90 questões, 90 min, nota convertida para 100–900 com corte em 750 (declarar que a escala é aproximada), proporcional ao peso dos domínios (16/24/19/27/14)
- [ ] Usar a lista "Hardware e software sugeridos" do PDF (final do documento) para planejar laboratórios do site
- [ ] Dica de prova na faixa `Foco`: indicar o verbo oficial do objetivo e que tipo de cobrança ele sugere
- [ ] Trilhas de 30 e 60 dias inspiradas no formato do Study Plan da Dion (texto e cronograma próprios)

### Esquemas, figuras e lógica entre conceitos (preferência do usuário)
- [x] Regra registrada na skill (seção 7.1) e na memória do projeto
- [x] Auditar as 13 páginas atuais (20/12/2026). Resultado: **nenhuma** tem seção de ligação entre conceitos; **sem figura**: controles, menor privilégio, não repúdio, o que é SI e as 3 páginas de mudanças além da visão geral; **só 1 tabela**: defesa em profundidade, menor privilégio, não repúdio, zero trust, mudanças (documentação e processo)
- [x] **Mapa de relações do domínio 1** (`MapaRelacoesD1.astro`) na visão geral de Fundamentos, com caixas clicáveis, tabela "Como ler as ligações" e tabela "Qual pergunta cada tema responde"
- [ ] Mapa: fonte pequena em telas estreitas (o SVG escala com a coluna); avaliar versão vertical para celular
- [ ] Incluir o mapa (versão reduzida, com o tema atual destacado) no topo de cada página do domínio 1
- [ ] Figuras que faltam: não repúdio (assinatura digital: quem assina e quem verifica), menor privilégio (acesso mínimo × excessivo), controles (matriz categoria × tipo em desenho), mudanças (linha do tempo da janela de manutenção)
- [ ] Segunda tabela em: defesa em profundidade, menor privilégio, não repúdio, zero trust, mudanças (documentação e processo)
- [ ] Tabelas-esquema de síntese: categorias × tipos de controle (com exemplos), autenticação × autorização × contabilização × não repúdio, tipos de mudança (padrão, normal, emergencial)
- [ ] Figuras novas: linha do tempo do CID, ciclo de vida do controle (preventivo → detectivo → corretivo), comparação perímetro × Zero Trust
- [ ] Seção "Como isso se liga" em cada página, com links internos
- [ ] Nos eixos A e B: tabela framework × domínio V8 × lei como figura-guia de cada trilha

### Navegação
- [x] Sidebar explícita, agrupada por objetivo oficial da V8 e numerada na ordem pedagógica
- [x] Página de visão geral com **trilha de estudo** e pré-requisitos
- [x] Breadcrumb no topo de cada página
- [x] Anterior/próximo no rodapé (segue a ordem da sidebar)
- [ ] Organizar também a **sidebar** pelos objetivos oficiais (hoje só o sumário da home segue o PDF) e indicar o que está "em breve" (1.2, 1.3 e domínios 2–5)
- [ ] Links "Veja também" no fim de cada página (conceitos relacionados)
- [ ] Botão "voltar ao topo" e âncoras compartilháveis nos títulos

### Publicação
- [x] Repositório público e deploy automático no GitHub Pages
- [x] Rodar `npm run links` e `npm run build` no GitHub Actions antes do deploy (também links internos e glossário)
- [ ] **Validar e publicar o objetivo 1.2** (build, verificador de links internos, `npm run links`, commit sem `Co-Authored-By`, conferir o deploy)
- [ ] Renomear a pasta local `untitled` → `seguranca-da-informacao` (exige fechar o WebStorm e parar o servidor de desenvolvimento)

### Glossário (pedido: "links para o que já tem nele")
- [x] Script `npm run glossario` que linka a primeira menção de cada termo em cada página (idempotente)
- [x] Revisar o resultado do script (falsos positivos, como "ativo" e "token" em sentido comum) e validar o build
- [x] Rodar o script também no CI, para que páginas novas nunca fiquem sem links
- [ ] Ao criar termo novo no glossário, incluir o apelido no script (`ALIASES`)
- [ ] Tabela "termos em português × inglês" no glossário (ver P1)

### Quiz e flashcards (pedido: funcionalidades à parte, bem feitas, com alternativas lógicas e dificuldades diferentes)
- [x] Banco inicial de ~70 questões (`src/data/questoes.mjs`), com 3 níveis, tema e objetivo; cada alternativa errada explica por quê
- [ ] **Validador do banco** (`npm run validar`): uma certa só, 3 erradas com justificativa, sem "todas as anteriores", certa nem sempre a mais longa, ids únicos, tema existente
- [ ] **Página do Quiz**: filtros por domínio/objetivo/tema e nível (fácil, médio, difícil, misto), quantidade, modo Certo/Errado (Cebraspe) e múltipla escolha, alternativas embaralhadas, correção com explicação, placar e revisão dos erros
- [ ] **Página de Flashcards**: baralhos por tema e objetivo, frente/verso, "sabia / não sabia" com revisão espaçada simples (`localStorage`), filtro por nível
- [ ] Banco de **flashcards** (`src/data/flashcards.mjs`) com 3 níveis (definição, comparação, pegadinha)
- [ ] Ampliar o banco de questões a cada objetivo novo (meta: ≥ 8 por página, com os 3 níveis)
- [ ] Questões de **frameworks** e de **legislação** (eixos A e B) no mesmo banco
- [ ] Itens "Quiz" e "Flashcards" no menu lateral, na home e em cada página (link "praticar este tema")
- [ ] Acessibilidade: operável por teclado e leitor de tela; JS mínimo e carregado só nessas páginas

### Escopo ampliado (pedido: frameworks e legislação brasileira)
- [x] Eixos A e B registrados no roadmap
- [ ] Grupos "Frameworks" e "Legislação brasileira" no menu e na home, com status "em breve"
- [ ] Páginas por prioridade: **LGPD**, **NIST CSF 2.0**, **MITRE ATT&CK**, **OWASP Top 10**, **CIS Controls**, **ISO 27001/27002**, Marco Civil, crimes cibernéticos
- [ ] Confirmar com o usuário se "sys control" é o CIS Controls

## P1 — Próximo

### Curadoria de materiais externos (pedido: materiais da Dion Training/Udemy e outros tão bons ou melhores)
- [ ] Baixar e ler os materiais oficiais da Dion Training (Study Guide, Study Plan, Exam Objectives 2.0) **fora do repositório**, só como referência de curadoria (direitos reservados: não copiar texto para o site)
- [ ] Comparar o Study Guide e o Study Plan da Dion com os objetivos da V8: achar tópicos que faltam no site e ordens de estudo melhores
- [ ] Mapear o Study Plan da Dion para a funcionalidade "trilhas" (P3): "Security+ V8 em 8 semanas", com texto próprio
- [ ] Avaliar fontes de **questões e flashcards** como inspiração de formato (FlashGenius, CertCrush, Coddy, Open Exam Prep): só ver estilo e cobertura, e escrever questões originais
- [ ] Avaliar a **cheat sheet** da StationX (exige e-mail) e os materiais do Professor Messer (notas pagas) como referência de síntese; registrar em `autores.mdx` o que for consultado
- [ ] Criar a página "Materiais de estudo recomendados" (links verificados, o que cada um oferece, gratuito ou pago, versão SY0-701 ou 801)
- [ ] Pesquisa em português: materiais e canais brasileiros para concursos de TI (Estratégia, Gran, Alfacon, canais gratuitos) e bancas

- [ ] **Objetivo 1.3 (soluções criptográficas)**, depois domínios 2 a 5 na ordem do peso: 4 (27%), 2 (24%), 3 (19%), 5 (14%)
- [ ] Questões de fixação ao fim de cada página: tratadas na seção "Quiz e flashcards" (P0)
- [ ] **Vídeos em português** para cada tema (hoje há só vídeos em inglês do Professor Messer)
- [ ] Trocar os vídeos do SY0-701 pelos do **SY0-801** assim que o curso do Messer publicar as URLs
- [ ] Mapa de progresso salvo no navegador (marcar tema como lido, `localStorage`)
- [ ] Flashcards: ver seção "Quiz e flashcards" (P0)
- [ ] Mapeamento **Security+ V8 ↔ editais de concurso** (PF, Receita, TCU, BACEN, tribunais, TI de estados)
- [ ] Normas e leis: absorvido pelos Eixos A e B (ver roadmap e seção "Escopo ampliado")
- [ ] Diagrama de **linha do tempo** do CID (1972 → 1975 → c. 1986 → 1998)
- [ ] Tabela "termos em português × inglês" (ex.: irretratabilidade = *non-repudiation*) no glossário

## P2 — Depois

- [ ] **Simulado** cronometrado por domínio
- [ ] **Resumo de 1 página** (PDF imprimível) por domínio
- [ ] Imagens externas com **licença livre** e crédito (Wikimedia Commons, material público do NIST)
- [ ] Cenários "você é o analista e…" em cada tema
- [ ] Impressão otimizada (CSS `@media print`)
- [ ] Métrica de performance no CI (Lighthouse) com meta ≥ 95 em todas as categorias
- [ ] SEO e compartilhamento (Open Graph por página)
- [ ] Domínio próprio

## P3 — Ideias

- [ ] Trilhas: "30 dias para concurso de TI", "Security+ V8 em 8 semanas"
- [ ] Estatística de incidência por tema × banca (exige levantamento próprio de questões reais)
- [ ] Laboratórios guiados (Wireshark, nmap, hashcat em ambiente controlado)
- [ ] Anotações e marcadores do usuário por página
- [ ] Versão em inglês dos termos para quem fará a certificação
- [ ] Modo "revisão relâmpago" (só resumos e pegadinhas de todos os temas)

---

## Domínio 2: pendências (21/12/2026)

- [x] 2.1 e 2.2 escritos (4 páginas + índice do domínio).
- [ ] Reescrever em "Cai em prova" as Exam Tips do guia para 2.1/2.2 e conferir a prática do ciclo de vida (7 × 5 etapas) no texto oficial da V8.
- [ ] Confirmar o termo **on-path** (V8) × MITM nas páginas de ataques de rede do 2.5 (glossário já cobre ambos).
- [ ] Citar casos reais (SolarWinds, NotPetya, Stuxnet) só com fonte primária; hoje estão sem link.
- [x] 2.3 escrito (4 páginas). Exemplos reais do guia (Target, Kaseya, SolarWinds, Mirai, Oldsmar, MOVEit) sem fonte primária: validar e linkar.
- [x] **Player de vídeo no início da página** (`<Video url="…" />`, YouTube em modo de privacidade) nas páginas com vídeo do Messer; IDs verificados em `src/data/videos-messer.mjs`.
- [ ] Para temas **sem vídeo do Messer**, incluir outra referência em português, ou em inglês com legenda (pedido do usuário): escolher canal confiável, conferir legenda e registrar o ID.
- [ ] Vídeos do **SY0-801** do Messer, quando saírem (hoje só existe o curso do SY0-701): trocar os IDs.
- [x] 2.4 escrito (4 páginas, 25 itens oficiais). Casos reais (Capital One, SolarWinds, Log4Shell, Dirty COW, Heartbleed) vindos do guia: validar e linkar fontes primárias.
- [ ] Datas e prazos de algoritmos (3DES descontinuado pelo NIST; TLS 1.0/1.1 em 2021; padrões pós-quânticos de 2024): conferir em NIST SP 800-131A e RFC 8996.
- [x] 2.5 escrito (5 páginas, 57 itens oficiais).
- [ ] Phishing e engenharia social são **página-mãe** do tema transversal; revisar os outros pontos que citam phishing (2.3, 5.6) quando forem escritos.
- [ ] Conferir números de casos (WannaCry, NotPetya) antes de citar valores; hoje o texto evita cifras.
- [x] 2.6 escrito (2 páginas, 13 itens). Domínio 2 completo.
- [ ] **Áudio/legenda em português nos vídeos**: o embed do YouTube não permite forçar faixa de áudio nem tradução; hoje há dica sob cada vídeo e `hl=pt-BR`. Alternativa: buscar vídeos com legenda PT própria.
- [x] Domínio 3 escrito (16 páginas, 4 objetivos).
- [ ] Próximo: domínio 4 (Operações de segurança, 27%).

## Leitura no celular e desempenho (auditoria de 21/12/2026)

Medido em viewport de 390 px: sem estouro horizontal de página; figuras se ajustam; texto de 16 px com entrelinha de 28 px; tempo de leitura, busca, tema claro/escuro, índice "Nesta página", anterior/próximo e *prefetch* já existem.

- [ ] **Tabelas largas** rolam na horizontal dentro da própria tabela, sem dica visual: avaliar sombra lateral ou transformar tabelas de 5+ colunas em cartões no celular.
- [x] **Player do YouTube em fachada** (sem miniatura, sem requisição ao Google até o toque).
- [ ] **Barra de progresso de leitura** e botão "voltar ao topo".
- [ ] **Marcar página como lida** (localStorage) e mostrar o progresso no sumário.
- [ ] **Modo offline (PWA)** para ler sem internet no celular.
- [ ] Rodar **Lighthouse** (desempenho, acessibilidade) em 3 páginas e registrar as notas.
- [ ] Data de **última atualização** por página (exige `fetch-depth: 0` no workflow para as datas do git serem corretas).
- [ ] Testar em aparelho real (iOS e Android), pois a medição foi por viewport simulado.

## Granularidade das páginas (21/12/2026)

- [x] Plano de páginas do domínio 2 em `PLANO-PAGINAS.md` (15 páginas).
- [x] **Temas transversais** (assunto repetido no sumário = mais detalhe, com página-mãe): lista curada de 28 temas no `PLANO-PAGINAS.md`.
- [ ] Mostrar no sumário uma marca "aparece também em …" nos itens transversais.
- [ ] Planejar os domínios 3, 4 e 5 ao abrir cada um.
- [ ] Avaliar dividir **PKI e certificados** em três páginas (autoridades, tipos e CSR, revogação e ciclo de vida).
- [ ] Ligar cada item do sumário a uma **seção** da página (âncora), e não só à página, para o leitor achar o item exato.

## Dicas de estudo do guia da Dion (21/12/2026)

- [x] Página **Como estudar e fazer a prova** (`como-estudar.mdx`): formato do exame, profundidade esperada, como ler a pergunta, palavras-gatilho, estratégia de PBQ. Complemento, fora dos objetivos.
- [ ] **Incorporar as ~307 "Exam Tips" do guia** na caixa "Cai em prova" de cada página, com palavras próprias. Feito para o 1.3; **revisar 1.1 e 1.2** e aplicar a cada objetivo novo.
- [ ] **Divergência registrada:** o guia da Dion cita pesos de domínio 12/22/18/28/20 (os do SY0-701); o PDF oficial da V8 traz 16/24/19/27/14. Vale o PDF.
- [ ] "Não há penalidade por chute" e "85% em simulados" são afirmações **do guia**, não da CompTIA: confirmar na fonte oficial antes de tratar como regra.
- [ ] Concursos: levantar as regras de pontuação do Certo/Errado por banca antes de recomendar chutar (depende do edital).

## Oportunidades futuras
Ideias de maior alcance, ainda sem prioridade firme. Reavaliar a cada ciclo.

### Aprendizado
- [ ] **Plano de estudo adaptativo**: a partir dos erros no quiz, sugerir as páginas a revisar
- [ ] Painel de **progresso e pontos fracos** por domínio (dados só no navegador, sem conta)
- [ ] **Revisão espaçada** completa (algoritmo tipo SM-2) integrada a quiz e flashcards
- [ ] **Questões de provas reais** (PF, TCU, Bacen, CESPE/Cebraspe, FGV), com banca, ano e link, **somente com fonte verificada** e respeitando direitos
- [ ] Simulados por edital: o usuário informa o concurso e o site monta a trilha e o simulado
- [ ] Modo "pegadinhas": só as pegadinhas e os pares de conceitos parecidos de todo o site
- [ ] Cenários interativos de decisão ("você é o analista e…") com ramificações

### Conteúdo
- [ ] **Mapa de conceitos** interativo, ligando CID, controles, frameworks e leis
- [ ] Matriz de correspondência **framework × domínio V8 × lei** (ex.: NIST CSF ↔ ISO 27001 ↔ LGPD)
- [ ] Linha do tempo da história da segurança da informação e da legislação brasileira
- [ ] Verbetes bilíngues (PT/EN) com pronúncia e siglas, para quem fará a prova em inglês
- [ ] Estudos de caso de incidentes reais e públicos (com fonte), ligados aos conceitos
- [ ] Guia de **laboratórios** gratuitos e legais (TryHackMe, Hack The Box, ambientes locais), ligados aos objetivos
- [ ] Revisão por pares: pedir a um profissional certificado que confira o conteúdo e registrar na página ("revisado em")

### Plataforma
- [ ] **PWA/offline** para estudar sem internet
- [ ] **Modo escuro e claro** revisados, com tamanho de fonte ajustável
- [ ] Exportar resumos e flashcards (PDF, Anki)
- [ ] Busca com filtros por domínio, framework e lei
- [ ] Controle de **versão do conteúdo** (data de revisão e "atualizado em" por página)
- [ ] Monitor de **links quebrados** agendado (GitHub Actions semanal, abrindo issue)
- [ ] Monitor de **mudanças** no PDF de objetivos da CompTIA e nas leis citadas
- [ ] Testes automatizados de navegação e acessibilidade (Playwright + axe)
- [ ] Analytics sem cookies e respeitando a LGPD, para saber quais páginas ajudam
- [ ] Contribuições da comunidade (guia de contribuição, modelo de issue "erro no conteúdo")

---

## Regra do backlog
Toda solicitação do usuário entra aqui com prioridade, mesmo quando é feita no meio de outra tarefa. Nada fica só na conversa. Ao concluir, marcar `[x]`.

## Decisões já tomadas
- O site tem três trilhas: **domínios da Security+ V8** (eixo principal), **Frameworks** (Eixo A) e **Legislação brasileira** (Eixo B). Cada uma é um grupo próprio no menu, e cada página relaciona o tema aos domínios.

- **Stack:** Astro + Starlight (TypeScript, Markdown/MDX, busca Pagefind, quase nenhum JavaScript no cliente).
- **Hospedagem:** GitHub Pages, deploy por GitHub Actions a cada push na `main`.
- **Node:** 22 (`.nvmrc`). Node 16 não roda o Astro.
- **Imagens:** SVG próprios, para evitar problema de licença e manter o peso baixo.
- **Commits:** sem `Co-Authored-By`.

## Visão do Claude sobre o dia (20/12/2026): o que ficou bom e onde há mais ganho

Avaliação franca do que foi construído hoje (domínio 2 completo, player de vídeo, README), com as oportunidades ordenadas por **retorno para quem estuda**.

### O que está funcionando bem
- **Cobertura fiel ao exame:** 27 objetivos mapeados, cada item oficial com página, e o sumário da home mostra o andamento.
- **Padrão didático estável:** resumo, tabela-esquema, pegadinha, "cai em prova" e teste rápido em toda página; isso deixa a leitura previsível.
- **Qualidade verificável:** `npm run verificar` (glossário + build + links internos) pega regressões antes do push.
- **Honestidade das fontes:** nenhuma URL nem ID de vídeo inventados; limitações (áudio em português, casos reais sem fonte primária) estão registradas.

### Oportunidades, da maior para a menor

1. **Estudar de forma ativa (maior ganho).** Hoje o site é de leitura. Falta o que fixa conhecimento: **banco de questões por objetivo** (com o viés de tamanho corrigido), **flashcards com repetição espaçada** e **simulado com PBQ**. O `Teste rápido` existe, mas não registra acertos.
2. **Progresso do leitor.** "Marcar como lida", barra de progresso por domínio e "continuar de onde parou" (tudo em `localStorage`, sem servidor). Dá sensação de avanço e ajuda quem volta no dia seguinte.
3. **Revisão no dia anterior à prova.** Uma página de **"cai em prova" consolidado por domínio**, gerada a partir das caixas já existentes, e uma lista de **pegadinhas** por objetivo. O conteúdo já está nas páginas; falta agregá-lo.
4. **Vídeos em português.** O embed não força áudio nem legenda; vale buscar vídeos com legenda PT própria, ou deixar o link para o vídeo e a dica de configuração mais visível.
5. **Validação de fatos.** Casos reais citados a partir do guia (Target, SolarWinds, Colonial Pipeline, Air Canada etc.), datas e cifras ainda sem fonte primária. Antes de divulgar o site, conferir um a um e citar a fonte.
6. **Tabelas largas no celular.** Rolam sem indício visual; uma sombra lateral ou dica "deslize" evita que o leitor perca colunas.
7. **Consistência entre páginas.** Alguns temas se repetem (phishing, MFA, segmentação, DLP); definir a **página-mãe** de cada um e ligar as demais, como já combinado em `PLANO-PAGINAS.md`.
8. **Figuras.** Há bons diagramas no domínio 1 e no 2.1 a 2.3; os demais ganharam mais tabelas do que figuras. Priorizar figuras onde a forma ensina: modelo de responsabilidade compartilhada, zonas de segurança, sites quente/morno/frio, ciclo de vida de dados.
9. **Pesquisa e navegação.** Busca (Pagefind) está ativa; falta "tags" por objetivo e links "anterior/próximo" dentro do objetivo para estudar em sequência.
10. **Operação do projeto.** Licença do README "a definir"; renomear a pasta `untitled`; checar o deploy do GitHub Actions após cada push; Lighthouse e acessibilidade (contraste, foco do player) numa rodada própria.

### Riscos a vigiar
- **Volume sem revisão humana:** o conteúdo cresce rápido; páginas escritas à noite precisam de uma leitura crítica pelo usuário (erros sutis de terminologia).
- **Divergência de versão:** o guia da Dion segue o SY0-701 em alguns pontos; vale o PDF da V8, e cada divergência deve ir para este arquivo.
- **Dependência do YouTube:** os embeds quebram se o vídeo sair do ar; considerar um verificador periódico dos IDs.

### Itens a validar do domínio 3 (registrados em 21/12/2026)
- [ ] **Planalto fora do ar na conferência**: os links de `planalto.gov.br` (LAI, LGPD, Marco Civil) não responderam do ambiente de desenvolvimento; reconferir no navegador.
- [ ] **Regulamentação de prazos da LGPD** (notificação de incidente à ANPD): conferir a norma vigente antes de citar prazo; a página não cita número.
- [ ] **Fatos do guia sem fonte primária:** multa máxima da HIPAA, versão 4.0 do PCI DSS "plenamente exigida desde março de 2025", casos Stuxnet, Colonial Pipeline, Oldsmar e Volt Typhoon (citados sem cifras).
- [ ] **Multa da LGPD** (até 2% do faturamento, limitada a R$ 50 milhões por infração): conferir o texto do art. 52.
- [ ] **Prazos de retenção do Marco Civil** (1 ano de conexão; 6 meses de aplicações): conferir os arts. 13 e 15.
- [ ] Figuras novas do domínio 3 (responsabilidade compartilhada, segmentação, zonas, estados dos dados, sites, RPO/RTO) não foram revisadas visualmente em tela estreita.

### Itens a validar dos objetivos 4.1 a 4.3 (21/12/2026)
- [ ] Casos e números vindos do guia, sem fonte primária conferida: atualização da CrowdStrike (julho de 2024), multa do Morgan Stanley por descarte de discos, violação da Okta (2023), Capital One (2019), 3CX (2023).
- [ ] Prazos de correção por severidade (7/30/60/90 dias) são exemplo do guia; a página já avisa, mas convém citar referência.
- [ ] 4.1: a página de monitoramento é breve por desenho; o detalhe virá no 4.4.

### Itens a validar dos objetivos 4.4 e 4.5 (21/12/2026)
- [ ] Retenção de logs (PCI DSS 4.0: 12 meses, 3 imediatos; HIPAA: 6 anos) e periodicidade de revisão de acesso (trimestral/anual): conferir nas normas antes de afirmar como regra.
- [ ] Aquisições de fornecedores de SIEM (Splunk/Cisco, QRadar/Palo Alto, ArcSight/OpenText) mudam rápido; revisar a tabela de plataformas periodicamente.
- [ ] Casos citados do guia sem fonte primária: Target (alertas ignorados), Uber (fadiga de MFA, 2022), LastPass (2022), Okta (2022/2023), Equifax (2017).
- [ ] Diretrizes NIST SP 800-63B: conferir a revisão vigente (rev. 4) para os valores de comprimento mínimo.
- [ ] Bug do dia: a sidebar tinha o domínio 4 antes do 3; corrigido.

### Itens a validar do objetivo 4.6 e ajustes de 21/12/2026
- [ ] Casos do guia sem fonte primária: CrowdStrike (julho de 2024), Codecov, SolarWinds e CircleCI (como alvos de *pipeline*). Exemplos de ferramentas (SOAR, IGA, SAST/DAST/SCA) mudam de dono e nome; revisar de tempos em tempos.
- [ ] Vídeo do 4.6 é do SY0-701 (`scripting-and-automation`); não achei equivalente do SY0-801 na página do curso. Reconferir quando o Messer publicar.
- [ ] Regra de vídeos: quando o Messer não tiver o tema, usar a melhor referência com áudio em português (faixa dublada ou vídeo nativo). Varrer as páginas sem `<Video>` (ameacas/ia-*, vulnerabilidades-*, vetores-navegador-*, zero-trust-arquitetura, menor-privilegio, hexagrama, cripto-gestao-chaves, o-que-e-seguranca-da-informacao).
- [x] Defesa em profundidade ganhou o vídeo do Messer (SY0-801) e passou a ser a primeira aula do 1.1, como no sumário de objetivos.
- [x] Barra de progresso de leitura adicionada (script no `<head>` + CSS).
- [x] Faixa `Foco` desalinhada: o Starlight aplicava margem ao segundo bloco.

## Itens a validar do objetivo 4.7 (21/12/2026)

- Os vídeos do 4.7 são do Professor Messer **SY0-701** (o V8 não tem vídeo de resposta a incidentes): Incident Planning, Incident Response e Digital Forensics.
- Prazo da LGPD (3 dias úteis) tirado do regulamento da ANPD (Resolução CD/ANPD nº 15/2024) segundo resultados de busca; conferir o texto da resolução. Prazos de HIPAA (60 dias) e SEC (4 dias úteis) vêm do guia da Dion; os sites hhs.gov e sec.gov bloqueiam verificação automática, então não foram linkados.
- Pedidos novos do usuário ainda não atendidos: **quiz central** (ver memória `project-quiz-central`) e **figuras/imagens** em mais páginas (só 20 de 74 páginas têm figura), com busca de imagens livres na web.

## Itens a validar do Domínio 5 (21/12/2026)

- Vídeos do Domínio 5 são do Professor Messer **SY0-701** (o V8 não tem vídeos desse domínio), com nota nas páginas.
- Valores e leis de fontes da Dion sem link primário: multas e prazos (GDPR, HIPAA, SOX, PCI DSS, SEC), caso Arup (US$ 25 mi) e estatísticas do FBI IC3/Verizon DBIR. Itens brasileiros acrescentados por mim (LGPD até 2% do faturamento e R$ 50 mi; Lei 9.613/1998; Lei 12.846/2013; Marco Civil: 1 ano e 6 meses de registros) vêm de conhecimento geral: conferir no texto da lei.
- Questões do quiz do Domínio 5 escritas por mim; revisar.
- Pendente: varredura de figuras e busca de imagens livres na web (regra salva).

## Figuras (21/12/2026)

- Padrão adotado: toda figura tem número ("Figura N", contador por página), legenda explicativa, fonte e referência no texto com link. `scripts/renumerar-figuras.mjs` renumera as referências quando uma figura é inserida antes de outra (rodar depois de inserir).
- Preferência do usuário: usar figuras existentes boas na internet (licença livre, com crédito) em vez de criar todas. Componente `Figura.astro` (arquivos em `public/figuras/`) faz isso.
- Incorporadas (Wikimedia Commons): VPN (Ludovic.ferre, CC BY-SA 4.0), hash criptográfico (Jorge Stolfi, domínio público), backup incremental × diferencial (Toniperis, CC BY-SA 3.0, rótulos em espanhol), RAID 5 e RAID 6 (Cburnett, CC BY-SA 3.0). Apenas link: onion da defesa em profundidade (CC BY-SA 3.0, simples demais).
- Avaliadas e descartadas: exemplo de golpe no Signal (específico demais), 3-2-1 em alemão, SSO "aproaches" (pouco claro), Kerberos (excelente, CC BY-SA 4.0, mas o site só cita o protocolo; usar se criarmos uma seção sobre ele).
- A busca do Commons retornou `cirrussearch-too-busy` em muitas consultas; refazer depois para: SQL injection, DDoS, XSS, DMZ, OSI, nuvem, ransomware, botnet, OAuth, SAML, Diffie-Hellman, chave pública. Ainda sem figura: cerca de 35 páginas dos domínios 2 e 3, e fundamentos.

## Extras: ISO/IEC 27000 e NIST CSF (21/12/2026)

- **Vídeos em português (21/12/2026):** família ISO (Marcos Assi, 2022, anterior à revisão da 27001/27002), 27001 (Código Fonte TV), 27002:2022 e CSF 2.0 (Guru De Risco), perfis e tiers (Blue Team Academy, 49 min, só alguns trechos). Não assisti aos vídeos inteiros: conferi título, canal e duração. O vídeo de "Aron Lange" foi descartado porque o título original é em inglês.
- **Fatos de memória a conferir no texto oficial** (ISO é pago; o site da ISO bloqueia robôs): títulos das normas 27003 a 27037, contagem 37/8/14/34 e os 11 controles novos (conferidos em fontes secundárias), "prazo de transição terminou em 31/10/2025", validade de 3 anos da certificação e etapas 1 e 2, os cinco atributos da 27002 e os cinco passos de uso do CSF 2.0 (síntese).
- **CSF 2.0:** 6 funções, 22 categorias e 106 subcategorias conferidas em fontes secundárias; a tradução oficial em português do CSWP 29 está na seção de referências.
- Figuras próprias (5): família ISO, ciclo do SGSI, Anexo A, funções do CSF, perfis e níveis.

### Figuras externas, 2ª rodada (21/12/2026)
- Adicionadas (Commons, com legenda, fonte e referência no texto): DDoS com botnet (LGPL) e on-path/MITM (CC BY-SA 3.0; arquivo simplificado para manter só Alice, Mallory e Bob) em `ameacas/ataques-fisicos-e-rede`; assinatura digital (CC BY-SA 3.0) em `fundamentos/nao-repudio`. Legenda do componente `Figura` aceita HTML, não Markdown.
- Imagens do Commons com vários idiomas usam `<switch systemLanguage>`: conferir no navegador qual idioma aparece e, se preciso, deixar só o rótulo em latim.
- Usadas também: botnet em 4 quadros (CC BY-SA 3.0) em `ameacas/vetores-iot-ot-fisico-sinal` e aperto de mão do TLS 1.3 (domínio público) em `fundamentos/cripto-niveis-transporte`. Candidatas ainda não usadas: `DMZ network diagram 1 firewall.svg`, `Diffie-Hellman Key Exchange.svg`, `Public key encryption.svg`, `Kerberos.svg`, `Saml2-browser-sso-redirect-post.png`, `Osi-model-jb.svg`, `Cloud computing.svg`, `SSL handshake with two way authentication with certificates.svg` (todas com licença livre). Para ver a imagem antes de escrever a legenda, baixar a miniatura PNG (`Special:FilePath/ARQUIVO?width=900`) e abrir com a ferramenta de leitura de imagens, em vez de abrir o SVG no navegador.
- Ainda sem figura: ~32 páginas dos domínios 2 a 5 (SQL injection, XSS, ransomware, OAuth/SAML, RPO/RTO sem arquivo encontrado).

### Figuras externas, 3ª rodada (21/12/2026): 13 figuras explicativas
- SYN flood e ARP poisoning (`ameacas/ataques-fisicos-e-rede`); sinais de um e-mail de phishing (`ataques-engenharia-social`); estouro de buffer, escalada de privilégio e replay (`ataques-aplicacao-credenciais`); anéis da CPU para rootkit (`ataques-malware`); Intrusion Kill Chain (`ataques-indicadores-comprometimento`); linha do tempo do dia zero (`vulnerabilidades-aplicacao-codigo-so`); níveis de um sistema de controle industrial (`iac-microsservicos-ot`); RPO e RTO (`resiliencia-testes-dr-bc`); arquitetura de um SIEM (`monitoramento-atividades`); defesa em profundidade como cebola (`defesa-em-profundidade`).
- Método: artigos da Wikipédia em inglês listam as imagens (`prop=images`), a API do Commons dá licença e miniatura de 960 px; abrir a miniatura com a leitura de imagens antes de escrever a legenda.
- O servidor `upload.wikimedia.org` devolve 429 (limite de requisições) quando se baixa muita coisa em sequência. Alternativa que funcionou: usar a miniatura PNG de 960 px já baixada (`iiurlwidth`), suficiente para a largura de 640 px da figura. SVG de miniatura vira PNG, então não há rótulo a corrigir.
- Candidatas boas ainda sem página: Kerberos, OAuth (`Without-oauth.svg`, `Abstract-flow.svg`), SAML, OSI, DMZ, PKI, SDN, honeypot, clickjacking, cadeia de suprimentos (`Supply chain network.png` é muito larga). Escolhi não usar a `Race condition.svg` (é um circuito lógico, não de software) nem a `Simple rainbow search.svg` (difícil para iniciantes).

### Figuras externas, 4ª rodada (21/12/2026): +8 figuras
- Tokenização em pagamento móvel (`dados-metodos-protecao`), SPF (`controles-aplicacao-email-so`), autenticação 802.1X (`controles-endpoint-nac-mdm`), matriz e registro de riscos (`risco-tratamento-registro`), envenenamento de dados e injeção de prompt (`ia-ataques-ao-modelo`), fases do IAM (`gestao-identidade`) e modelo do RBAC (`controles-acesso-hardening-sandbox`).
- Não usadas: proxy e proxy reverso (`Proxy concept en.svg`, `Reverse proxy h2g2bob.svg`; nenhuma página do site explica proxy a fundo, só o glossário), controle de versão (`Revision controlled project visualization.svg`, muito estreita para o texto caber) e fotos de tokens de MFA.
- Total de figuras externas (Commons): 26. Ainda sem nenhuma figura: cerca de 20 páginas (mudanças em `fundamentos/`, motivações, vetores, vulnerabilidades de cripto e de sem fio, dados em ciclo de vida e papéis, consideracoes-tecnicas-negocio, governança, terceiros, conformidade, auditoria, zero trust, `o-que-e-seguranca-da-informacao`).

### Figuras próprias, 5ª rodada (21/12/2026): +10 diagramas SVG
- Cadeia do vocabulário de risco (`o-que-e-seguranca-da-informacao`), ciclo de vida dos dados, controlador × operador × suboperador, ambientes de mudança, lista de permissão × negação, escada da extorsão, cadeia de suprimentos, decisão do Zero Trust, ciclo de gestão de vulnerabilidades e disponibilidade em «noves» (barras em escala logarítmica).
- Ainda sem figura: `ia-riscos-de-uso`, `vetores-navegador-rede-acesso-endpoint`, `vulnerabilidades-cripto-credenciais-identidade`, `vulnerabilidades-semfio-movel-llm`, `vulnerabilidades-sistemas-configuracao`, `mudancas-documentacao`, as quatro páginas de `programa/` (auditoria, conformidade, governança, terceiros).

### Figuras próprias, 6ª rodada (21/12/2026): +10 diagramas SVG
- Riscos de uso de IA, portas de entrada (navegador, rede, acesso remoto, endpoint), IdP como ponto único (Golden SAML), mapa sem fio/Bluetooth/NFC/RFID, categorias de sistemas fora de gestão, controle de versão (ramo, mesclagem, reversão), auditorias internas × externas, seis consequências da não conformidade, mapa de políticas (PSI) e componentes das ROE.
- Com isso **todas as páginas de conteúdo têm ao menos uma figura**.

## Rodada 7: ISO/IEC 27000, 27001, 27002 e 27005 detalhadas
- 9 páginas novas em Extras (E1): conceitos da 27000, cláusulas 4–7 e 8–10 da 27001, SoA e certificação, 27002 (organizacionais, pessoas e físicos, tecnológicos), 27005 (processo; abordagens e cenários).
- 9 diagramas próprios; quiz E1 passou de 9 para 25 questões; vídeo da 27005 (TIexames).
- Pendente: conferir edição vigente da 27000 (2026) e da versão ABNT da 27005.

## Rodada 8: "Segundo o NIST"
- Definições do glossário do CSRC (tradução livre, com a fonte) em 34 páginas de conceito, somando 40 páginas com a caixa. Páginas sem termo adequado no NIST (atores, motivações, malware etc.) ficaram sem.
