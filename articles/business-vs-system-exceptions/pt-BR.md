---
title: Exceção de negócio ou de sistema? Como escolher no UiPath
description: O tipo de exceção que você lança decide se o REFramework tenta a transação de novo. Uma regra simples para acertar.
slug: excecao-de-negocio-ou-de-sistema
date: 2026-12-22
tags: UiPath, REFramework, Tratamento de exceções
draft: true
---

No REFramework, o tipo da exceção é uma decisão, não um rótulo. Ele diz ao robô se vale a pena tentar de novo.

## A regra

Faça uma pergunta: **se o robô processar este mesmo item daqui a um minuto, o resultado pode mudar?**

| Resposta | Tipo | O que o REFramework faz |
| --- | --- | --- |
| Não | `BusinessRuleException` | Marca o item como falho e vai para o próximo |
| Sim | Qualquer outra exceção (sistema) | Reinicia as aplicações e tenta de novo, até o limite configurado |

## Exceção de negócio: o problema está no dado

Uma nota sem número vai continuar sem número na segunda tentativa. Repetir só gasta tempo de robô.

```vbnet
If String.IsNullOrWhiteSpace(numeroNota) Then
    Throw New BusinessRuleException("Nota sem número.")
End If
```

Escreva a mensagem para quem vai corrigir o dado. "Nota sem número" ajuda. "Falha na validação" não.

## Exceção de sistema: o problema está no ambiente

Um seletor não encontrado, um timeout ou uma aplicação que fechou podem funcionar na próxima tentativa. Deixe esses erros subirem até o framework e não os transforme em exceção de negócio.

## O erro comum

Capturar tudo e relançar como exceção de negócio esconde falhas reais:

```vbnet
Catch ex As Exception
    Throw New BusinessRuleException(ex.Message)
```

Agora uma aplicação lenta parece dado errado. O item nunca é reprocessado, e a área de negócio recebe um problema que não é dela.

## Antes de lançar

- Tentar de novo pode funcionar? Então deixe como exceção de sistema.
- A mensagem diz o que há de errado no dado, e em qual item?
- Alguém sabe o que fazer quando essa exceção chegar ao relatório?
