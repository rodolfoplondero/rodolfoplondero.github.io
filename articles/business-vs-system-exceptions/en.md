---
title: Business or system exception? How to choose in UiPath
description: The type of exception you throw decides whether REFramework retries the transaction. A simple rule to pick the right one.
date: 2026-12-22
tags: UiPath, REFramework, Exception handling
draft: true
---

In REFramework, the type of an exception is a decision, not a label. It tells the robot whether trying again could work.

## The rule

Ask one question: **if the robot runs this same item again in one minute, could the result change?**

| Answer | Type | What REFramework does |
| --- | --- | --- |
| No | `BusinessRuleException` | Marks the item as failed and moves to the next one |
| Yes | Any other exception (system) | Restarts the applications and retries, up to the configured limit |

## Business exception: the data is the problem

An invoice with no number will still have no number on the second try. Retrying only wastes robot time.

```vbnet
If String.IsNullOrWhiteSpace(invoiceNumber) Then
    Throw New BusinessRuleException("Invoice number is missing.")
End If
```

Write the message for the person who will fix the data. "Invoice number is missing" helps. "Validation failed" does not.

## System exception: the environment is the problem

A selector that was not found, a timeout or an application that closed may all work on the next try. Let these errors rise to the framework, and do not turn them into business exceptions.

## The common mistake

Catching everything and throwing it again as a business exception hides real failures:

```vbnet
Catch ex As Exception
    Throw New BusinessRuleException(ex.Message)
```

A slow application now looks like bad data. The item is never retried, and the business team gets a problem that is not theirs.

## Before you throw

- Could a retry work? If so, leave it as a system exception.
- Does the message say what is wrong with the data, and in which item?
- Does someone know what to do when this exception reaches the report?
