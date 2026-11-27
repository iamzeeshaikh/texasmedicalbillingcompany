---
title: "Charge Lag: How to Measure It and Cut It Down"
seoTitle: "What Is Charge Lag? How to Measure and Reduce It"
metaDescription: "Charge lag is the days between a patient visit and the charge being posted. How to calculate it, what a healthy number looks like, and how to shorten it."
summary: "Charge lag is the gap between the date of service and the day the charge is posted. It never shows up in days in AR, which is why it hides so well. Here is how to measure it, where the days go, and what shortens it."
category: revenue-cycle
tags: ["charge lag", "charge entry", "kpis"]
publishedDate: 2026-11-27
image: "small-practice-medical-billing-1"
relatedServices: ["charge-entry", "claims-submission", "practice-financial-reporting"]
relatedGuides: ["days-in-accounts-receivable", "timely-filing-denials"]
sources:
  - label: "MGMA: Foundational benchmarks and KPIs for medical practice operations"
    url: "https://www.mgma.com/articles/foundational-benchmarks-and-kpis-for-medical-practice-operations-in-2023"
  - label: "CMS: Internet-Only Manuals (Medicare Claims Processing Manual, Pub. 100-04)"
    url: "https://www.cms.gov/medicare/regulations-guidance/manuals/internet-only-manuals-ioms"
faqs:
  - question: "What is charge lag in medical billing?"
    answer: "Charge lag is the number of days between the date a service was performed and the date the charge for it was posted in the practice management system. Some reports extend the measurement to the date the claim was sent to the payer. It tells you how long finished work sits inside the practice before anyone can be billed for it."
  - question: "Is charge lag the same as claim lag?"
    answer: "They overlap but are not identical. Charge lag usually stops at charge posting, while claim lag (sometimes called billing lag or days to bill) runs through to the date the claim left your system. A practice can post charges the same day and still hold claims for a week in a scrubber queue, so it helps to track both."
  - question: "Should charge lag be counted in calendar days or business days?"
    answer: "Either works as long as you never switch. Calendar days are the stricter choice and they match how payers count filing limits, so they give a truer picture of deadline risk. Business days are kinder to the team and make Monday-heavy schedules look better than they are."
  - question: "Where do I find charge lag in my practice management system?"
    answer: "Most systems have a report with a name like charge lag, lag time, or date of service to entry date analysis, often under financial or productivity reports. If yours does not, export a charge detail report that includes both the service date and the posting or entry date and subtract one from the other in a spreadsheet. The vendor's support team can usually tell you which date field is the true posting date."
  - question: "Does charge lag affect days in accounts receivable?"
    answer: "Not directly, and that is the trap. Days in AR is calculated from charges that have already been posted, so time spent before posting is invisible to it. A practice can report a respectable days in AR figure while every dollar is actually arriving a week later than the number suggests."
  - question: "Who should own charge lag in a small practice?"
    answer: "One named person, usually the practice manager or billing lead, should own the number and review it weekly. The causes are split between providers who sign notes, coders who review them, and whoever enters charges, so without a single owner each group assumes the delay belongs to someone else. The owner does not have to fix every cause, only make each one visible."
  - question: "Is a charge lag of zero days realistic?"
    answer: "For routine office visits with integrated EHR charge capture, same-day or next-day posting is achievable for most encounters. It is not realistic for every service: surgical cases wait on operative reports, and hospital rounding charges often arrive from a separate workflow. Aim for a short lag on the bulk of visits and a known, controlled lag on the exceptions."
  - question: "How does charge lag differ for surgical and hospital-based services?"
    answer: "Procedural and hospital work depends on documents the practice does not fully control, such as dictated operative notes, facility face sheets and rounding lists. Lag for these services is normally reported separately from office visits so one group does not distort the other. A surgical practice with a blended average is usually hiding a fast clinic and a slow operating room schedule."
  - question: "Can a billing company reduce charge lag if providers are slow to sign notes?"
    answer: "Only part of it. A billing team can enter charges the day they become available, reconcile against the schedule and send providers a daily list of open encounters. The signature itself stays with the clinician, so practice leadership still has to set and enforce a documentation deadline."
  - question: "What is a late charge?"
    answer: "A late charge is one posted after the practice's own cutoff, often defined as after the period closed or after a set number of days from the service date. Tracking late charges as a share of total charges shows whether lag is a few stragglers or a habit. The cutoff is a policy the practice sets, so write it down and apply it consistently."
  - question: "How often should charge lag be reviewed?"
    answer: "Weekly is the right rhythm for the operational view, broken out by provider and location, because a backlog is far easier to clear at five days than at thirty. A monthly trend is enough for owners and partners. Reviewing it only at quarter end means the oldest charges may already be close to a payer filing limit."
  - question: "Does charge lag matter for patient balances too?"
    answer: "Yes. A late claim produces a late remittance, which produces a late patient statement, and patients are less likely to pay a bill that arrives months after a visit they barely remember. Shortening the front of the cycle shortens every step that follows, including the patient portion."
