# MELHORIAS — Backlog do site de Segurança da Informação

Base: **CompTIA Security+ SY0-801 (V8)** + foco em concursos. Priorizado por **utilidade ÷ esforço**.
Marque `[x]` ao concluir; novas ideias entram na prioridade adequada.
Padrão de escrita e checklist: skill `.claude/skills/curadoria-seguranca-informacao/SKILL.md`.

Legenda: **P0** fazer já · **P1** próximo · **P2** depois · **P3** ideias

---

## Roadmap de conteúdo (objetivos oficiais da V8)

Fonte: PDF de objetivos linkado em https://www.comptia.org/en-us/certifications/security/v8/

| # | Domínio | Peso | Status |
|---|---------|------|--------|
| 1 | Conceitos Gerais de Segurança | 16% | 🟡 1.1 em andamento |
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
  - [ ] CAB, aprovação, responsáveis, partes interessadas, análise de impacto, testes, plano de retorno (*backout*), *fail forward*, janela de manutenção, POPs/SOPs
  - [ ] Implicações técnicas: listas de permissão/negação, atividades restritas, indisponibilidade, reinício, sistemas legados, dependências
  - [ ] Documentação (diagramas, políticas e procedimentos) e controle de versão
- **1.3 Soluções criptográficas**
  - [ ] PKI (chave pública e privada, custódia de chaves), certificados (AC, CRL, OCSP, autoassinado, raiz de confiança, CSR, curinga)
  - [ ] Criptografia simétrica × assimétrica, níveis (disco, partição, arquivo, volume, banco, registro), troca de chaves, tamanho de chave
  - [ ] Assinatura digital, *salting*, hash, ofuscação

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

### Navegação
- [x] Sidebar explícita, agrupada por objetivo oficial da V8 e numerada na ordem pedagógica
- [x] Página de visão geral com **trilha de estudo** e pré-requisitos
- [x] Breadcrumb no topo de cada página
- [x] Anterior/próximo no rodapé (segue a ordem da sidebar)
- [ ] Indicar na sidebar o que está "em breve" (1.2, 1.3 e domínios 2–5)
- [ ] Links "Veja também" no fim de cada página (conceitos relacionados)
- [ ] Botão "voltar ao topo" e âncoras compartilháveis nos títulos

### Publicação
- [x] Repositório público e deploy automático no GitHub Pages
- [ ] Rodar `npm run links` e `npm run build` no GitHub Actions antes do deploy

## P1 — Próximo

- [ ] **Questões de fixação** por tema (Certo/Errado no estilo Cebraspe + múltipla escolha) com gabarito comentado
- [ ] **Vídeos em português** para cada tema (hoje há só vídeos em inglês do Professor Messer)
- [ ] Trocar os vídeos do SY0-701 pelos do **SY0-801** assim que o curso do Messer publicar as URLs
- [ ] Mapa de progresso salvo no navegador (marcar tema como lido, `localStorage`)
- [ ] **Flashcards** por tema (revisão espaçada simples)
- [ ] Mapeamento **Security+ V8 ↔ editais de concurso** (PF, Receita, TCU, BACEN, tribunais, TI de estados)
- [ ] Página de **normas e leis**: LGPD, Marco Civil, ISO/IEC 27001, 27002, 27005, NIST CSF, política de segurança do governo federal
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

## Decisões já tomadas

- **Stack:** Astro + Starlight (TypeScript, Markdown/MDX, busca Pagefind, quase nenhum JavaScript no cliente).
- **Hospedagem:** GitHub Pages, deploy por GitHub Actions a cada push na `main`.
- **Node:** 22 (`.nvmrc`). Node 16 não roda o Astro.
- **Imagens:** SVG próprios, para evitar problema de licença e manter o peso baixo.
- **Commits:** sem `Co-Authored-By`.
