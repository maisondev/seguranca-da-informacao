# Plano de páginas por objetivo

Regra do usuário: **todo item oficial do PDF é mencionado** em alguma página, e os **assuntos grandes têm página própria**. Os pequenos podem ser agrupados (como em "controles"). Ao terminar uma página, ligue-a aos itens no `src/data/objetivos.mjs` (campo `p`).

Critério para "grande": tem muitos subitens, é cobrado com frequência em provas ou exige explicação em várias etapas (definição, funcionamento, comparação). Os pequenos entram numa página-irmã, com seção própria e título na tabela de conteúdo.

Os objetivos dos domínios 3, 4 e 5 serão planejados quando forem abertos. Domínio 1 já escrito: ver `COBERTURA.md`.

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
| | 12. Engenharia social | 8 itens |
| | 13. Indicadores de comprometimento | 12 itens |
| | 14. Ataques a aplicações e a credenciais | 6 + 5 itens |
| **2.6** | 15. Ameaças e vulnerabilidades da inteligência artificial | 13 itens |

Ordem de escrita (didática): 2.2 (quem ataca e por quê), 2.1 (como medir), 2.3 e 2.4 (por onde entram), 2.5 (o que se observa) e 2.6.
