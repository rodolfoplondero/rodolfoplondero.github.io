---
title: Exceção de negócio ou de sistema? Como escolher no UiPath
description: O tipo de exceção que você lança decide se o REFramework tenta a transação de novo. Uma regra simples para acertar.
slug: excecao-de-negocio-ou-de-sistema
date: 2026-12-22
tags: UiPath, REFramework, Tratamento de exceções
draft: true
---

Quando você lança uma exceção no REFramework, o tipo dela diz ao framework se vale tentar o item de novo. Se você errar o tipo, o robô perde tempo repetindo à toa ou desiste de algo que teria funcionado um minuto depois.

## O teste de um minuto

Eu começaria por esta pergunta: se o robô processasse o mesmo item daqui a um minuto, o resultado poderia mudar?

![Fluxograma. Se o resultado não pode mudar, lance uma BusinessRuleException: o item é marcado como falho e o robô segue. Se pode, deixe como exceção de sistema: o robô reinicia e repete até o limite, e depois segue.](flow.pt-BR.svg "O que cada resposta provoca no REFramework")

No framework, [tudo o que não é `BusinessRuleException`](https://docs.uipath.com/ixp/automation-cloud/latest/cm-user-guide/uipath-automation-framework) conta como exceção de sistema. Se os itens vêm de uma fila do Orchestrator, a nova tentativa também depende do [Auto Retry estar ligado nessa fila](https://docs.uipath.com/orchestrator/standalone/2025.10/user-guide/business-exception-vs-application-exception).

## Quando o dado está errado

Se uma nota chega sem número, ela vai continuar sem número na segunda tentativa. É uma exceção de negócio, porque alguém precisa corrigir o dado antes. Tratada como exceção de sistema, a mesma nota gastaria todas as tentativas:

![Gráfico de barras: 1 execução como exceção de negócio, 4 execuções como exceção de sistema.](runs.pt-BR.svg "Execuções gastas com uma nota sem número, com limite de 3 novas tentativas")

```vbnet
If String.IsNullOrWhiteSpace(numeroNota) Then
    Throw New BusinessRuleException("Nota sem número.")
End If
```

Quem vai corrigir o dado provavelmente só vai ver a mensagem, então diga o que está errado e em qual item. Com um "Falha na validação", essa pessoa teria que abrir o log para descobrir o que corrigir.

## Quando o ambiente falha

Seletor não encontrado, timeout e aplicação que fecha sozinha são outro caso, porque qualquer um deles pode dar certo na próxima tentativa. Deixe esses erros subirem até o framework, que já sabe reiniciar e tentar de novo.

## Cuidado com o catch genérico

Dá vontade de capturar tudo e relançar como exceção de negócio:

```vbnet
Catch ex As Exception
    Throw New BusinessRuleException(ex.Message)
```

O problema é que uma aplicação lenta passa a parecer dado errado. O REFramework não tenta o item de novo, e a área de negócio recebe uma falha que não tem como resolver.

Então, se tentar de novo pode funcionar, deixe como exceção de sistema. E antes de criar uma exceção de negócio nova, confira se alguém vai saber o que fazer quando ela aparecer no relatório.

## Referências

As páginas estão em inglês.

- UiPath Documentation: [Business Exception vs Application Exception](https://docs.uipath.com/orchestrator/standalone/2025.10/user-guide/business-exception-vs-application-exception) (Orchestrator)
- UiPath Documentation: [UiPath Automation Framework](https://docs.uipath.com/ixp/automation-cloud/latest/cm-user-guide/uipath-automation-framework), um template baseado no REFramework
- UiPath Documentation: [Project Organization](https://docs.uipath.com/studio/standalone/2023.10/user-guide/project-organization) (Studio), sobre REFramework e mensagens de erro
