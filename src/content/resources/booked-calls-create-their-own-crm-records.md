---
title: "A booked call should create its own CRM record"
description: "When a prospect books a call, someone usually creates the contact and the deal by hand, if they remember. How I connect the scheduling tool to the CRM so it happens on every booking."
publishDate: 2026-12-08
author: "Ian Chamberland"
excerpt: "When a prospect books a call, someone usually creates the contact and the deal by hand. A webhook from the scheduling tool can do it on every booking, cancellations included."
tags: ["Scheduling", "HubSpot", "n8n"]
topic: "Lead follow-up"
draft: false
---

A prospect books a demo. The scheduling tool sends a confirmation, and then someone, usually the rep, creates the contact in the CRM, logs the meeting, and maybe opens a deal. On a busy week some of those bookings never make it into the CRM at all, and the pipeline report is short by exactly those calls.

I connect the booking tool to the CRM so that every booking, change and cancellation updates the record without anyone typing.

## How it fits together

Cal.com, the scheduling tool I use in this example, sends a webhook the moment a booking is created, moved or cancelled. n8n receives the webhook, shapes the data, and calls the HubSpot API to create or update the contact and the deal.

I prefer a webhook to a scheduling tool's own HubSpot app because I decide exactly which fields get written, including the answers to your intake questions, and the run log shows what happened on each booking.

## The steps

1. **Booking created:** find the contact by email or create it, create a deal in the stage you use for scheduled demos, associate the two, and log the meeting.
2. **Booking moved:** update the meeting time on the deal so the rep's view stays right.
3. **Booking cancelled:** move the deal to a stage you watch, and create a task for the rep to rebook.
4. **Last step on a new booking:** post to a Slack channel with the person's name, company and a link to the deal. Reps like seeing it, and it doubles as proof the workflow is still running.

## The two things that break it

**The attendee list.** Cal.com sends attendees as a list even when there is one person, so the email lives at the first item of the list. Point the workflow at the wrong place and it creates contacts with no email, or the HubSpot call fails.

**Deal stage IDs.** HubSpot stages have internal IDs that belong to one pipeline. Sending the stage name, such as "Demo scheduled", returns an error. By then the contact already exists, so you end up with a contact and no deal. Look the ID up once in the pipeline settings and use that.

## What to add next

Once bookings create deals reliably, a HubSpot workflow on the demo stage can start the follow-up as soon as the call is booked, so it does not wait for the rep to remember afterwards.

<p class="next">If your calendar and your CRM disagree about how many calls you had last month, <a href="/roi-call">book a free ROI call</a> and we can find out why.</p>
