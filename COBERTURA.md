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

Sete páginas criadas (20/12/2026). Tópicos do guia da Dion a cobrir (conferir com o PDF da CompTIA, que lista PKI, certificados, criptografia, assinatura digital, *salting*, hash e ofuscação):

| Tópico | Situação |
|---|---|
| Criptografia simétrica × assimétrica | ✅ |
| Algoritmos de criptografia e tamanho de chave | ✅ |
| Níveis de criptografia (disco, partição, arquivo, volume, banco, registro) | ✅ |
| *Hashing* e *salting* | ✅ |
| Infraestrutura de chaves públicas (PKI) | ✅ |
| Autoridades certificadoras | ✅ |
| Certificados digitais (CSR, curinga, autoassinado, CRL, OCSP) | ✅ |
| Ciclo de vida do certificado | ✅ |
| Assinaturas digitais | ✅ |
| Gestão de chaves (custódia de chaves) | ✅ |
| Criptografia em trânsito e troca de chaves | ✅ |
| Ferramentas criptográficas | ✅ |
| Ofuscação | ✅ |

## Domínios 2 a 5

Pendentes de cruzamento. O índice `indice-topicos-dion.tsv` (fora do repositório) lista 299 tópicos, com destaque para 2.5 (50 tópicos) e 4.1 (19 tópicos).
