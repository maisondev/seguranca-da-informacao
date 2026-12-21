# Segurança da Informação

Teoria de segurança da informação **em português**, organizada pelos **27 objetivos oficiais da CompTIA Security+ SY0-801 (V8)** e voltada ao que mais aparece em **concursos públicos brasileiros**. Cada tema segue a mesma sequência didática: resumo, origem, definição, analogia, exemplo, comparação, pegadinhas, "cai em prova", teste rápido e referências.

**Leia online:** <https://maisondev.github.io/seguranca-da-informacao/>

[![Deploy](https://github.com/maisondev/seguranca-da-informacao/actions/workflows/deploy.yml/badge.svg)](https://github.com/maisondev/seguranca-da-informacao/actions/workflows/deploy.yml)

> Projeto independente de estudo. **Não é afiliado nem endossado pela CompTIA.** "CompTIA" e "Security+" são marcas de seus respectivos titulares.

---

## Sumário

- [Para quem é](#para-quem-é)
- [O que você encontra](#o-que-você-encontra)
- [Andamento do conteúdo](#andamento-do-conteúdo)
- [Como cada página é construída](#como-cada-página-é-construída)
- [Rodando localmente](#rodando-localmente)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Qualidade e verificações](#qualidade-e-verificações)
- [Fontes e honestidade](#fontes-e-honestidade)
- [Roadmap](#roadmap)
- [Como contribuir](#como-contribuir)
- [Licença](#licença)

## Para quem é

- Quem estuda para a certificação **Security+ SY0-801 (V8)** e quer o conteúdo em português.
- Quem se prepara para **concursos** com segurança da informação no edital (definições, comparações, pegadinhas, questões Certo/Errado).
- Quem quer **entender a lógica entre os conceitos**, e não só decorar siglas.

## O que você encontra

- **Sumário pelos 27 objetivos oficiais**, com todos os itens do documento da CompTIA e o status de cada um.
- **Páginas didáticas** com tabelas-esquema, figuras próprias e caixas de cor fixa: resumo (azul), analogia (roxo), exemplo (verde), pegadinha (vermelho) e "cai em prova" (âmbar).
- **Vídeo no início** das páginas, quando há curso gratuito de referência (Professor Messer), e links para fontes primárias (NIST, RFCs, CISA, MITRE).
- **Glossário** com links automáticos a partir de qualquer página.
- **Testes rápidos** ao fim de cada tema, incluindo o formato **Certo/Errado**.
- Página [Como estudar e fazer a prova](https://maisondev.github.io/seguranca-da-informacao/como-estudar/), com formato do exame, estratégia para questões práticas (PBQ) e palavras-gatilho.
- **Busca** local (Pagefind), sem servidor.

## Andamento do conteúdo

| Domínio | Peso no exame | Situação |
|---|---|---|
| 1. Conceitos Gerais de Segurança | 16% | Escrito |
| 2. Ameaças, Vulnerabilidades e Ataques | 24% | Em andamento |
| 3. Arquitetura de Segurança | 19% | Planejado |
| 4. Operações de Segurança | 27% | Planejado |
| 5. Gestão e Supervisão do Programa | 14% | Planejado |

O status por item está no sumário da página inicial e na matriz [`COBERTURA.md`](COBERTURA.md). As prioridades estão em [`MELHORIAS.md`](MELHORIAS.md), e o planejamento de páginas por objetivo em [`PLANO-PAGINAS.md`](PLANO-PAGINAS.md).

## Como cada página é construída

1. **Faixa "Foco"**: o item oficial do PDF da CompTIA e o que costuma cair em concurso.
2. **Resumo**, **origem/definição**, **como funciona**, **analogia** e **exemplo**.
3. **Tabelas e figuras** que espelham a lógica do tema.
4. **Pegadinhas** e **"cai em prova"**.
5. **Como isso se liga** aos outros conceitos (com links).
6. **Teste rápido** e **referências**.

Regras de conteúdo:

- Todo item oficial é **mencionado**; os assuntos **grandes ganham página própria**, e os pequenos são agrupados.
- O que aparece em **mais de um objetivo** ganha uma **página-mãe detalhada**, e os demais pontos ligam a ela.
- Termos em inglês só quando consagrados (Zero Trust, phishing, ransomware...).

## Rodando localmente

Requisitos: **Node.js 22** ou superior.

```bash
npm install
npm run dev        # http://localhost:4321
```

| Comando | Para que serve |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera o site estático em `dist/` |
| `npm run preview` | Serve o build para conferência |
| `npm run glossario` | Cria os links do glossário nas páginas |
| `npm run verificar` | Confere o glossário, faz o build e valida os links internos |
| `npm run links` | Confere se as URLs externas respondem |
| `npm run validar` | Valida o banco de questões |

## Estrutura do repositório

```text
src/
  content/docs/        páginas (MDX) por domínio, glossário e páginas de apoio
  components/          caixas, figuras (SVG), player de vídeo e sumário
  data/                objetivos oficiais, vídeos e banco de questões
  styles/custom.css    identidade visual
scripts/               verificações (glossário, links, questões)
.github/workflows/     deploy automático no GitHub Pages
COBERTURA.md           matriz item oficial × página
MELHORIAS.md           backlog priorizado
PLANO-PAGINAS.md       planejamento de páginas por objetivo
```

Stack: [Astro](https://astro.build/) + [Starlight](https://starlight.astro.build/), site estático hospedado no GitHub Pages.

## Qualidade e verificações

- `npm run verificar` precisa passar antes de qualquer publicação: **links internos sem quebra**, glossário linkado e build sem erro.
- `npm run links` confere as **URLs externas**. Nenhuma referência é incluída sem ter sido aberta.
- A cada objetivo, o texto é conferido **duas vezes**: contra os itens do PDF oficial e contra um guia de estudo de mercado, usado **só como referência de escopo**.

## Fontes e honestidade

- A **fonte de verdade** são os objetivos oficiais da SY0-801 (V8), publicados pela CompTIA.
- Quando uma fonte divergir do PDF oficial, **vale o PDF**, e a divergência fica registrada.
- Datas, normas, versões e casos reais só entram com fonte. Onde algo não pôde ser confirmado, a página avisa.
- Materiais de terceiros com direitos reservados (guias comerciais) **não estão no repositório** e **não são copiados**: o texto é escrito com palavras próprias.
- Os vídeos são do curso gratuito do **Professor Messer** (em inglês), incorporados do YouTube em modo de privacidade reforçada. Enquanto não existe vídeo do SY0-801, usa-se o do SY0-701, com a teoria equivalente, e isso é avisado.

## Roadmap

Os próximos passos estão no [`MELHORIAS.md`](MELHORIAS.md). Em resumo:

- Concluir os domínios 2, 3, 4 e 5.
- Banco de questões com **quiz** e **flashcards**, em vários níveis de dificuldade.
- **Simulados** e questões práticas (PBQ).
- Frameworks (NIST, OWASP, CIS Controls, MITRE ATT&CK) e **legislação brasileira**.
- Referências em português para os temas sem vídeo do Messer.

## Como contribuir

Correções e sugestões são bem-vindas, principalmente:

- **Erros de conteúdo** (diga a página e a fonte que corrige).
- **Links quebrados** ou fontes melhores.
- **Pegadinhas e questões** de concursos que ajudem o estudo.

Abra uma *issue* descrevendo o ponto. Para mudanças maiores, converse antes. Mantenha o português com acentuação completa e siga as regras de conteúdo acima.

## Licença

A licença ainda será definida. Enquanto isso, todos os direitos sobre o conteúdo original deste repositório são reservados ao autor.
