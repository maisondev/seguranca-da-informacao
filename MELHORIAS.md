# MELHORIAS — Backlog do site de Segurança da Informação

Priorizado por **utilidade ÷ esforço**. Marque `[x]` ao concluir. Novas ideias entram na prioridade adequada.

Legenda: P0 = fazer já · P1 = próximo · P2 = depois · P3 = ideias

---

## Roadmap de conteúdo (organização CompTIA Security+ SY0-701)

| # | Domínio | Peso no exame | Status |
|---|---------|---------------|--------|
| 1 | Conceitos Gerais de Segurança (**Fundamentos**) | 12% | 🟡 em andamento |
| 2 | Ameaças, Vulnerabilidades e Mitigações | 22% | ⬜ |
| 3 | Arquitetura de Segurança | 18% | ⬜ |
| 4 | Operações de Segurança | 28% | ⬜ |
| 5 | Gerenciamento e Supervisão de Programa de Segurança (GRC) | 20% | ⬜ |

### Fundamentos (Domínio 1)
- [x] Tríade CID + autenticidade e não repúdio
- [x] AAA (autenticação, autorização, contabilização) e fatores de autenticação
- [x] Categorias e tipos de controles
- [x] Zero Trust
- [ ] Criptografia: simétrica × assimétrica, hash, assinatura digital, PKI (cai muito em prova)
- [ ] Gerenciamento de mudanças
- [ ] Segurança física e tecnologias de engano (honeypot, honeynet)
- [ ] Gap analysis

---

## P0 — Fazer já
- [ ] **Marcação "Cai em prova"** padronizada em todas as páginas (já existe o componente; revisar com bancas reais: Cebraspe, FGV, FCC, Vunesp)
- [ ] **Questões de fixação** ao final de cada tema (modelo certo/errado do Cebraspe + múltipla escolha)
- [ ] **Busca** global por conceito (índice gerado a partir das páginas)
- [ ] **Glossário** PT-BR ↔ EN (ex.: irretratabilidade = non-repudiation), com link para o tema
- [ ] Revisão de fontes: citar norma/ referência (NIST, ISO/IEC 27001/27002, ABNT) em cada tema

## P1 — Próximo
- [ ] **Mapa de estudo** com progresso salvo no navegador (checklist por tema, `localStorage`)
- [ ] **Navegação anterior/próximo** no fim de cada página
- [ ] **Índice lateral (TOC)** automático por página
- [ ] Mapeamento **Security+ ↔ editais de concurso** (PF, Receita, TCU, BACEN, tribunais, TI de estados)
- [ ] **Flashcards** por tema (revisão espaçada simples)
- [ ] **Tabelas comparativas** (ex.: RADIUS × TACACS+, simétrica × assimétrica) com versão para impressão
- [ ] Página de **normas e leis**: LGPD, Marco Civil, ISO 27001/27002/27005, NIST CSF, PNSI/PSI do governo

## P2 — Depois
- [ ] Modo escuro/claro com alternância manual (hoje segue o sistema)
- [ ] **Simulado cronometrado** por domínio
- [ ] **Resumo de 1 página** (PDF imprimível) por domínio
- [ ] **Exemplos práticos/cenários** ("você é analista e…") em cada tema
- [ ] Diagramas SVG (CID, Zero Trust, PKI, handshake TLS)
- [ ] Acessibilidade: auditoria WCAG AA, navegação por teclado, `prefers-reduced-motion`
- [ ] SEO e compartilhamento (meta tags, Open Graph)
- [ ] Deploy automatizado (GitHub Pages)

## P3 — Ideias
- [ ] Trilhas: "30 dias para PF", "Security+ em 8 semanas"
- [ ] Estatística de incidência por tema × banca (exige levantamento próprio de questões)
- [ ] Laboratórios guiados (Wireshark, nmap, hashcat em ambiente controlado)
- [ ] Marcadores/anotações do usuário por página
- [ ] Versão em inglês dos termos para quem vai fazer a certificação
