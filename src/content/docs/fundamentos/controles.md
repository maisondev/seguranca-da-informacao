---
title: Categorias e tipos de controles
description: Controles técnicos, gerenciais, operacionais e físicos; preventivo, detectivo, corretivo e outros.
sidebar:
  order: 3
---

:::note[Resumo rápido]
Todo controle tem uma **categoria** (*quem/o que o implementa*) e um **tipo** (*o que ele faz no tempo do incidente*). Um mesmo controle pode ter mais de um tipo.
:::

## Categorias (como é implementado)

| Categoria | Ideia | Exemplos |
|---|---|---|
| **Técnico** | Executado por tecnologia | Firewall, IDS/IPS, criptografia, ACL, antivírus |
| **Gerencial** | Decisão e governança | Política de segurança, análise de riscos, avaliação de vulnerabilidades |
| **Operacional** | Executado por pessoas no dia a dia | Treinamento de conscientização, procedimentos, vigilância |
| **Físico** | Mundo tangível | Cercas, travas, catracas, câmeras, cofres |

## Tipos (o que faz)

| Tipo | Função | Exemplo |
|---|---|---|
| **Preventivo** | Evita o incidente | Firewall, trava, MFA |
| **Dissuasivo** (*deterrent*) | Desencoraja o atacante | Placa de aviso, câmera visível |
| **Detectivo** | Identifica durante/depois | IDS, alarme, revisão de *logs*, CFTV |
| **Corretivo** | Reduz o impacto e restaura | *Backup*, plano de resposta a incidentes, aplicação de *patch* |
| **Compensatório** | Substitui um controle inviável | Segmentar de rede um sistema legado que não pode receber *patch* |
| **Diretivo** | Orienta o comportamento | Políticas e procedimentos |

:::tip[Exemplo prático]
Uma **câmera de segurança** é controle **físico**; pode ser **detectivo** (registra) e **dissuasivo** (a presença desencoraja). Perceber que o enunciado define o tipo é a chave da questão.
:::

:::caution[Pegadinhas]
- **Preventivo × detectivo:** IDS **detecta**; IPS **previne** (atua no tráfego).
- **Corretivo × compensatório:** corretivo age *depois* do problema; compensatório *substitui* um controle que não pôde ser aplicado.
- **Política** é controle **gerencial** de tipo **diretivo**, não técnico.
:::

:::tip[Cai em prova]
Quadros que cruzam categoria e tipo ("um *backup* é controle...") são muito comuns. Sempre responda em duas perguntas: *quem implementa?* e *quando atua?*
:::

## Referências

- CompTIA Security+ SY0-701, Domínio 1, objetivo 1.1.
- NIST SP 800-53 (famílias de controles) e ISO/IEC 27002.
