---
title: "Look up the company before you route the lead"
description: "Most lead routing runs on whatever the person typed into a form. Adding one lookup before the routing rules makes the assignment far more reliable."
publishDate: 2026-12-08
author: "Ian Chamberland"
excerpt: "Most lead routing runs on whatever someone typed into a form. One lookup on the company's domain, before any rule runs, gives the rules something reliable to work with."
tags: ["Lead Routing", "HubSpot", "n8n"]
topic: "Lead follow-up"
draft: false
---

When a lead comes in through a form, most routing runs on what the person typed. The job title says "Founder", the company says "Freelance", the company size is blank. The lead goes to the wrong rep or the wrong sequence and waits there until someone notices.

The change I make for clients is one extra step: look the company up before any routing rule runs.

<figure class="pic">
<div class="pic__dg">
<svg class="dg dg--post" viewBox="-2 0 374 398" role="img" aria-label="A form submission is enriched by its domain, checked against the CRM, run through the routing rules, and assigned to an owner who is told in Slack.">
<defs><marker id="ah-post-route" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="dg-head" /></marker></defs>
<rect class="b" x="0" y="4" width="370" height="64" rx="4" /><text class="t" x="18" y="32">Form submitted</text><text class="s" x="18" y="56">name, email, a few answers</text>
<path class="ln" d="M185 68 L185 83" marker-end="url(#ah-post-route)" />
<rect class="b" x="0" y="86" width="370" height="64" rx="4" /><text class="t" x="18" y="114">Look up the company</text><text class="s" x="18" y="138">size and industry, by domain</text>
<path class="ln" d="M185 150 L185 165" marker-end="url(#ah-post-route)" />
<rect class="b" x="0" y="168" width="370" height="64" rx="4" /><text class="t" x="18" y="196">Already in the CRM?</text><text class="s" x="18" y="220">yes: keep the current owner</text>
<path class="ln" d="M185 232 L185 247" marker-end="url(#ah-post-route)" />
<rect class="b" x="0" y="250" width="370" height="64" rx="4" /><text class="t" x="18" y="278">Apply the rules</text><text class="s" x="18" y="302">read from one territory sheet</text>
<path class="ln" d="M185 314 L185 329" marker-end="url(#ah-post-route)" />
<rect class="b b--sun" x="0" y="332" width="370" height="64" rx="4" /><text class="t" x="18" y="360">Owner assigned</text><text class="s s--strong" x="18" y="384">and told in Slack</text>
</svg>
</div>
<figcaption>Look the company up first, then route.</figcaption>
</figure>

## The steps, in order

1. **The form sends each submission to a webhook.** A HubSpot form, a multi-step form tool or your own site form all work. If you need more than three qualifying questions, a multi-step form with branching is easier on the person filling it in.
2. **Tidy the data.** Trim stray spaces, lower-case the email, and take the domain from the email address.
3. **Look the company up by its domain.** An enrichment service returns company size, industry and location. A work domain tells you far more than a free-text company name.
4. **Check the CRM.** If the person or the company already exists, the lead goes to whoever owns that account.
5. **Apply the routing rules.** Territory, company size, the product they asked about.
6. **Create or update the record and assign it.** Then post a message to the owner in Slack with a link to the record, so they hear about it without opening the CRM.

## Keep the rules in one place

Territories change, sometimes mid-quarter. I keep the rules in a sheet or a small table that the workflow reads on every run, so a change is an edit to one row. Round-robin works as the fallback for leads that match no rule.

HubSpot can do the routing itself while the rules are simple. Deeply nested branches in a HubSpot workflow get hard to change, so once the rules need outside data or several levels of branching, I build the routing in n8n or Make.

## Watch the time to first touch

Once routing runs by itself, measure the time from form to first call or email, every week. If that number goes up, something in the chain has broken, and you will see it before the reps do.

<p class="next">If your leads wait for someone to read and assign them, <a href="/roi-call">book a free ROI call</a> and I'll show you where I would start.</p>
