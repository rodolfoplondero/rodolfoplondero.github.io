---
title: Quem tenta de novo, o REFramework ou a fila?
description: O MaxRetryNumber e o Auto Retry da fila parecem fazer a mesma coisa. Veja qual dos dois repete o item e o que acontece com ambos ligados.
slug: quem-tenta-de-novo-reframework-ou-fila
date: 2026-12-28
tags: UiPath, REFramework, Orchestrator, Filas
---

Se o item vem de uma fila do Orchestrator, quem repete é a fila. Se vem de outro lugar, como uma planilha, é o REFramework. E cada um usa um limite diferente:

![Dois casos. Quando o item vem de uma fila, a própria fila repete, até o Max # of retries. Quando vem de uma planilha, o REFramework repete, até o MaxRetryNumber.](who.pt-BR.svg)

Os dois só repetem exceção de sistema. Exceção de negócio [não volta por padrão](https://docs.uipath.com/orchestrator/standalone/2025.10/user-guide/business-exception-vs-application-exception), porque o dado continuaria errado. Se você ainda tem dúvida entre as duas, comece por [este artigo](/pt-br/articles/excecao-de-negocio-ou-de-sistema/).

## Com fila, o item volta como novo

Na exceção de sistema, o REFramework marca a transação como falha, fecha as aplicações e segue para o próximo item. Quem cuida da repetição é o Orchestrator: com o Auto Retry ligado, ele marca o item como [`Retried`](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/queue-item-statuses) e [põe uma cópia na fila](https://open-exam-prep.com/study-guides/uipath-dev-professional/reframework-exception-handling/retry-mechanisms-queue-vs-framework), que qualquer robô daquela fila pode pegar:

![Três execuções do mesmo item, todas com erro. As duas primeiras ficam como Retried e o item volta como novo. A terceira fica como Failed, porque o limite era 2.](queue.pt-BR.svg "Exemplo com Max # of retries igual a 2")

O `Max # of retries` vai [de 1 a 50](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/managing-queues-in-orchestrator) e não conta a primeira execução. Com 2, o item roda até três vezes. Se você aumentar o limite depois, os itens que já falharam ficam como estão, porque o valor novo só vale para as próximas falhas.

## Sem fila, o robô repete a mesma linha

Uma planilha não tem status nem Auto Retry, então quem conta as tentativas é o template. O limite é o `MaxRetryNumber`, na aba Constants do `Config.xlsx`:

![A linha 3 da planilha falha na primeira execução e nas duas repetições. Depois disso, o robô passa para a linha 4.](spreadsheet.pt-BR.svg "Exemplo com MaxRetryNumber igual a 2")

Antes de cada repetição, ele fecha as aplicações e abre de novo. Quando chega ao limite, [zera o contador e passa para a próxima linha](https://github.com/UiPath-Services/StudioTemplates/blob/1fb525b50478a3bd08f409de3648fdb579249cb5/REFramework/contentFiles/any/any/pt0/VisualBasic/Framework/RetryCurrentTransaction.xaml).

## Com os dois ligados, vale o da fila

No fórum da UiPath, [uma resposta](https://forum.uipath.com/t/max-retry-in-reframework/719630) diz que o `Config.xlsx` vem primeiro e [outra](https://forum.uipath.com/t/queue-retry-number-in-config/750488) diz que a fila tem prioridade. Pelo código do template, vale a segunda: quando a transação é um item de fila, ele [sempre passa para a próxima](https://github.com/UiPath-Services/StudioTemplates/blob/1fb525b50478a3bd08f409de3648fdb579249cb5/REFramework/contentFiles/any/any/pt0/VisualBasic/Framework/RetryCurrentTransaction.xaml), qualquer que seja o `MaxRetryNumber`. Por isso os dois limites também não se somam.

![Três combinações para itens de fila. Auto Retry ligado e MaxRetryNumber 0: a fila repete e o log é confiável. Auto Retry ligado e MaxRetryNumber 3: a fila repete, mas o log pode errar. Auto Retry desligado e MaxRetryNumber 3: ninguém repete, e o log diz Retry: 0.](both.pt-BR.svg "Itens de fila, com o template sem alterações")

Cuidado com o terceiro caso. O log mostra uma linha como esta, mas o item não volta:

```
System exception. Retry: 0. ...
```

A mensagem sai porque o `MaxRetryNumber` é maior que zero, mas a repetição ficou para uma fila que não repete. A descrição do campo no `Config.xlsx` já pede o zero: [`Must be 0 if working with Orchestrator queues`](https://github.com/UiPath-Services/StudioTemplates/blob/1fb525b50478a3bd08f409de3648fdb579249cb5/REFramework/contentFiles/any/any/pt0/VisualBasic/Data/Config.xlsx).

Isso vale para o template 26.10.1. Se o seu projeto é mais antigo ou foi alterado, confira o arquivo `RetryCurrentTransaction.xaml`.

## Repetir dentro do Process

Às vezes não dá para esperar a cópia voltar pela fila. Em setembro de 2026, alguém [perguntou no fórum](https://forum.uipath.com/t/how-to-retry-queue-item-immediately-in-reframework/5777046) como repetir o item na hora, antes de pegar o próximo, e várias respostas sugeriram um laço dentro do Process. Funciona, só que a fila continua repetindo por fora, e as tentativas se multiplicam:

![Grade de três por três. Cada uma das três execuções da fila roda três vezes no laço do Process, o que dá nove execuções do mesmo item.](nine.pt-BR.svg "Laço de 3 tentativas e Max # of retries igual a 2")

Se você repetir dentro do Process, desligue o Auto Retry dos itens com falha.

## O que configurar

- Itens de fila: `MaxRetryNumber` em 0, Auto Retry ligado e o limite na fila.
- Itens de planilha ou de outra origem: o limite no `MaxRetryNumber`.

Se o robô morre no meio do trabalho, o item continua `In Progress` e, [depois de umas 24 horas](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/queue-item-statuses), vira `Abandoned`. Ele [só volta sozinho](https://open-exam-prep.com/study-guides/uipath-dev-professional/reframework-exception-handling/retry-mechanisms-queue-vs-framework) se você marcar também **Abandoned items** no Auto Retry. Segundo a documentação do Orchestrator em nuvem, é essa opção que [faz aparecer o campo do limite](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/managing-queues-in-orchestrator).

## Referências

As páginas estão em inglês e foram consultadas em dezembro de 2026.

- UiPath: [código do template REFramework 26.10.1](https://github.com/UiPath-Services/StudioTemplates/tree/1fb525b50478a3bd08f409de3648fdb579249cb5/REFramework), no GitHub
- UiPath Documentation: [Managing Queues in Orchestrator](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/managing-queues-in-orchestrator)
- UiPath Documentation: [Queue Item Statuses](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/queue-item-statuses) (Orchestrator)
- UiPath Documentation: [Business Exception vs Application Exception](https://docs.uipath.com/orchestrator/standalone/2025.10/user-guide/business-exception-vs-application-exception) (Orchestrator)
- OpenExamPrep (2026): [Retry Mechanisms: Queue Retries vs. REFramework MaxRetryNumber](https://open-exam-prep.com/study-guides/uipath-dev-professional/reframework-exception-handling/retry-mechanisms-queue-vs-framework), guia de estudo sem vínculo com a UiPath
- Fórum da UiPath, respostas da comunidade: [Max retry in REFramework](https://forum.uipath.com/t/max-retry-in-reframework/719630) (2024), [Queue retry number in Config](https://forum.uipath.com/t/queue-retry-number-in-config/750488) (2024) e [How to retry queue item immediately in REFramework](https://forum.uipath.com/t/how-to-retry-queue-item-immediately-in-reframework/5777046) (2026)

O ícone do robô nas figuras vem do [Apollo](https://github.com/UiPath/apollo-ui), o design system aberto da UiPath, sob a [licença MIT](https://github.com/rodolfoplondero/rodolfoplondero.github.io/blob/master/articles/LICENSE-uipath-icons.txt). UiPath é marca da UiPath, Inc., que não revisou nem endossou este artigo.
