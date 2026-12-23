---
title: What is RPA? A visual guide to get started
description: An RPA robot is software that uses company systems through the screen, the way you would. See how it works, where it helps and when to avoid it.
date: 2026-12-22
tags: RPA, UiPath, Introduction
---

Someone opens a spreadsheet, copies the customer's name, pastes it into the system, copies the amount, pastes again and saves. Then they do it all over for the next row. RPA means handing that work to software:

![Animation. The robot reads the first row of a spreadsheet, with customer and amount, fills the same data into a form in the system and saves it.](copy.en.svg "Made-up data")

RPA stands for robotic process automation. The name suggests a physical robot, but there isn't one. Researchers at the London School of Economics describe RPA as [configuring software to do work previously done by people](https://eprints.lse.ac.uk/64516/1/OUWRPS_15_02_published.pdf).

## What the robot does

![Four-step cycle around the robot: it reads one row, applies the rule, types into the system, logs the result and starts over.](loop.en.svg "A typical cycle, repeated for each item")

The robot follows rules that someone wrote. If the amount is over 1,000, for example, it sends the item for approval. It doesn't work out for itself what counts as a high amount.

## Through the screen or an API

The robot [only needs the screens the user sees](https://eprints.lse.ac.uk/64516/1/OUWRPS_15_02_published.pdf). That makes RPA most useful [when a system has no API](https://www.uipath.com/rpa/robotic-process-automation). When there is one, the same robot can use it too:

![Two paths from the robot to the system. Through the screen, it uses what is already there but feels every screen change. Through the API, it ignores the screen, but the API has to exist.](doors.en.svg)

UiPath compares them this way: RPA is usually [cheaper and quicker to implement, but takes more support](https://www.uipath.com/blog/rpa/rpa-vs-api-integration). An API suits high volumes, as long as it's already available. The same article recommends combining the two.

## Who starts it

![Two panels. Attended: a person starts the robot and supervises. Unattended: a trigger starts the robots, with nobody watching.](who-starts.en.svg)

An attended robot [runs on a person's own machine](https://docs.uipath.com/robot/standalone/2026.10/admin-guide/attended-vs-unattended), and that person starts and supervises it. An unattended robot is started by Orchestrator, a trigger or another automation.

## The pieces in UiPath

![Three stages. In Studio, the developer builds the process. Orchestrator schedules, assigns and keeps the logs. Robot runs the process on the machine.](platform.en.svg)

The [Robot runs the processes built in Studio](https://docs.uipath.com/robot/standalone/2023.4/user-guide/introduction). [Orchestrator](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/introduction) delivers the right version of the process to each robot, splits the work through queues and stores the logs.

## When it's worth it

![Two lists. Good candidate: rules are well defined, data is digital and consistent, many repetitions, systems are stable. Better to wait: each case needs an opinion, paper or text with no pattern, happens once in a while, screens keep changing.](fit.en.svg)

The London School of Economics study, about the phone company Telefónica O2, lands on similar criteria: [high volume, standardization, clear rules and a mature process](https://eprints.lse.ac.uk/64516/1/OUWRPS_15_02_published.pdf). UiPath also recommends [tasks that happen the same way every time](https://www.uipath.com/blog/rpa/5-factors-in-choosing-which-processes-to-automate).

## What about AI agents?

![A free-text email asks to change the customer's address. The agent interprets the request and the robot carries out the address change.](agent.en.svg "One way to split the work between agent and robot")

An agent uses a language model and suits [unstructured input, or cases where you can't code the path in advance](https://docs.uipath.com/agents/automation-cloud/latest/user-guide/agent-vs-workflows). A traditional workflow is better at repetitive tasks with clear rules, because the same input always follows the same path. You can combine them: the agent interprets, the robot executes.

## References

Some of these pages come from UiPath, which sells RPA, so read the comparisons with that in mind.

- Lacity, Willcocks and Craig (2015): [Robotic Process Automation at Telefónica O2](https://eprints.lse.ac.uk/64516/1/OUWRPS_15_02_published.pdf), London School of Economics
- UiPath: [What is robotic process automation (RPA)?](https://www.uipath.com/rpa/robotic-process-automation)
- UiPath Blog: [RPA vs API Integration](https://www.uipath.com/blog/rpa/rpa-vs-api-integration)
- UiPath Blog: [5 Factors in Choosing Which Processes to Automate](https://www.uipath.com/blog/rpa/5-factors-in-choosing-which-processes-to-automate)
- UiPath Documentation: [Attended vs Unattended](https://docs.uipath.com/robot/standalone/2026.10/admin-guide/attended-vs-unattended) (Robot)
- UiPath Documentation: [Introduction](https://docs.uipath.com/robot/standalone/2023.4/user-guide/introduction) (Robot)
- UiPath Documentation: [Introduction](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/introduction) (Orchestrator)
- UiPath Documentation: [Agents and workflows](https://docs.uipath.com/agents/automation-cloud/latest/user-guide/agent-vs-workflows)

The UiPath icons in the figures come from [Apollo](https://github.com/UiPath/apollo-ui), the company's open-source design system, under the [MIT license](https://github.com/rodolfoplondero/rodolfoplondero.github.io/blob/master/articles/LICENSE-uipath-icons.txt). UiPath is a trademark of UiPath, Inc., which did not review or endorse this article.
