---
title: What is RPA? A visual guide to get started
description: An RPA robot is software that uses company systems through the screen, the way you would. See how it works, where it helps and when to avoid it.
date: 2026-12-22
updated: 2026-12-23
tags: RPA, UiPath, Introduction
---

Someone opens a spreadsheet, copies the customer's name, pastes it into the system, copies the amount, pastes again and saves. Then they do it all over for the next row. RPA means handing that work to software:

![Animation. The robot reads the first row of a spreadsheet, with customer and amount, fills the same data into a form in the system and saves it.](copy.en.svg "Made-up data")

RPA stands for robotic process automation. The name suggests a physical robot, but there isn't one. A review of studies published in 2026 describes the robots as programs that [mimic what a person does in the interface of a system](https://www.mdpi.com/2227-7080/14/4/225): they navigate applications, extract data and type it in.

## What the robot does

![Four-step cycle around the robot: it reads one row, applies the rule, types into the system, logs the result and starts over.](loop.en.svg "A typical cycle, repeated for each item")

The robot follows rules that someone wrote. If the amount is over 1,000, for example, it sends the item for approval. It doesn't work out for itself what counts as a high amount.

## Through the screen or an API

The robot uses the same interface you do, [without changing the infrastructure already in place](https://www.mdpi.com/2227-7080/14/4/225). That makes RPA most useful [when a system has no API](https://www.uipath.com/rpa/robotic-process-automation). When there is one, the same robot can use it too:

![Two paths from the robot to the system. Through the screen, it uses what is already there but feels every screen change. Through the API, it ignores the screen, but the API has to exist.](doors.en.svg)

UiPath itself [prefers the API when it exists and is stable](https://www.uipath.com/automation/ui-automation), because it's fast and reliable. The screen comes in when there is no API, or when the API doesn't cover everything the system does. The price is maintenance: if the vendor changes the layout, someone often has to adjust the robot. In most companies, according to UiPath, the two work side by side.

## Who starts it

![Two panels. Attended: a person starts the robot and supervises. Unattended: a trigger starts the robots, with nobody watching.](who-starts.en.svg)

An attended robot [runs on a person's own machine](https://docs.uipath.com/robot/standalone/2026.10/admin-guide/attended-vs-unattended), and that person starts and supervises it. An unattended robot is started by Orchestrator, a trigger or another automation.

## The pieces in UiPath

![Three stages. In Studio, the developer builds the process. Orchestrator schedules, assigns and keeps the logs. Robot runs the process on the machine.](platform.en.svg)

The [Robot runs the processes built in Studio](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/about-robots). [Orchestrator](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/introduction) delivers the right version of the process to each robot, splits the work through queues and stores the logs.

## When the robot fails

Some item always goes wrong. In a queue, each one has [its own status](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/queue-item-statuses), so the robot can move on to the next:

![Four invoices in a queue. 101 is entered. 102 has no number, a business exception, and a person fixes it. On 103 the system freezes, a system exception, and the robot tries again and succeeds. 104 is entered.](errors.en.svg "Example with made-up data")

Invoice 102 hit a business exception: a piece of data is missing, and trying again won't make it appear. What helps is [telling someone](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/business-exception-vs-application-exception). Invoice 103 hit a system exception, which UiPath calls an *application exception*. That one is worth repeating, because the system may be back.

By default, Orchestrator [retries only system exceptions](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/business-exception-vs-application-exception), and only if the queue has Auto Retry on. The number of retries [has a limit](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/managing-queues-in-orchestrator), which you set on the queue. To pick the right type in your own project, see [Business or system exception?](/articles/business-vs-system-exceptions/)

## When it's worth it

![Two lists. Good candidate: rules are well defined, data is digital and consistent, many repetitions, systems are stable. Better to wait: each case needs an opinion, paper or text with no pattern, happens once in a while, screens keep changing.](fit.en.svg)

The 2026 review lands on similar criteria: [clear rules, high volume, structured digital data, stable inputs and little human judgment](https://www.mdpi.com/2227-7080/14/4/225). Another review, by Brazilian researchers, adds [standardized tasks with few exceptions](https://www.scielo.br/j/babt/a/YHf9Tsnvw9JZtvdcxBMHDPx/?lang=en).

### Do the math

A process can meet every criterion and still not pay off. Compare the time the robot gives back with what it costs:

<!-- rpa-calculator -->

Savings cover only [the share the robot handles on its own](https://www.keyence.com/ss/products/software/rk/resources/blogs/how-to-calculate-rpa-roi.jsp), because exceptions still go to a person. The payback time is the development cost divided by the monthly savings, after maintenance. Add [licenses and infrastructure](https://www.automationanywhere.com/company/blog/rpa-thought-leadership/how-to-more-accurately-calculate-rpa-roi) to maintenance too. In the hourly cost, include [payroll taxes and benefits](https://www.keyence.com/ss/products/software/rk/resources/blogs/how-to-calculate-rpa-roi.jsp).

The cutoffs behind the verdict are this article's rule of thumb, not an industry standard. Up to 12 months of payback, the suggestion is to automate. At 30% exceptions or more, it is to look at what causes them first.

## What about AI agents?

![A free-text email asks to change the customer's address. The agent interprets the request and the robot carries out the address change.](agent.en.svg "One way to split the work between agent and robot")

An agent uses a language model and suits [unstructured input, or cases where you can't code the path in advance](https://docs.uipath.com/agents/automation-cloud/latest/user-guide/agent-vs-workflows). A traditional workflow is better at repetitive tasks with clear rules, because the same input always follows the same path. You can combine them: the agent interprets, the robot executes.

## References

The UiPath, Automation Anywhere and Keyence pages, checked in December 2026, come from companies that sell RPA, so read the comparisons with that in mind.

- Khantong and Sriboonlue (2026): [Robotic Process Automation in Business Process Management: A Systematic Literature Review and an Integrated Framework](https://www.mdpi.com/2227-7080/14/4/225), Technologies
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

The UiPath icons in the figures come from [Apollo](https://github.com/UiPath/apollo-ui), the company's open-source design system, under the [MIT license](https://github.com/rodolfoplondero/rodolfoplondero.github.io/blob/master/articles/LICENSE-uipath-icons.txt). UiPath is a trademark of UiPath, Inc., which did not review or endorse this article.
