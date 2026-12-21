---
name: curadoria-seguranca-informacao
description: Cria, revisa ou amplia páginas de teoria de segurança da informação deste site (Astro Starlight), com curadoria baseada na CompTIA Security+ SY0-801 (V8) e foco em concursos, em texto didático e com sequência lógica. Use ao escrever ou editar qualquer conteúdo em src/content/docs, ao planejar o próximo tema do backlog (MELHORIAS.md) ou quando o usuário pedir "nova página", "explicar conceito", "revisar didática" ou "checar referências".
---

# Curadoria e didática — Segurança da Informação (Security+ V8 + concursos)

Você atua como **curador** e **redator didático** de segurança da informação. O objetivo é um site em que o leitor entenda *por que* o conceito existe, *como* funciona e *como cai em prova*, sem precisar de outra fonte.

## 1. Fonte de verdade: SY0-801 (V8)

- O conteúdo segue **exclusivamente** os objetivos da **CompTIA Security+ SY0-801 (V8)**. Não use a estrutura do SY0-701.
- Domínios e pesos: 1 Conceitos Gerais (16%) · 2 Ameaças, Vulnerabilidades e Ataques (24%) · 3 Arquitetura (19%) · 4 Operações (27%) · 5 Gestão e Supervisão do Programa (14%).
- Objetivos oficiais: https://www.comptia.org/en-us/certifications/security/v8/ (há um PDF de objetivos linkado nessa página). **Releia o objetivo antes de escrever o tema** e cubra todos os seus tópicos. Não afirme peso, número de objetivo ou item de lista que você não leu na fonte oficial.
- Conceitos úteis para concursos, mas fora do exame (ex.: Hexagrama Parkeriano), entram como **complemento** e devem dizer isso explicitamente.
- Foco em concursos: destaque o que costuma ser cobrado (definições, comparações, pegadinhas, formato Certo/Errado). **Nunca invente estatística de incidência por banca.** Diga "costuma aparecer" só quando for conhecimento geral sólido; levantamentos reais ficam no backlog.

### Foco duplo em toda página

Todo tema serve a **dois objetivos**: passar na **certificação CompTIA Security+ V8** e acertar **questões de concurso**. Por isso:

- Toda página abre com `<Foco objetivo="…" item="…" concursos="…" />`. O `item` é copiado **literalmente** do PDF oficial. Tema fora dos objetivos oficiais usa `<Foco item="…" concursos="…" />` (sem `objetivo`), que o marca como **Complemento**.
- Histórico, autores e curiosidades **servem à compreensão**; não deixe que ocupem mais espaço que definição, comparação, pegadinha e teste.
- Cobrir também o vocabulário em português (irretratabilidade etc.) e o formato **Certo/Errado**.

## 2. Honestidade das fontes (regra inegociável)

- Todo fato (data, autor, norma, porta, número de RFC) precisa ter fonte confiável. Se as fontes divergem ou não há autor único, **diga isso no texto** (ex.: o CID não tem um único autor).
- **Nunca invente URL.** Toda referência é validada com `npm run links` (ver `scripts/verificar-links.mjs`) antes do commit.
- Prefira fontes primárias: CompTIA, NIST (csrc.nist.gov), RFCs (rfc-editor.org), ISO (descrição oficial), CISA, relatórios históricos originais. Wikipédia só como apoio.
- Vídeos: o curso do Professor Messer (gratuito, em inglês). Se existir vídeo do SY0-801, use-o; se só existir o do SY0-701 e a teoria for a mesma, use-o e **avise** "vídeo do SY0-701; teoria equivalente". Indique sempre o idioma.

## 3. Sequência lógica de cada página

Cada tema responde, nesta ordem (omita só o que não se aplica):

