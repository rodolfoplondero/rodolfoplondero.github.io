---
title: O que é RPA? Um guia visual para começar
description: Um robô de RPA é um software que usa os sistemas da empresa pela tela, como você usaria. Veja como funciona, onde ajuda e quando evitar.
slug: o-que-e-rpa
date: 2026-12-22
updated: 2026-12-23
tags: RPA, UiPath, Introdução
---

Alguém abre uma planilha, copia o nome do cliente, cola no sistema, copia o valor, cola de novo e salva. Depois faz tudo outra vez na linha de baixo. RPA é entregar esse trabalho a um software:

![Animação. O robô lê a primeira linha de uma planilha, com cliente e valor, preenche os mesmos dados em um formulário do sistema e salva.](copy.pt-BR.svg "Dados fictícios")

A sigla vem de *Robotic Process Automation*, ou automação robótica de processos. O nome faz pensar em um robô físico, mas não há nenhum. Uma revisão de estudos publicada em 2026 descreve os robôs como programas que [imitam o que uma pessoa faz na interface dos sistemas](https://www.mdpi.com/2227-7080/14/4/225): navegam pelas aplicações, extraem dados e digitam.

## O que o robô faz

![Ciclo de quatro etapas em volta do robô: lê uma linha, aplica a regra, digita no sistema, registra o resultado e volta ao início.](loop.pt-BR.svg "Um ciclo típico, repetido para cada item")

O robô segue regras que alguém escreveu. Se o valor passar de 1.000, por exemplo, ele manda para aprovação. Ele não decide por conta própria o que é um valor alto.

## Pela tela ou por API

O robô usa a mesma interface que você, [sem mexer na infraestrutura que já existe](https://www.mdpi.com/2227-7080/14/4/225). Por isso, RPA ajuda principalmente [quando o sistema não tem API](https://www.uipath.com/rpa/robotic-process-automation). Quando tem, o mesmo robô também pode usá-la:

![Dois caminhos do robô até o sistema. Pela tela, ele usa o que já existe, mas sente se a tela muda. Pela API, ele não depende da tela, mas a API precisa existir.](doors.pt-BR.svg)

A própria UiPath [prefere a API quando ela existe e é estável](https://www.uipath.com/automation/ui-automation), por ser rápida e confiável. A tela entra quando não há API ou quando ela não cobre tudo o que o sistema faz. O preço é a manutenção: se o fornecedor muda o layout, muitas vezes alguém precisa ajustar o robô. Na maioria das empresas, segundo a UiPath, os dois caminhos convivem.

## Quem dá a partida

![Dois quadros. Assistido: uma pessoa inicia o robô e acompanha. Não assistido: um gatilho inicia os robôs, sem ninguém olhando.](who-starts.pt-BR.svg)

O robô assistido [roda na máquina da pessoa](https://docs.uipath.com/robot/standalone/2026.10/admin-guide/attended-vs-unattended), que o inicia e supervisiona. O não assistido é iniciado pelo Orchestrator, por um gatilho ou por outra automação.

## As peças na UiPath

![Três etapas. No Studio, o desenvolvedor monta o processo. O Orchestrator agenda, distribui e guarda os logs. O Robot executa o processo na máquina.](platform.pt-BR.svg)

O [Robot executa os processos criados no Studio](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/about-robots). O [Orchestrator](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/introduction) entrega a versão certa do processo a cada robô, divide o trabalho em filas e guarda os logs.

## Quando o robô erra

Algum item sempre dá problema. Em uma fila, cada um tem [o próprio status](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/queue-item-statuses), então o robô pode seguir para o próximo:

![Quatro notas em uma fila. A 101 é lançada. Na 102 falta o número, uma exceção de negócio, e uma pessoa corrige. Na 103 o sistema trava, uma exceção de sistema, e o robô tenta de novo e consegue. A 104 é lançada.](errors.pt-BR.svg "Exemplo com dados fictícios")

A nota 102 parou em uma exceção de negócio: falta um dado, e repetir não vai fazê-lo aparecer. O caminho é [avisar alguém](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/business-exception-vs-application-exception). A 103 parou em uma exceção de sistema, que a UiPath chama de *application exception*. Aí vale repetir, porque o sistema pode ter voltado.

Por padrão, o Orchestrator [repete só as exceções de sistema](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/business-exception-vs-application-exception), e só se a fila estiver com o Auto Retry ligado. O número de novas tentativas [tem um limite](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/managing-queues-in-orchestrator), que você define na fila. Para escolher o tipo certo no seu projeto, veja [Exceção de negócio ou de sistema?](/pt-br/articles/excecao-de-negocio-ou-de-sistema/)

## Quando vale a pena

![Duas listas. Bom candidato: regras bem definidas, dados digitais e padronizados, muitas repetições, sistemas estáveis. Melhor esperar: cada caso pede uma opinião, papel ou texto sem padrão, acontece de vez em quando, telas mudando toda hora.](fit.pt-BR.svg)

A revisão de 2026 chega a critérios parecidos: [regras claras, muito volume, dados estruturados e digitais, entradas estáveis e pouco julgamento humano](https://www.mdpi.com/2227-7080/14/4/225). Outra revisão, de pesquisadores brasileiros, acrescenta [tarefas padronizadas, com poucas exceções](https://www.scielo.br/j/babt/a/YHf9Tsnvw9JZtvdcxBMHDPx/?lang=en).

### Faça a conta

Um processo pode passar em todos os critérios e ainda assim não compensar. Compare o tempo que o robô devolve com o que ele custa:

<!-- rpa-calculator -->

Só entra na economia [a parte que o robô resolve sozinho](https://www.keyence.com/ss/products/software/rk/resources/blogs/how-to-calculate-rpa-roi.jsp), porque as exceções continuam com uma pessoa. O prazo de retorno é o custo de desenvolvimento dividido pela economia do mês, já sem a manutenção. Nela, some também [licenças e infraestrutura](https://www.automationanywhere.com/company/blog/rpa-thought-leadership/how-to-more-accurately-calculate-rpa-roi). No custo da hora, inclua [encargos e benefícios](https://www.keyence.com/ss/products/software/rk/resources/blogs/how-to-calculate-rpa-roi.jsp).

Os limites do veredito são uma regra prática deste artigo, não um padrão de mercado. Até 12 meses de retorno, a sugestão é automatizar. Com 30% de exceções ou mais, é olhar a causa delas antes.

## E os agentes de IA?

![Um e-mail em texto livre pergunta se podem trocar o endereço do cliente. O agente interpreta o pedido e o robô executa a tarefa de trocar o endereço.](agent.pt-BR.svg "Exemplo de divisão do trabalho entre agente e robô")

Um agente usa um modelo de linguagem e serve para [entradas sem estrutura ou casos em que o caminho não dá para programar antes](https://docs.uipath.com/agents/automation-cloud/latest/user-guide/agent-vs-workflows). O fluxo tradicional é melhor em tarefas repetitivas com regras claras, porque a mesma entrada segue sempre o mesmo caminho. Dá para juntar os dois: o agente interpreta, o robô executa.

## Referências

Os textos estão em inglês. As páginas da UiPath, da Automation Anywhere e da Keyence, consultadas em dezembro de 2026, são de quem vende RPA, então leia as comparações com isso em mente.

- Khantong e Sriboonlue (2026): [Robotic Process Automation in Business Process Management: A Systematic Literature Review and an Integrated Framework](https://www.mdpi.com/2227-7080/14/4/225), Technologies
- Moraes et al. (2022): [Robotic Process Automation and Machine Learning: a Systematic Review](https://www.scielo.br/j/babt/a/YHf9Tsnvw9JZtvdcxBMHDPx/?lang=en), Brazilian Archives of Biology and Technology
- UiPath: [What is robotic process automation (RPA)?](https://www.uipath.com/rpa/robotic-process-automation)
- UiPath: [What Is UI Automation?](https://www.uipath.com/automation/ui-automation)
- UiPath Documentation: [Attended vs Unattended](https://docs.uipath.com/robot/standalone/2026.10/admin-guide/attended-vs-unattended) (Robot)
- UiPath Documentation: [Robots](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/about-robots) (Orchestrator)
- UiPath Documentation: [Introduction](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/introduction) (Orchestrator)
- UiPath Documentation: [Queue Item Statuses](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/queue-item-statuses) (Orchestrator)
- UiPath Documentation: [Business Exception vs Application Exception](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/business-exception-vs-application-exception) (Orchestrator)
- UiPath Documentation: [Managing Queues in Orchestrator](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/managing-queues-in-orchestrator)
- Automation Anywhere (2022): [How to more accurately calculate RPA ROI](https://www.automationanywhere.com/company/blog/rpa-thought-leadership/how-to-more-accurately-calculate-rpa-roi)
- Keyence: [How to calculate RPA ROI](https://www.keyence.com/ss/products/software/rk/resources/blogs/how-to-calculate-rpa-roi.jsp)
- UiPath Documentation: [Agents and workflows](https://docs.uipath.com/agents/automation-cloud/latest/user-guide/agent-vs-workflows)

Os ícones da UiPath nas figuras vêm do [Apollo](https://github.com/UiPath/apollo-ui), o design system aberto da empresa, sob a [licença MIT](https://github.com/rodolfoplondero/rodolfoplondero.github.io/blob/master/articles/LICENSE-uipath-icons.txt). UiPath é marca da UiPath, Inc., que não revisou nem endossou este artigo.
