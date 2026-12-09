---
title: "Finding the leads your HubSpot workflows dropped"
description: "HubSpot does not tell you when contacts leave a workflow early. The enrollment history does. Here is the check I run in the first week with a new client."
publishDate: 2026-12-08
author: "Ian Chamberland"
excerpt: "HubSpot never tells you when contacts leave a workflow before the last step. The enrollment history does, and the check takes an afternoon."
tags: ["HubSpot", "Workflows", "Automation"]
topic: "Automation"
draft: false
---

HubSpot does not tell you when a contact leaves a workflow early. If forty leads skipped your hand-off to sales this week, no alert goes out. It shows up in one place, the workflow's enrollment history, which is easy to forget about until something has already gone wrong.

This is a check I run in the first week with a new client.

## Run the unenrolled filter

Pick the five workflows closest to revenue. Usually that means the hand-off to sales, demo follow-up, nurture for open deals, renewal reminders and any re-engagement flow. Open each one's enrollment history and filter by "unenrolled". My rule of thumb: if more than one contact in ten left before the last step, I treat that workflow as a leak and find out why. Some dropouts are correct, such as a lead who booked a call, so the point is to read the reasons.

## Why contacts drop out

**An unenrollment trigger fires too soon.** A nurture starts when a deal reaches "Proposal sent" and stops when the stage changes. A rep moves the stage the same afternoon, and the buyer gets one email followed by silence.

**The workflow removes people who stop matching the trigger.** With that setting on, a contact leaves the moment a list or property in the trigger changes, even halfway through. A trigger such as "is in the Active customers list" changes often.

**A branch reads the value when it runs.** A branch on job title checks the title at the moment the step fires. If enrichment or a Salesforce sync changed the title after enrollment, the contact goes down the other path.

**Delays land later than planned.** Business-day delays and send windows can push a next-day follow-up past the weekend. On a sales follow-up, check what each delay step really does with a lead that comes in late on a Friday.

## Test with a contact you control

For any workflow with branches, I enroll a test contact and read its history after each step. Compare the time the branch ran with the time the property last changed. That shows whether the contact went where the workflow was meant to send it.

## Match the dropouts to deals

Pull the contacts who left the sales hand-off workflow early and look up their deals from the same period. If stalled and lost deals keep turning up on that list, the workflow is costing you revenue, and now you have the list of deals to prove it.

## Decide where the logic should live

HubSpot workflows handle simple triggers well: a contact is created, a deal changes stage, a form comes in. When the logic needs several branches, data from outside HubSpot, or error handling, I build that part in n8n, where every run has a log of what each step received and returned.

I run this check monthly for retainer clients, on the same five workflows.

<p class="next">If you want a second pair of eyes on the workflows that feed your pipeline, <a href="/roi-call">book a free ROI call</a>.</p>
