---
title: Who retries, REFramework or the queue?
description: MaxRetryNumber and the queue's Auto Retry seem to do the same job. See which one retries the item and what happens when both are on.
date: 2026-12-28
tags: UiPath, REFramework, Orchestrator, Queues
---

If the item comes from an Orchestrator queue, the queue retries it. If it comes from somewhere else, such as a spreadsheet, REFramework does. And each one uses a different limit:

![Two cases. When the item comes from a queue, the queue itself retries it, up to Max # of retries. When it comes from a spreadsheet, REFramework retries it, up to MaxRetryNumber.](who.en.svg)

Both retry system exceptions only. A business exception [does not come back by default](https://docs.uipath.com/orchestrator/standalone/2025.10/user-guide/business-exception-vs-application-exception), because the data would still be wrong. If you are not sure which is which, start with [this article](/articles/business-vs-system-exceptions/).

## With a queue, the item comes back as new

On a system exception, REFramework marks the transaction as failed, closes the applications and moves on to the next item. Orchestrator handles the retry: with Auto Retry on, it marks the item as [`Retried`](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/queue-item-statuses) and [puts a copy in the queue](https://open-exam-prep.com/study-guides/uipath-dev-professional/reframework-exception-handling/retry-mechanisms-queue-vs-framework), which any robot working that queue can pick up:

![Three runs of the same item, all with errors. The first two end as Retried and the item comes back as new. The third ends as Failed, because the limit was 2.](queue.en.svg "Example with Max # of retries set to 2")

`Max # of retries` goes [from 1 to 50](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/managing-queues-in-orchestrator) and does not count the first run. With 2, the item runs up to three times. If you raise the limit later, items that already failed stay as they are, because the new value only applies to later failures.

## Without a queue, the robot repeats the same row

A spreadsheet has no status and no Auto Retry, so the template counts the attempts. The limit is `MaxRetryNumber`, on the Constants sheet of `Config.xlsx`:

![Row 3 of the spreadsheet fails on the first run and on both retries. After that, the robot moves on to row 4.](spreadsheet.en.svg "Example with MaxRetryNumber set to 2")

Before each retry, it closes the applications and opens them again. When it reaches the limit, it [resets the counter and moves on to the next row](https://github.com/UiPath-Services/StudioTemplates/blob/1fb525b50478a3bd08f409de3648fdb579249cb5/REFramework/contentFiles/any/any/pt0/VisualBasic/Framework/RetryCurrentTransaction.xaml).

## With both on, the queue wins

On the UiPath forum, [one answer](https://forum.uipath.com/t/max-retry-in-reframework/719630) says `Config.xlsx` comes first and [another](https://forum.uipath.com/t/queue-retry-number-in-config/750488) says the queue takes priority. Going by the template's code, the second one is right: when the transaction is a queue item, it [always moves on to the next one](https://github.com/UiPath-Services/StudioTemplates/blob/1fb525b50478a3bd08f409de3648fdb579249cb5/REFramework/contentFiles/any/any/pt0/VisualBasic/Framework/RetryCurrentTransaction.xaml), whatever `MaxRetryNumber` says. That is also why you never get the two limits added together.

![Three combinations for queue items. Auto Retry on and MaxRetryNumber 0: the queue retries and the log is right. Auto Retry on and MaxRetryNumber 3: the queue retries, but the log can be wrong. Auto Retry off and MaxRetryNumber 3: nobody retries, and the log says Retry: 0.](both.en.svg "Queue items, with the unmodified template")

Watch out for the third case. The log shows a line like this, but the item never comes back:

```
System exception. Retry: 0. ...
```

The message appears because `MaxRetryNumber` is above zero, but the retry was left to a queue that does not retry. The field's description in `Config.xlsx` already asks for zero: [`Must be 0 if working with Orchestrator queues`](https://github.com/UiPath-Services/StudioTemplates/blob/1fb525b50478a3bd08f409de3648fdb579249cb5/REFramework/contentFiles/any/any/pt0/VisualBasic/Data/Config.xlsx).

This is how template 26.10.1 works. If your project is older or has been modified, check its `RetryCurrentTransaction.xaml` file.

## Retrying inside Process

Sometimes you can't wait for the copy to come back through the queue. In September 2026, someone [asked on the forum](https://forum.uipath.com/t/how-to-retry-queue-item-immediately-in-reframework/5777046) how to retry the item right away, before getting the next one, and several answers suggested a loop inside Process. That works, except that the queue still does its own retries on top, and the attempts multiply:

![Three by three grid. Each of the three runs from the queue goes three times through the Process loop, which makes nine runs of the same item.](nine.en.svg "A loop of 3 attempts and Max # of retries set to 2")

If you retry inside Process, turn off Auto Retry for failed items.

## What to set

- Queue items: `MaxRetryNumber` at 0, Auto Retry on, and the limit on the queue.
- Items from a spreadsheet or another source: the limit in `MaxRetryNumber`.

If the robot dies halfway through, the item stays `In Progress` and, [after about 24 hours](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/queue-item-statuses), becomes `Abandoned`. It [only comes back by itself](https://open-exam-prep.com/study-guides/uipath-dev-professional/reframework-exception-handling/retry-mechanisms-queue-vs-framework) if you also select **Abandoned items** under Auto Retry. According to the documentation for cloud Orchestrator, that option is also what [makes the limit field appear](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/managing-queues-in-orchestrator).

## References

Pages consulted in December 2026.

- UiPath: [source code of the REFramework 26.10.1 template](https://github.com/UiPath-Services/StudioTemplates/tree/1fb525b50478a3bd08f409de3648fdb579249cb5/REFramework), on GitHub
- UiPath Documentation: [Managing Queues in Orchestrator](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/managing-queues-in-orchestrator)
- UiPath Documentation: [Queue Item Statuses](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/queue-item-statuses) (Orchestrator)
- UiPath Documentation: [Business Exception vs Application Exception](https://docs.uipath.com/orchestrator/standalone/2025.10/user-guide/business-exception-vs-application-exception) (Orchestrator)
- OpenExamPrep (2026): [Retry Mechanisms: Queue Retries vs. REFramework MaxRetryNumber](https://open-exam-prep.com/study-guides/uipath-dev-professional/reframework-exception-handling/retry-mechanisms-queue-vs-framework), a study guide not affiliated with UiPath
- UiPath Forum, answers from the community: [Max retry in REFramework](https://forum.uipath.com/t/max-retry-in-reframework/719630) (2024), [Queue retry number in Config](https://forum.uipath.com/t/queue-retry-number-in-config/750488) (2024) and [How to retry queue item immediately in REFramework](https://forum.uipath.com/t/how-to-retry-queue-item-immediately-in-reframework/5777046) (2026)

The robot icon in the figures comes from [Apollo](https://github.com/UiPath/apollo-ui), UiPath's open-source design system, under the [MIT license](https://github.com/rodolfoplondero/rodolfoplondero.github.io/blob/master/articles/LICENSE-uipath-icons.txt). UiPath is a trademark of UiPath, Inc., which did not review or endorse this article.