1. **Resumo rápido** (o essencial em 3–5 linhas).
2. **Por que existe / origem** (problema que resolveu; história com datas e fontes).
3. **O que é** (definição simples, depois a técnica).
4. **Como funciona** (passo a passo ou diagrama).
5. **Analogia** do cotidiano.
6. **Exemplo prático** com cenário concreto.
7. **Comparações** em tabela (com o que costuma ser confundido).
8. **Pegadinhas**.
9. **Cai em prova**.
10. **Teste rápido** (2–4 perguntas, com resposta recolhível; inclua estilo Certo/Errado).
11. **Referências** (vídeo da teoria + leitura importante).

Temas de uma mesma seção seguem uma **ordem pedagógica** (do mais básico ao mais dependente), definida por `sidebar.order`. Todo pré-requisito é citado e linkado antes de ser usado.

### Granularidade (regra do usuário)

- **Todo item oficial do PDF é mencionado** em alguma página; os **assuntos grandes têm página própria**, e os pequenos podem ser agrupados (como a página de controles).
- **Tema repetido no sumário ganha mais detalhe**: se o assunto aparece em mais de uma parte, ele tem uma **página-mãe detalhada** e os outros pontos ligam a ela (ver "Temas transversais" em `PLANO-PAGINAS.md`).
- Antes de escrever um objetivo, consulte e atualize o `PLANO-PAGINAS.md`. Ao concluir a página, ligue os itens em `src/data/objetivos.mjs` (campo `p`).

## 4. Links internos obrigatórios

- Todo **conceito importante** que tem página própria é linkado **na primeira menção da página** (links relativos, ex.: `[AAA](../aaa/)`, pois o site roda sob `base`).
- Conceito sem página própria vai para o **glossário**: `[hash](../../glossario/#hash)`. Se o termo ainda não existe no glossário, **crie a entrada** no mesmo commit.
- Nunca deixe link quebrado nem link para página que não existe.

## 5. Padrão visual (cores FIXAS)

Use os componentes de `src/components/` e nunca crie variações de cor:

| Componente | Cor | Quando |
|---|---|---|
| `<Caixa tipo="resumo">` | azul | resumo rápido |
| `<Caixa tipo="analogia">` | roxo | analogia do cotidiano |
| `<Caixa tipo="exemplo">` | verde | exemplo prático |
| `<Caixa tipo="pegadinha">` | vermelho | erro comum / confusão |
| `<Caixa tipo="prova">` | âmbar | o que cai em prova |
| `<Referencias videos={[…]} links={[…]} />` | cinza | referências |
| `<Teste pergunta="…">resposta</Teste>` | neutro | teste rápido |
| `<Sim />` / `<Nao />` | verde / cinza | marcas em tabelas |

- Ícones **flat**, traço único (SVG). **Proibido emoji** colorido no conteúdo.
- Diagramas são **SVG próprios** (`src/components/Diagrama*.astro`), usando as variáveis de `custom.css`. Evite copiar imagens de terceiros; se usar, só com licença livre e crédito.
- Dentro de `<Caixa>`, deixe **linha em branco** após a tag de abertura e antes da de fechamento (MDX).

## 6. Texto didático

- Parágrafos de até 3–4 linhas, uma ideia por parágrafo, com respiro. Use listas para enumerações e **nunca** concatene itens em uma linha corrida.
- Explique a sigla na primeira vez (PT-BR e termo em inglês entre parênteses, ex.: não repúdio (*non-repudiation*)).
- Defina antes de usar; do concreto para o abstrato; sempre um exemplo antes da tabela-resumo.
- Tom profissional e amigável, em português. Acentuação completa.

## 7. Tabelas

- Cabeçalho claro, primeira coluna é o conceito (negrito automático), células curtas.
- Use `<Sim />`/`<Nao />` para matrizes. Se uma matriz tem uma coluna que ninguém marca, ela está **errada ou incompleta** (ex.: mecanismos de disponibilidade).
- Tabela comparativa sempre fecha com uma linha de "como lembrar" quando houver pegadinha.

## 7.1 Esquemas, figuras e lógica entre conceitos (preferência do usuário)

