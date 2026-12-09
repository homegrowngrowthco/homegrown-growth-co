---
title: "Why your follow-up sequence stops after the second email"
description: "A sequence can look busy while it quietly drops people after step two. Here is the step-by-step audit I run before anyone rewrites the copy or buys a new tool."
publishDate: 2026-12-08
author: "Ian Chamberland"
excerpt: "The sequence says it is running, yet replies have dried up. The cause is usually how the sequence exits, and you can find it in an afternoon."
tags: ["Sequences", "Follow-up", "HubSpot"]
topic: "Lead follow-up"
draft: false
---

The sequence report says everything is running and emails are going out, but replies have dried up and the pipeline has stopped moving. Before anyone rewrites the copy, I check the rules that decide when a person leaves the sequence.

You see the same problems in most sequencing tools, and a sequence-level report hides them.

## Where sequences lose people

**The exit fires too early.** An open sets an "interested" tag, an automation reads the tag, and the person comes out of the sequence before step three. They never read the email that explained what you do. Opens are a weak signal in any case, because some email apps load every message automatically and register an open nobody made.

**Auto-replies count as replies.** Out-of-office messages, unsubscribe confirmations and calendar acceptances get logged as replies. The sequence stops, the rep sees a reply on the record and assumes someone is following up, and nobody is.

**One step lands in spam.** A batch of step-four emails goes to junk, but the sequence keeps moving people forward and logging each email as sent.

## The audit

1. **Look at each step on its own.** For every step, count how many people reached it and how many left there. A big drop at one step is the first place to look.
2. **Read a sample of the replies.** Sort them into real replies, auto-replies and unsubscribes. If many of the "replies" are out-of-office messages, your exit rule is too broad.
3. **Trace every exit rule.** Write down each condition that takes someone out of the sequence, which system sets it, and how fast. Tags, lifecycle stage changes and other workflows all count.
4. **Check deliverability by step.** Compare bounces and real replies step by step, and send each step to a few test inboxes of your own. A step that gets no replies while the steps around it do may be landing in spam.

## Fixing what you find

Most of the time the fix is configuration in the tool you already have. Narrow the reply rule so it ignores auto-replies. Remove the exit on opens. Move the exit to a real reply or a booked meeting.

For the people already lost, I set up a nightly job in n8n. It finds contacts who match the leak (left after step two with no real reply, say), checks that they are not active in another sequence, and enrolls them in a short re-engagement sequence written for people who stopped hearing from you halfway.

If a contact has not replied by day five, I add a LinkedIn step before the next email.

## Before you buy a new tool

Run the audit first. If it shows replies being misread at scale, or your tool cannot add a step outside email, that is a reason to look at another sequencer. If it shows exit rules set too tight, that is an afternoon of changes.

<p class="next">If your sequences are sending and the meetings are not coming, <a href="/roi-call">book a free ROI call</a> and we can trace where people are leaving.</p>
