---
title: "How I catch an automation that has quietly stopped working"
description: "Most broken workflows never throw an error anyone sees. One log row per run and a daily count against what you expected will show you within a day."
publishDate: 2026-12-08
author: "Ian Chamberland"
excerpt: "Most broken workflows never throw an error anyone sees. One log row per run and a daily count against what you expected will show you within a day."
tags: ["Automation", "Zapier", "n8n", "Make"]
topic: "Automation"
draft: false
---

Most broken automations look fine. The workflow is switched on, nobody gets an alert, and the CRM fills up as usual. Then a rep asks why a batch of leads went to the wrong sequence, you open the history, and you find a step that has been failing for weeks.

I add the same small check to every client workflow that matters. It is quick to set up and works the same in any tool.

## How a workflow fails without telling anyone

Some failures raise an error, and the error sits in a run history that people only open once they know something is wrong. Others raise nothing at all. A step gets an empty value back, the next step writes that empty value into the CRM, and the run is marked as a success.

What you get are records that look complete and are not: a routing field that says "undefined", or an enrichment step that skipped part of last month's leads. Nothing on the record tells you.

## The check: one row per run, one count per day

1. Give every important workflow a final step that writes one row to a sheet or a table: the record ID, the time, and whether the run finished.
2. Once a day, count yesterday's finished rows and compare the count with what should have happened. If 200 new leads came in, there should be 200 rows.
3. When the two numbers differ, post the gap to a Slack channel that someone reads every day.

If 200 leads should have been enriched and you see 140 rows, you know which workflow to open and roughly when it broke. Otherwise you hear about it from a rep.

## When I move a workflow to another tool

Zapier is fine for short jobs where a missed run costs little. Once a workflow has more than a few steps and a wrong result costs you a lead, I build it in n8n or Make. In n8n you draw an error path the same way you draw the normal one, so a failure can write its own row and send its own alert. Make keeps a detailed log of every run and lets you decide what happens to a run that did not finish.

I keep the daily count after a move as well. An error path only catches failures the tool notices, and the count also catches a trigger that has stopped firing altogether.

For workflows inside HubSpot, there is a second check worth running: [finding the contacts that left a workflow early](/resources/find-leads-your-workflows-dropped).

## Where I start on a new account

I list the workflows that write to fields used for routing, ownership or lifecycle stage. Any of those with more than three steps and no error path gets the log row first. Then I ask when someone last opened its run history, because that tells me how long a failure could have gone unseen.

<p class="next">If you are not sure which of your workflows are still doing their job, <a href="/roi-call">book a free ROI call</a> and we can go through the ones that touch your pipeline.</p>
