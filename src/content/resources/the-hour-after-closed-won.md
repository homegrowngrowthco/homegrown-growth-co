---
title: "What should happen in the hour after a deal closes"
description: "The hand-off from sales to customer success is where new customers first get dropped. Here is the automation I build so the kickoff gets booked and nobody has to remember."
publishDate: 2026-12-08
author: "Ian Chamberland"
excerpt: "The hand-off from sales to onboarding is where a new customer first gets dropped. One workflow on closed won, and a reminder at 24 hours, keeps it from happening."
tags: ["HubSpot", "Customer Success", "Automation"]
topic: "Automation"
draft: false
---

A rep closes a deal and the customer is ready to start. Then the person who runs onboarding gets a Slack message with a company name and a number, the customer gets a generic welcome email, and the kickoff call waits until someone finds time to ask the rep what was promised.

This is one of the first automations I build for clients with a sales team and an onboarding team, because it is short and it runs on every deal you win.

<figure class="pic">
<div class="pic__dg">
<svg class="dg dg--post" viewBox="-2 0 374 398" role="img" aria-label="When a deal moves to closed won, onboarding gets a message with the deal details, a kickoff task is created, a note is logged on the deal, and a reminder goes out if nobody has contacted the customer within a day.">
<defs><marker id="ah-post-handoff" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="dg-head" /></marker></defs>
<rect class="b" x="0" y="4" width="370" height="64" rx="4" /><text class="t" x="18" y="32">Deal moves to closed won</text><text class="s" x="18" y="56">the workflow runs once</text>
<path class="ln" d="M185 68 L185 83" marker-end="url(#ah-post-handoff)" />
<rect class="b" x="0" y="86" width="370" height="64" rx="4" /><text class="t" x="18" y="114">Message to onboarding</text><text class="s" x="18" y="138">account, contact, value, link</text>
<path class="ln" d="M185 150 L185 165" marker-end="url(#ah-post-handoff)" />
<rect class="b" x="0" y="168" width="370" height="64" rx="4" /><text class="t" x="18" y="196">Kickoff task created</text><text class="s" x="18" y="220">meeting due in three days</text>
<path class="ln" d="M185 232 L185 247" marker-end="url(#ah-post-handoff)" />
<rect class="b" x="0" y="250" width="370" height="64" rx="4" /><text class="t" x="18" y="278">Note on the deal</text><text class="s" x="18" y="302">what ran, and when</text>
<path class="ln" d="M185 314 L185 329" marker-end="url(#ah-post-handoff)" />
<rect class="b b--sun" x="0" y="332" width="370" height="64" rx="4" /><text class="t" x="18" y="360">First contact in a day</text><text class="s s--strong" x="18" y="384">a reminder goes out if not</text>
</svg>
</div>
<figcaption>Every step leaves a trace on the deal, so anyone can see what happened.</figcaption>
</figure>

## Start the workflow on closed won, once

In HubSpot, create a deal workflow that starts when the deal stage becomes Closed won, and turn re-enrollment off. A deal that gets reopened and closed again should not send a second welcome.

If every new customer goes to the same onboarding person, or a simple rotation, HubSpot can do the whole job on its own. If the assignment depends on things like deal size or region, I send the deal to Make or n8n with a webhook and assign it there.

## Send the context with the alert

The message to onboarding carries what they need for the first call, so they do not have to go back to the rep:

- the account and the main contact, with their email
- the deal value and who closed it
- a link to the deal in the CRM
- the ask: contact the customer within 24 hours

## Create the task and log what happened

The workflow then creates a task for the onboarding owner to hold the kickoff meeting, due three business days out and linked to the deal. Last, it writes a note on the deal saying the hand-off ran, when it ran, and who was told. If a customer asks why nobody called, the note shows what ran.

## Add the reminder before anything else

Once the core flow works, the extension I add first is a reminder. Twenty-four hours after the hand-off, the workflow checks whether the onboarding owner has logged a call, an email or a meeting with the customer. If not, it messages them again. It takes a few minutes to build, and it catches the first contact that slips on a busy day.

After that, a kickoff email sent from the onboarding owner's own address, and a checklist created in your project tool, are both worth adding.

## Test it with a fake deal

Before switching it on, move a test deal to closed won and check each step: the webhook fired, the message arrived, the task and the note are on the deal. When something fails, the cause is usually a missing deal property, a broken Slack connection, or a field name spelled differently in the two tools.

<p class="next">If your new customers wait on a hand-off that nobody owns, <a href="/roi-call">book a free ROI call</a> and we can map yours.</p>
