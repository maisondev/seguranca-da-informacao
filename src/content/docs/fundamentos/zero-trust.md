---
title: Zero Trust
description: 'Nunca confie, sempre verifique: princípios, planos de controle e de dados e componentes.'
sidebar:
  order: 4
---

:::note[Resumo rápido]
**Nunca confie, sempre verifique** (*never trust, always verify*). Nenhum usuário, dispositivo ou rede é confiável só por estar "dentro" do perímetro. Cada acesso é avaliado, o tempo todo.
:::

## Princípios

- **Assumir violação** (*assume breach*): projete como se o invasor já estivesse dentro.
- **Verificação contínua:** autenticar e autorizar a cada requisição, não só no login.
- **Menor privilégio:** acesso mínimo necessário, pelo menor tempo possível.
- **Microssegmentação:** divide a rede em zonas pequenas para limitar a movimentação lateral.

## Modelo tradicional × Zero Trust

| | Perímetro tradicional | Zero Trust |
|---|---|---|
| Confiança | Dentro da rede = confiável | Ninguém é confiável por padrão |
| Foco | Proteger a borda | Proteger recursos e dados |
| Verificação | No acesso inicial | Contínua, com contexto |

## Planos e componentes

| Plano | Componente | Papel |
|---|---|---|
| **Plano de controle** (*control plane*) | **Policy Engine** | Decide se o acesso é concedido |
| | **Policy Administrator** | Executa a decisão (abre ou fecha a sessão) |
| **Plano de dados** (*data plane*) | **Policy Enforcement Point (PEP)** | Aplica a decisão no caminho do tráfego |

:::tip[Exemplo prático]
Um funcionário acessa o sistema de RH do escritório. Mesmo assim, o acesso é reavaliado por identidade, estado do dispositivo (atualizado? criptografado?) e localização. Se o notebook perder o antivírus, a sessão é bloqueada.
:::

:::caution[Pegadinha]
Zero Trust **não é um produto**: é uma **arquitetura/estratégia**. VPN ou firewall sozinhos não "implementam" Zero Trust.
:::

:::tip[Cai em prova]
A referência é a **NIST SP 800-207**. Guarde a frase-chave, a distinção entre **plano de controle e plano de dados** e os papéis de *Policy Engine*, *Policy Administrator* e *PEP*.
:::

## Referências

- NIST SP 800-207: *Zero Trust Architecture*.
- CompTIA Security+ SY0-701, Domínio 1, objetivo 1.2.
