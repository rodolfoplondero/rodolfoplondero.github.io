---
title: Business or system exception? How to choose in UiPath
description: The type of exception you throw decides whether REFramework retries the transaction. A simple rule to pick the right one.
date: 2026-12-22
tags: UiPath, REFramework, Exception handling
---

In REFramework, the type of the exception decides whether the robot tries the item again. To pick the type, imagine running the same item one minute later:

![Flowchart. If the result cannot change, throw a BusinessRuleException: the item is marked as failed and the robot moves on. If it can, leave it as a system exception: the robot restarts and retries up to the limit, then moves on.](flow.en.svg)

## Bad data: stop and report it

![Three panels. An invoice arrives with no number and the robot stops. The robot tries again and the invoice still has no number. A person adds the number and now it can run.](data.en.svg)

Throw a business exception and say what needs fixing:

```vbnet
Throw New BusinessRuleException("Invoice number is missing.")
```

## App failure: try again

![Three panels. An application freezes and the robot stops. The robot restarts the application and tries again. It works, with no help from anyone.](environment.en.svg)

You don't need to throw anything here. Let the error go up, because [anything that isn't a `BusinessRuleException`](https://docs.uipath.com/ixp/automation-cloud/latest/cm-user-guide/uipath-automation-framework) can be retried. With an Orchestrator queue, [turn Auto Retry on](https://docs.uipath.com/orchestrator/standalone/2025.10/user-guide/business-exception-vs-application-exception) as well.

## What a wrong type costs

![Bar chart: 1 run as a business exception, 4 runs as a system exception.](runs.en.svg "Runs spent on an invoice with no number, with a limit of 3 retries")

## Don't mix the two

![Bad data and a slow application both turn into a BusinessRuleException, and the person who receives them cannot tell which one they can fix.](catch-all.en.svg)

That's what happens when you catch everything and throw it again as a business exception:

```vbnet
Catch ex As Exception
    Throw New BusinessRuleException(ex.Message) ' avoid this
```

## References

- UiPath Documentation: [Business Exception vs Application Exception](https://docs.uipath.com/orchestrator/standalone/2025.10/user-guide/business-exception-vs-application-exception) (Orchestrator)
- UiPath Documentation: [UiPath Automation Framework](https://docs.uipath.com/ixp/automation-cloud/latest/cm-user-guide/uipath-automation-framework), a template based on REFramework
- UiPath Documentation: [Project Organization](https://docs.uipath.com/studio/standalone/2023.10/user-guide/project-organization) (Studio), on REFramework and error messages

The UiPath icons in the figures come from [Apollo](https://github.com/UiPath/apollo-ui), the company's open-source design system, under the [MIT license](https://github.com/rodolfoplondero/rodolfoplondero.github.io/blob/master/articles/LICENSE-uipath-icons.txt). UiPath is a trademark of UiPath, Inc., which did not review or endorse this article.
