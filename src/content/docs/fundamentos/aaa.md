---
title: AAA e autenticação
description: Autenticação, autorização e contabilização; fatores de autenticação; RADIUS e TACACS+.
sidebar:
  order: 2
---

:::note[Resumo rápido]
**Autenticação** = quem é você. **Autorização** = o que você pode fazer. **Contabilização** (*accounting*) = o que você fez. A ordem é sempre essa.
:::

## Os três A

| Etapa | Pergunta | Exemplo |
|---|---|---|
| **Authentication** | Você é quem diz ser? | Login com senha e token |
| **Authorization** | O que você pode acessar? | Perfil "somente leitura" em uma pasta |
| **Accounting** | O que foi feito, quando e por quem? | *Logs* de acesso, auditoria, horário de sessão |

## Fatores de autenticação

| Fator | Descrição | Exemplos |
|---|---|---|
| **Algo que você sabe** | Conhecimento | Senha, PIN, resposta secreta |
| **Algo que você tem** | Posse | Token, *smart card*, celular com aplicativo autenticador |
| **Algo que você é** | Biometria | Impressão digital, íris, face |
| **Onde você está** | Localização | Geolocalização, endereço IP |
| **Algo que você faz** | Comportamento | Padrão de digitação, assinatura manuscrita |

:::caution[Pegadinha: o que é MFA de verdade]
**MFA exige fatores de categorias diferentes.** Senha + PIN são dois fatores do mesmo tipo (conhecimento), então **não** configuram autenticação multifator. Senha + token, ou senha + biometria, configuram.
:::

## RADIUS × TACACS+

| | RADIUS | TACACS+ |
|---|---|---|
| Transporte | UDP (1812/1813) | TCP (49) |
| AAA | Combina autenticação e autorização | **Separa** os três A |
| Criptografia | Apenas a senha | **Todo o corpo** do pacote |
| Uso comum | Acesso de usuários (Wi-Fi 802.1X, VPN) | Administração de dispositivos de rede |
| Origem | Padrão aberto (IETF) | Originalmente Cisco |

## Não repúdio

Impede que alguém negue uma ação. Requer **assinatura digital** (prova autoria) e **registros de auditoria íntegros** (prova o fato). Está ligado ao *accounting*.

:::tip[Cai em prova]
- Diferenciar **autenticação** de **autorização** (troca clássica nos enunciados).
- Reconhecer que **biometria é "o que você é"**, e não "o que você sabe".
- Saber que **logs** sustentam a contabilização e o não repúdio.
:::

## Referências

- RFC 2865 (RADIUS), RFC 8907 (TACACS+).
- CompTIA Security+ SY0-701, Domínio 1, objetivo 1.2.