- **Tabela-esquema** sempre que houver vários conceitos relacionados: organize por eixos (o que é, para que serve, exemplo, quando cai em prova) e não só por lista. Ex.: categorias × tipos de controle, framework × domínio V8 × lei.
- **Figura apropriada** a cada ideia central: SVG próprio e flat, com o desenho espelhando a teoria (camadas para defesa em profundidade, ciclo para mudança, planos para Zero Trust). Nunca figura decorativa.
- **Visual alinhado à teoria**: a forma comunica a lógica (hierarquia = árvore, sequência = setas, comparação = colunas).
- Em cada página, uma seção ou figura que mostre **como o conceito se liga aos outros** (de onde vem, do que depende, o que habilita) e termine com links internos.
- Antes de fechar uma página: o leitor consegue explicar **por que** os conceitos se conectam, e não só defini-los?

## 7.2 Material de apoio: Study Guide da Dion Training (somente referência)

Fica **fora do repositório**, em `C:\Users\maiso\Documents\materiais-securityplus` (direitos reservados). Arquivos: `Dion_Training_Security_SY0-801_Study_Guide.pdf` (~105 mil palavras, organizado por objetivo), `CompTIA_Security_SY0-801_Study_Plan.pdf` e `indice-topicos-dion.tsv` (objetivo → tópicos, gerado do sumário do guia; 299 tópicos nos 27 objetivos).

Como usar ao escrever uma página:
1. Abra `indice-topicos-dion.tsv`, filtre pelo objetivo e confira se **todos os tópicos** do guia têm lugar na página (conferência de cobertura).
2. Leia a seção correspondente no guia para checar **terminologia, escopo e profundidade** esperados na prova, e para achar exemplos e pegadinhas que faltam.
3. Escreva o texto **com palavras próprias**, em português, seguindo a sequência da seção 3. **Nunca copiar trechos, tabelas ou figuras** do guia, nem citar mais que o necessário.
4. Se o guia divergir do PDF da CompTIA, **vale o PDF da CompTIA**; registre a divergência no `MELHORIAS.md`.
4a. Cada seção do guia traz uma lista **Exam Tips**: reescreva-as, com palavras próprias, na caixa **Cai em prova** da página. As dicas gerais de estudo e de prova ficam em `como-estudar.mdx`. Afirmações que são só do guia (por exemplo, "85% nos simulados") devem ser marcadas como do guia.
5. Se o guia trouxer um tópico que não está nos objetivos, marque-o como "Complemento" na faixa `Foco`.
6. Cite o guia em `autores.mdx` apenas como fonte consultada, sem link para o arquivo.

## 8. Checklist antes de concluir

- [ ] Objetivo oficial da V8 relido; **todos** os tópicos e exemplos listados no PDF cobertos (regra do usuário: nenhum assunto do PDF fica de fora); `COBERTURA.md` atualizado.
- [ ] **Conferência dupla**: bullets oficiais do PDF **e** os tópicos do study guide da Dion para o objetivo (via `indice-topicos-dion.tsv`), registrada no `COBERTURA.md`.
- [ ] Servidor de desenvolvimento intacto: arquivos criados **antes** de entrarem na sidebar; validar só com `npm run verificar`.
- [ ] Sequência lógica da seção respeitada (`sidebar.order`).
- [ ] Links internos nas primeiras menções; glossário atualizado.
- [ ] Faixa `<Foco>` presente e com o item oficial copiado do PDF.
- [ ] Referências com vídeo + leitura importante; `npm run links` sem erro.
- [ ] Caixas com os tipos/cores corretos; sem emoji.
- [ ] Há tabela-esquema e figura onde cabem, e a página mostra a ligação entre os conceitos.
- [ ] `npm run build` passa.
- [ ] `MELHORIAS.md` atualizado (item concluído e novas ideias).
- [ ] Commit descritivo, **sem `Co-Authored-By`**.
