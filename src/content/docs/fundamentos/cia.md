---
title: Tríade CID (CIA)
description: Confidencialidade, Integridade e Disponibilidade, mais autenticidade e não repúdio.
sidebar:
  order: 1
---

:::note[Resumo rápido]
**C**onfidencialidade = só quem pode vê. **I**ntegridade = ninguém alterou indevidamente. **D**isponibilidade = acessível quando preciso. Em provas brasileiras aparecem também **autenticidade** e **irretratabilidade** (não repúdio).
:::

## Os três pilares

| Pilar | Pergunta que responde | Mecanismos típicos | Ataque que viola |
|---|---|---|---|
| **Confidencialidade** (*Confidentiality*) | Quem pode ver? | Criptografia, controle de acesso, MFA, classificação da informação | Vazamento, *sniffing*, engenharia social |
| **Integridade** (*Integrity*) | Mudou sem autorização? | Hash, assinatura digital, controle de versão, permissões de escrita | Adulteração (*tampering*), injeção, *man-in-the-middle* com alteração |
| **Disponibilidade** (*Availability*) | Está acessível quando preciso? | Redundância, *backup*, RAID, *failover*, balanceamento de carga, plano de recuperação de desastres | DoS/DDoS, *ransomware*, falha de energia |

:::tip[Exemplo prático]
Um hospital cifra os prontuários (confidencialidade), registra o hash de cada laudo para detectar alteração (integridade) e mantém dois *data centers* com replicação (disponibilidade).
:::

## Propriedades que complementam a tríade

- **Autenticidade:** garantia de que a informação (ou o emissor) é genuína e de que a origem é quem diz ser.
- **Não repúdio / irretratabilidade** (*non-repudiation*): o autor não consegue negar que realizou a ação. Depende de assinatura digital e de registros (*logs*) confiáveis.

## Qual mecanismo garante o quê?

| Mecanismo | Confidencialidade | Integridade | Autenticidade | Não repúdio |
|---|:-:|:-:|:-:|:-:|
| Criptografia (simétrica ou assimétrica) | ✅ | — | — | — |
| Função de hash | — | ✅ | — | — |
| Assinatura digital | — | ✅ | ✅ | ✅ |
| *Backup* e redundância | — | — | — | — (apoia **disponibilidade**) |

:::caution[Pegadinhas clássicas]
- **Hash não garante confidencialidade.** Ele só permite detectar alteração.
- **Criptografar não é, por si só, garantir integridade.** Um dado cifrado pode ser corrompido ou substituído.
- **Assinatura digital não oculta o conteúdo**; ela prova autoria e integridade.
- **Ransomware** atinge principalmente a **disponibilidade** (e, com extorsão por vazamento, também a confidencialidade).
:::

:::tip[Cai em prova]
Questões de estilo certo/errado costumam trocar o pilar violado em um cenário (por exemplo, atribuir um DDoS à confidencialidade). Pratique identificar **o que foi comprometido** antes de olhar as alternativas. O vocabulário "CID + autenticidade + irretratabilidade" é recorrente em temas de segurança da informação.
:::

## Referências

- ISO/IEC 27001 e 27002: definição de segurança da informação em termos de confidencialidade, integridade e disponibilidade.
- CompTIA Security+ SY0-701, Domínio 1, objetivo 1.2.
