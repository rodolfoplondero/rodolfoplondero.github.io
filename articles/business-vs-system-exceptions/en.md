---
title: Business or system exception? How to choose in UiPath
description: The type of exception you throw decides whether REFramework retries the transaction. A simple rule to pick the right one.
date: 2026-12-22
tags: UiPath, REFramework, Exception handling
draft: true
---

When you throw an exception in REFramework, its type tells the framework whether to try the item again. If you pick the wrong one, the robot either wastes time on retries or gives up on something that would have worked a minute later.

## The one-minute test

I would start with this question: if the robot ran the same item again in one minute, could the result change?

![Flowchart. If the result cannot change, throw a BusinessRuleException: the item is marked as failed and the robot moves on. If it can, leave it as a system exception: the robot restarts and retries up to the limit, then moves on.](flow.en.svg "What each answer leads to in REFramework")

In the framework, [anything that isn't a `BusinessRuleException`](https://docs.uipath.com/ixp/automation-cloud/latest/cm-user-guide/uipath-automation-framework) counts as a system exception. If your items come from an Orchestrator queue, the retry also depends on [Auto Retry being turned on for that queue](https://docs.uipath.com/orchestrator/standalone/2025.10/user-guide/business-exception-vs-application-exception).

## When the data is wrong

If an invoice arrives without a number, it still won't have one on the second try. That's a business exception, because someone has to fix the data first. Treated as a system exception, the same invoice would use up every retry:

![Bar chart: 1 run as a business exception, 4 runs as a system exception.](runs.en.svg "Runs spent on an invoice with no number, with a limit of 3 retries")

```vbnet
If String.IsNullOrWhiteSpace(invoiceNumber) Then
    Throw New BusinessRuleException("Invoice number is missing.")
End If
```

Whoever fixes the data will probably only see the message, so say what's wrong and in which item. With something like "Validation failed", they would have to open the log to find out what to correct.

## When the environment fails

Selectors that aren't found, timeouts and applications that close on their own are different, since any of them may work on the next attempt. Let these errors go up to the framework, which already knows how to restart and retry.

## Watch out for the catch-all

It's tempting to catch everything and throw it again as a business exception:

```vbnet
Catch ex As Exception
    Throw New BusinessRuleException(ex.Message)
```

The problem is that a slow application now looks like bad data. REFramework never retries the item, and the business team gets a failure they can't fix.

So if a retry could work, leave it as a system exception. And before you add a new business exception, check that someone will know what to do when it shows up in the report.

## References

- UiPath Documentation: [Business Exception vs Application Exception](https://docs.uipath.com/orchestrator/standalone/2025.10/user-guide/business-exception-vs-application-exception) (Orchestrator)
- UiPath Documentation: [UiPath Automation Framework](https://docs.uipath.com/ixp/automation-cloud/latest/cm-user-guide/uipath-automation-framework), a template based on REFramework
- UiPath Documentation: [Project Organization](https://docs.uipath.com/studio/standalone/2023.10/user-guide/project-organization) (Studio), on REFramework and error messages