---

You finished the visit on Tuesday. The claim went out the following Thursday. Nothing was denied, nobody made an error anyone will ever log, and yet the payment for that visit will arrive nine days later than it had to. Multiply that by every encounter on the schedule and you have a cash flow problem that no denial report will ever show you.

That gap has a name: charge lag. This post explains what it measures, how to calculate it from reports you already have, what a reasonable number looks like, where the days usually go, and the changes that shorten it for good.

## What Charge Lag Actually Measures

Charge lag is the number of days between the date of service and the date the charge is posted in your practice management system. MGMA lists <a href="https://www.mgma.com/articles/foundational-benchmarks-and-kpis-for-medical-practice-operations-in-2023" target="_blank" rel="noopener">charge posting and billing lag time</a> among the revenue cycle indicators a practice should track, alongside days in AR and collection rates.

Definitions vary at the edges. Some systems stop the clock when the charge is entered. Others stop it when the claim is released to the clearinghouse. Both are legitimate, but they answer different questions, so know which one your report uses before you compare it to anyone else's number.

The reason this metric deserves its own line is that nothing else catches it. [Days in accounts receivable](/guides/days-in-accounts-receivable/) only starts counting once a charge exists. A visit that sits unbilled for ten days has no balance, no aging bucket and no owner. It is not late in any report. It simply is not there yet.

## How to Calculate Charge Lag

You do not need special software. A charge detail export with two date columns is enough.

1. Pull every charge posted in the last full month, with the date of service and the posting date for each line.
2. Subtract the date of service from the posting date to get the lag in days for each charge.
3. Average those values for a headline number, weighting by charge line or by dollars (pick one and keep it).
4. Sort the same data into bands: posted in 0 to 2 days, 3 to 5 days, 6 to 10 days, and more than 10 days.
5. Break both views out by rendering provider, location and place of service.
6. Repeat with the claim submission date in place of the posting date to see how long charges wait after entry.

Step 4 matters more than step 3. An average of four days can mean every charge posts in four days, or it can mean most post overnight and one provider's charges show up three weeks later. Those are different problems with different fixes, and only the banded view tells them apart.

One caution on method. Because the report is built from posted charges, a visit that was never charged at all does not appear in it. A low lag number says your posted charges were timely. It says nothing about the ones still missing.

## What a Reasonable Number Looks Like

There is no single official standard. Published industry benchmark guides commonly put timely charge capture at roughly three to five days after the date of service, and many well-run office-based practices hold routine visits to one or two days. Procedural and hospital-based work runs longer because it waits on operative notes and facility paperwork.

Treat the bands below as a working rule of thumb for routine office visits, not a published benchmark.

| Average lag (office visits) | What it usually means | Sensible response |
|---|---|---|
| 0 to 2 days | Notes are signed at or near the visit and charges are entered daily | Maintain it and watch the outliers |
| 3 to 5 days | Workable, with a batching habit or one or two slow signers | Find the batch day or the provider and fix that one cause |
| 6 to 10 days | A structural delay: weekly entry, a coding queue, or a staffing gap | Map each handoff and assign an owner to the slowest |
| More than 10 days | Charges are being found, not captured | Reconcile against the schedule before doing anything else |

My view: for an office-based practice with an integrated EHR, anything above three days on evaluation and management visits is a choice the practice is making, usually without realizing it.

## Where the Days Go

Charge lag is rarely one delay. It is several short ones stacked end to end, and each belongs to a different person:

- **Unsigned notes.** The visit is done but the documentation is open, so the charge cannot be finalized. This is the most common cause and the hardest to delegate.
- **Coding review queues.** Charges wait for a coder to confirm the level of service, modifiers or diagnosis linkage before release.
- **Batch habits.** Charges are entered every Friday, or whenever the stack gets tall, because that is how it has always been done.
- **Paper in transit.** Superbills, hospital rounding cards and procedure logs travel from a satellite office or a facility to the billing desk.
- **Missing information.** No authorization number, an unverified insurance change or a missing referring provider holds the charge in a pending status.
- **Coverage gaps.** The one person who enters charges is out for a week and nobody else is trained on the workflow.

