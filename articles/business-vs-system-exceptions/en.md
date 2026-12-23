---
title: Business or system exception? How to choose in UiPath
description: The type of exception you throw decides whether REFramework retries the transaction. A simple rule to pick the right one.
date: 2026-12-22
updated: 2026-12-23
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

## When every item fails

The one-minute rule is misleading in one case. If the application password has expired, a retry won't help, but there is nothing wrong with the item either. It is still a system exception, and the robot has to stop:

![Eight invoices in a queue, with an expired application password. As a system exception, the robot stops after three errors and five invoices stay waiting. As a business exception, all eight invoices are marked as failed.](every-item.en.svg "Example with a limit of 3 errors in a row and no retries")

In REFramework, that is the job of `MaxConsecutiveSystemExceptions`, in `Config.xlsx`: [the robot stops](https://forum.uipath.com/t/understanding-the-variables-maxretrynumber-maxconsecutivesystemexceptions/841846) after that many system exceptions in a row. The template ships with [0, which turns the limit off](https://open-exam-prep.com/study-guides/uipath-dev-professional/reframework-exception-handling/consecutive-system-exceptions).

A business exception [sets that count back to zero](https://open-exam-prep.com/study-guides/uipath-dev-professional/reframework-exception-handling/consecutive-system-exceptions). With the wrong type here, the robot never reaches the limit. Each retry that fails counts too, so pick a limit higher than the total number of attempts for one item. Otherwise, a single bad item can stop the robot.

## Classify your error

There are three questions. Answer them for the error you have right now:

<!-- exception-classifier -->

If you can't tell which type it is, leave it as a system exception, because one more try costs little. Be careful with what was already saved. If the screen froze after "Save", a retry can enter the same invoice twice, so the robot should look for the invoice in the application before entering it again.

## References

- UiPath Documentation: [Business Exception vs Application Exception](https://docs.uipath.com/orchestrator/standalone/2025.10/user-guide/business-exception-vs-application-exception) (Orchestrator)
- UiPath Documentation: [UiPath Automation Framework](https://docs.uipath.com/ixp/automation-cloud/latest/cm-user-guide/uipath-automation-framework), a template based on REFramework
- UiPath Documentation: [Project Organization](https://docs.uipath.com/studio/standalone/2023.10/user-guide/project-organization) (Studio), on REFramework and error messages
- UiPath Forum (2025): [Understanding the variables MaxRetryNumber, MaxConsecutiveSystemExceptions](https://forum.uipath.com/t/understanding-the-variables-maxretrynumber-maxconsecutivesystemexceptions/841846), answers from the community
- OpenExamPrep (2026): [Consecutive System Exceptions & Graceful Process Termination](https://open-exam-prep.com/study-guides/uipath-dev-professional/reframework-exception-handling/consecutive-system-exceptions), a study guide not affiliated with UiPath

The UiPath icons in the figures come from [Apollo](https://github.com/UiPath/apollo-ui), the company's open-source design system, under the [MIT license](https://github.com/rodolfoplondero/rodolfoplondero.github.io/blob/master/articles/LICENSE-uipath-icons.txt). UiPath is a trademark of UiPath, Inc., which did not review or endorse this article.
