---
title: "Three checks I put in front of every automated CRM write"
description: "A lot of duplicate and overwritten CRM records come from automation. Three checks before any workflow writes to the CRM stop them at the source."
publishDate: 2026-12-08
author: "Ian Chamberland"
excerpt: "Look before you create, never write a blank over a value, and give re-enrollment a way out. How I set up each check in HubSpot, n8n or Make, and what to do when two systems write the same field."
tags: ["CRM", "HubSpot", "Data Hygiene"]
topic: "CRM and data"
draft: false
---

A lot of the duplicate and overwritten records I find in a CRM were made by automation. A form, an import and an integration all write to the same database, and none of them looks at what is already there.

HubSpot makes this easy to miss. It matches contacts on email address, so a person who uses a personal address on your form and a work address with your rep becomes two contacts, each in different workflows. Its "set property value" action writes whatever it is given, a blank included, over a field someone filled in by hand.

Before any workflow writes to a client's CRM, I put three checks in front of it.

## Look before you create

Before a workflow creates a contact or a company, it searches for an existing one by email and by website domain. If it finds one, it updates that record. In n8n or Make this is a single lookup step placed before the create step. Of all the fixes here, this one stops the most duplicates.

## Never write a blank over a value

Every write checks the field first. If the field already holds a value and the new value is empty, the write is skipped. For fields that record where a lead came from, I go one step further and only set them when they are empty, so the first source is kept.

In a HubSpot workflow that is an if/then branch in front of the set action:

<div class="callout callout--steps">
<p><strong>Trigger:</strong> a form is submitted</p>
<p><strong>If</strong> “Lead source” is unknown: set it to “Inbound form”</p>
<p><strong>Otherwise:</strong> leave it alone</p>
</div>

## Give re-enrollment a way out

Re-enrollment lets a contact who changes job title go back through lead scoring. Without an exit, though, a contact can be halfway through one workflow when a form fill starts another, and they get the same email twice or land in a sequence they already finished.

I pair every re-enrolling workflow with a property that marks it complete and a filter that keeps completed contacts out. Before a workflow enrolls anyone in a sales sequence, it checks they are not already active in one. If they are, it creates a task for the rep instead.

## A note on two-way syncs

This is not a fourth check, but it causes the same overwrites. If HubSpot syncs with Salesforce or a sequencing tool in both directions, decide which system owns each field before the sync goes on. Where a field syncs both ways, whichever side changed last wins, so a rep's small edit at 9:01 can undo enrichment that ran at 9:00.

I keep a one-page table for this with four columns: the field, the system that owns it, the direction it syncs, and the date it joined the sync. A new field gets its row before it is added to the sync.

<p class="next">To find out which of your workflows write without checking, <a href="/roi-call">book a free ROI call</a> and bring a list of what writes to your CRM.</p>