Most of these sit upstream of billing. That is why charge lag often persists even with a capable biller in the chair: the biller can only post what has arrived. A [daily charge entry and reconciliation service](/services/charge-entry/) addresses the entry side, but the handoffs before it still need an owner inside the practice.

## What the Delay Costs You

Start with the cash arithmetic. A typical month has about 21 working days, so each working day carries a little under 5 percent of the month's charges. With an average lag of five working days, close to a quarter of a month's production is sitting unbilled at any given moment. It will be billed eventually, but the practice is permanently financing that amount. To put your own figure on it, divide last month's posted charges by the working days in the month and multiply by your average lag.

Be honest about what fixing it does. Cutting lag from five days to one does not create new revenue. It pulls about four days of billing forward once, and then keeps it there. That is a real, one-time improvement in cash position, which matters a great deal to a practice that is covering payroll from a line of credit.

The second cost is deadline risk. Payers count their filing limits from the date of service, not from the day you got around to posting. Original Medicare gives one calendar year, a rule set out in the <a href="https://www.cms.gov/medicare/regulations-guidance/manuals/internet-only-manuals-ioms" target="_blank" rel="noopener">Medicare Claims Processing Manual</a>. Many commercial and Medicaid plans allow far less, and the windows differ by contract, so check each payer's current provider manual. A charge that surfaces 80 days late has little room left for a rejection and a resubmission, which is how routine lag turns into [timely filing denials](/guides/timely-filing-denials/) that cannot be appealed on the merits.

The third cost is accuracy. A note written a week after the visit is thinner than one written the same day, and a coder working from a thin note has less to support the level of service.

## Lag Versus Charges That Never Arrive

A late charge and a missing charge look alike from the front office and are very different on the books. The late one costs you days. The missing one costs you the whole visit.

The control for missing charges is reconciliation, not speed. Each day, compare the appointment schedule (and the surgery log, and the hospital rounding list) against charges entered. Every kept appointment should end in one of three states: charged, marked as a no-charge visit with a reason, or listed as open with a named owner. Anything outside those three states is a leak.

Practices that chase a lower lag number without reconciling sometimes make things worse, because staff under time pressure skip the ambiguous encounters. Run both controls together.

## How to Shorten Charge Lag

Work on the largest band first. These changes cover most situations:

- **Set a documentation deadline.** Pick a rule, such as notes signed within one business day, put it in writing, and publish each provider's open-encounter count weekly. Visibility among peers moves this number faster than reminders do.
- **Enter charges daily.** A daily cutoff removes the batch delay completely and keeps the workload flat instead of spiking on Fridays.
- **Narrow the coding queue.** Send only defined categories for pre-bill review (procedures, high-level visits, new providers) and let routine visits flow straight through.
- **Replace paper handoffs.** Mobile charge capture or a shared secure list for hospital and facility work removes the travel time for rounding cards.
- **Cross-train a backup.** A second person who can enter charges prevents a week of vacation from becoming a week of lag.
- **Separate the pending pile.** Charges held for missing information need their own worklist with a daily review, so they cannot hide behind the normal flow.

If charges are posting quickly and claims still leave slowly, the bottleneck has moved downstream to scrubber edits and rejection rework. That is a different problem with its own set of [causes of claim submission delays](/solutions/claim-submission-delays/).

## Reporting It So It Stays Fixed

Lag creeps back as soon as nobody is looking. Put three figures on one page each week: average lag by provider, the share of charges posted within two days, and the count of encounters older than seven days with no charge. Report the same three every week in the same format.

Keep the by-provider view. It is uncomfortable, and it is the only version that changes behavior. A practice-wide average lets one slow signer hide behind four prompt ones. If assembling that page each week is more than your team can take on, [practice financial reporting support](/services/practice-financial-reporting/) can produce it on a fixed schedule.

## What to Do This Week

Export last month's charges with both dates and build the banded view from step 4. Circle the largest band above two days and trace ten charges from it back to their cause. You will usually find one or two patterns, not ten.

Fix the biggest one, set the weekly report, and measure again in 30 days. If you would like a second set of eyes on where your service-to-claim time is going, you can [request a free billing assessment](/free-billing-assessment/) and bring the export with you.
