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

| Answer | Type | What REFramework does |
| --- | --- | --- |
| No | `BusinessRuleException` | Marks the item as failed and moves to the next one |
| Yes | Any other exception (system) | Restarts the applications and retries, up to the configured limit |

## When the data is wrong

If an invoice arrives without a number, it still won't have one on the second try. That's a business exception, because someone has to fix the data first.

```vbnet
If String.IsNullOrWhiteSpace(invoiceNumber) Then
    Throw New BusinessRuleException("Invoice number is missing.")
End If
```

That person will probably only see the message, so say what's wrong and in which item. With something like "Validation failed", they would have to open the log to find out what to correct.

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
