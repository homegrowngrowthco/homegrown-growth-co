---
title: "Count where your data changes hands before you count your tools"
description: "A sales and marketing stack gets expensive and unreliable at the points where two tools write the same record. How I review a stack, and the one rule that keeps it from growing back."
publishDate: 2026-12-08
author: "Ian Chamberland"
excerpt: "A stack gets unreliable at the points where two tools write the same record. Fewer of those points matters more than fewer tools."
tags: ["Tech Stack", "RevOps", "Integrations"]
topic: "Strategy and measurement"
draft: false
---

Sales wanted sequences, so someone bought a sequencer. The account executives wanted something more serious, so a second one arrived. The reps said the contact data was bad, so a data tool came next. A year later there are three tools doing one job, and nobody can say for certain where a contact record really lives.

Part of it comes from the platforms, which keep putting new features behind higher tiers. Part of it comes from reps buying tools for themselves after a good cold email or a demo at a conference.

## The number I look at first

When I review a client's stack, the first thing I count is the places where a contact or a deal is written by more than one tool. Each of those is a sync that can go wrong. A six-tool stack where data flows one way into the CRM is easier to live with than a four-tool stack where three tools write back to it.

So for every tool, I write down what it reads, what it writes, and where it writes it. Then I draw the arrows. The tools with arrows going both ways into the CRM are where the problems are.

## Keep, combine or cancel

With the arrows drawn, every tool gets one of three answers:

- **Keep** it if people use it and it pays back.
- **Combine** it when two tools do the same job. Pick one and move the work over.
- **Cancel** it when nobody logs in. Check the admin usage data where the tool has it, and ask the people who are supposed to use it.

A case I look for: two data tools, because nobody trusted the first one. Often the first one was set up badly, and fixing that removes the need for the second.

## One direction for the data

The shape I aim for: data comes in through enrichment and forms, the CRM is the record, and the tools that send email or make calls read from the CRM and log their activity back to it. Each field has one owner. When a tool has to write back, it writes to its own fields, and the CRM decides what to keep.

## Someone has to own the cancel decision

Stacks grow back because sales leaders buy tools, marketing buys tools, and operations inherits the connections. Nobody's job is to switch the old tool off when a new one covers the same need. I tell every client to put one person in charge of that decision and to review the list of tools every quarter, with renewal dates next to each one.

<p class="next">If you are not sure what your stack costs or what connects to what, a <a href="/tech-stack-audit">tech stack audit</a> maps it. <a href="/roi-call">Book a free ROI call</a> to see whether you need one.</p>
