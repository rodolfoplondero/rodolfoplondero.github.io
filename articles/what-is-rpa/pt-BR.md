---
title: O que é RPA? Um guia visual para começar
description: Um robô de RPA é um software que usa os sistemas da empresa pela tela, como você usaria. Veja como funciona, onde ajuda e quando evitar.
slug: o-que-e-rpa
date: 2026-12-22
tags: RPA, UiPath, Introdução
---

Alguém abre uma planilha, copia o nome do cliente, cola no sistema, copia o valor, cola de novo e salva. Depois faz tudo outra vez na linha de baixo. RPA é entregar esse trabalho a um software:

![Animação. O robô lê a primeira linha de uma planilha, com cliente e valor, preenche os mesmos dados em um formulário do sistema e salva.](copy.pt-BR.svg "Dados fictícios")

A sigla vem de *Robotic Process Automation*, ou automação robótica de processos. O nome faz pensar em um robô físico, mas não há nenhum. Pesquisadores da London School of Economics descrevem RPA como [configurar um software para fazer o trabalho que antes era feito por pessoas](https://eprints.lse.ac.uk/64516/1/OUWRPS_15_02_published.pdf).

## O que o robô faz

![Ciclo de quatro etapas em volta do robô: lê uma linha, aplica a regra, digita no sistema, registra o resultado e volta ao início.](loop.pt-BR.svg "Um ciclo típico, repetido para cada item")

O robô segue regras que alguém escreveu. Se o valor passar de 1.000, por exemplo, ele manda para aprovação. Ele não decide por conta própria o que é um valor alto.

## Pela tela ou por API

O robô [só precisa das telas que o usuário vê](https://eprints.lse.ac.uk/64516/1/OUWRPS_15_02_published.pdf). Por isso, RPA ajuda principalmente [quando o sistema não tem API](https://www.uipath.com/rpa/robotic-process-automation). Quando tem, o mesmo robô também pode usá-la:

![Dois caminhos do robô até o sistema. Pela tela, ele usa o que já existe, mas sente se a tela muda. Pela API, ele não depende da tela, mas a API precisa existir.](doors.pt-BR.svg)

A UiPath compara os dois assim: RPA costuma ser [mais barato e rápido de implementar, mas dá mais trabalho de suporte](https://www.uipath.com/blog/rpa/rpa-vs-api-integration). A API é indicada para grandes volumes, desde que já esteja disponível. O mesmo texto recomenda combinar as duas.

## Quem dá a partida

![Dois quadros. Assistido: uma pessoa inicia o robô e acompanha. Não assistido: um gatilho inicia os robôs, sem ninguém olhando.](who-starts.pt-BR.svg)

O robô assistido [roda na máquina da pessoa](https://docs.uipath.com/robot/standalone/2026.10/admin-guide/attended-vs-unattended), que o inicia e supervisiona. O não assistido é iniciado pelo Orchestrator, por um gatilho ou por outra automação.

## As peças na UiPath

![Três etapas. No Studio, o desenvolvedor monta o processo. O Orchestrator agenda, distribui e guarda os logs. O Robot executa o processo na máquina.](platform.pt-BR.svg)

O [Robot executa os processos criados no Studio](https://docs.uipath.com/robot/standalone/2023.4/user-guide/introduction). O [Orchestrator](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/introduction) entrega a versão certa do processo a cada robô, divide o trabalho em filas e guarda os logs.

## Quando vale a pena

![Duas listas. Bom candidato: regras bem definidas, dados digitais e padronizados, muitas repetições, sistemas estáveis. Melhor esperar: cada caso pede uma opinião, papel ou texto sem padrão, acontece de vez em quando, telas mudando toda hora.](fit.pt-BR.svg)

O estudo da London School of Economics, sobre a operadora Telefónica O2, chega a critérios parecidos: [muito volume, padronização, regras claras e processo maduro](https://eprints.lse.ac.uk/64516/1/OUWRPS_15_02_published.pdf). A UiPath também recomenda [tarefas que acontecem sempre do mesmo jeito](https://www.uipath.com/blog/rpa/5-factors-in-choosing-which-processes-to-automate).

## E os agentes de IA?

![Um e-mail em texto livre pergunta se podem trocar o endereço do cliente. O agente interpreta o pedido e o robô executa a tarefa de trocar o endereço.](agent.pt-BR.svg "Exemplo de divisão do trabalho entre agente e robô")

Um agente usa um modelo de linguagem e serve para [entradas sem estrutura ou casos em que o caminho não dá para programar antes](https://docs.uipath.com/agents/automation-cloud/latest/user-guide/agent-vs-workflows). O fluxo tradicional é melhor em tarefas repetitivas com regras claras, porque a mesma entrada segue sempre o mesmo caminho. Dá para juntar os dois: o agente interpreta, o robô executa.

## Referências

As páginas estão em inglês. Parte delas é da própria UiPath, que vende RPA, então leia as comparações com isso em mente.

- Lacity, Willcocks e Craig (2015): [Robotic Process Automation at Telefónica O2](https://eprints.lse.ac.uk/64516/1/OUWRPS_15_02_published.pdf), London School of Economics
- UiPath: [What is robotic process automation (RPA)?](https://www.uipath.com/rpa/robotic-process-automation)
- UiPath Blog: [RPA vs API Integration](https://www.uipath.com/blog/rpa/rpa-vs-api-integration)
- UiPath Blog: [5 Factors in Choosing Which Processes to Automate](https://www.uipath.com/blog/rpa/5-factors-in-choosing-which-processes-to-automate)
- UiPath Documentation: [Attended vs Unattended](https://docs.uipath.com/robot/standalone/2026.10/admin-guide/attended-vs-unattended) (Robot)
- UiPath Documentation: [Introduction](https://docs.uipath.com/robot/standalone/2023.4/user-guide/introduction) (Robot)
- UiPath Documentation: [Introduction](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/introduction) (Orchestrator)
- UiPath Documentation: [Agents and workflows](https://docs.uipath.com/agents/automation-cloud/latest/user-guide/agent-vs-workflows)

Os ícones da UiPath nas figuras vêm do [Apollo](https://github.com/UiPath/apollo-ui), o design system aberto da empresa, sob a [licença MIT](https://github.com/rodolfoplondero/rodolfoplondero.github.io/blob/master/articles/LICENSE-uipath-icons.txt). UiPath é marca da UiPath, Inc., que não revisou nem endossou este artigo.
