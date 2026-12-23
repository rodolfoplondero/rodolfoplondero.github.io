---
title: Exceção de negócio ou de sistema? Como escolher no UiPath
description: O tipo de exceção que você lança decide se o REFramework tenta a transação de novo. Uma regra simples para acertar.
slug: excecao-de-negocio-ou-de-sistema
date: 2026-12-22
tags: UiPath, REFramework, Tratamento de exceções
---

No REFramework, o tipo da exceção decide se o robô tenta o item de novo. Para escolher o tipo, imagine processar o mesmo item um minuto depois:

![Fluxograma. Se o resultado não pode mudar, lance uma BusinessRuleException: o item é marcado como falho e o robô segue. Se pode, deixe como exceção de sistema: o robô reinicia e repete até o limite, e depois segue.](flow.pt-BR.svg)

## Dado errado: pare e avise

![Três quadros. Uma nota chega sem número e o robô para. O robô tenta de novo e a nota continua sem número. Uma pessoa preenche o número e agora dá para rodar.](data.pt-BR.svg)

Lance uma exceção de negócio e diga o que precisa ser corrigido:

```vbnet
Throw New BusinessRuleException("Nota sem número.")
```

## Falha na aplicação: tente de novo

![Três quadros. Uma aplicação trava e o robô para. O robô reinicia a aplicação e tenta de novo. Funciona, sem ajuda de ninguém.](environment.pt-BR.svg)

Aqui você não precisa lançar nada. Deixe o erro subir, porque [tudo o que não é `BusinessRuleException`](https://docs.uipath.com/ixp/automation-cloud/latest/cm-user-guide/uipath-automation-framework) pode ser tentado de novo. Se usar fila do Orchestrator, [ligue também o Auto Retry](https://docs.uipath.com/orchestrator/standalone/2025.10/user-guide/business-exception-vs-application-exception).

## Quanto custa errar o tipo

![Gráfico de barras: 1 execução como exceção de negócio, 4 execuções como exceção de sistema.](runs.pt-BR.svg "Execuções gastas com uma nota sem número, com limite de 3 novas tentativas")

## Não misture os dois

![Dado errado e aplicação lenta viram a mesma BusinessRuleException, e quem recebe não sabe qual delas consegue resolver.](catch-all.pt-BR.svg)

É o que acontece quando você captura tudo e relança como exceção de negócio:

```vbnet
Catch ex As Exception
    Throw New BusinessRuleException(ex.Message) ' evite isto
```

## Referências

As páginas estão em inglês.

- UiPath Documentation: [Business Exception vs Application Exception](https://docs.uipath.com/orchestrator/standalone/2025.10/user-guide/business-exception-vs-application-exception) (Orchestrator)
- UiPath Documentation: [UiPath Automation Framework](https://docs.uipath.com/ixp/automation-cloud/latest/cm-user-guide/uipath-automation-framework), um template baseado no REFramework
- UiPath Documentation: [Project Organization](https://docs.uipath.com/studio/standalone/2023.10/user-guide/project-organization) (Studio), sobre REFramework e mensagens de erro

Os ícones da UiPath nas figuras vêm do [Apollo](https://github.com/UiPath/apollo-ui), o design system aberto da empresa, sob a [licença MIT](https://github.com/rodolfoplondero/rodolfoplondero.github.io/blob/master/articles/LICENSE-uipath-icons.txt). UiPath é marca da UiPath, Inc., que não revisou nem endossou este artigo.
