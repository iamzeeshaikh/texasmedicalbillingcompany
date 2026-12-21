---
title: "Corrected Claims: When to Use Frequency Code 7 or 8"
seoTitle: "Corrected Claim vs Void: Frequency Codes 7 and 8 Explained"
metaDescription: "How corrected claims work: when to send frequency code 7 or 8, where the original claim number goes, and when an appeal or new claim is the right route."
summary: "A wrong code, a missing modifier or the wrong member ID on a paid claim is fixed with a corrected claim, not a fresh one. Here is how frequency codes 7 and 8 work, when Medicare wants a reopening instead, and the mistakes that get corrections rejected."
category: revenue-cycle
tags: ["corrected claims", "claim submission", "claim frequency codes", "reopenings"]
publishedDate: 2026-12-21
image: "claims-submission-2"
relatedServices: ["claims-submission", "denial-management", "claims-appeals"]
relatedGuides: ["cms-1500-claim-form", "timely-filing-denials"]
sources:
  - label: "CMS: Medicare Claims Processing Manual, Chapter 34 (Reopening and Revision of Claim Determinations)"
    url: "https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c34.pdf"
faqs:
  - question: "Does a corrected claim restart the timely filing clock?"
    answer: "Usually not. Most payers measure their corrected claim deadline from the original adjudication or the date of service, not from the date you send the correction. Check each contract and provider manual, because the corrected claim window is often shorter than the original filing limit."
  - question: "Can I send a corrected claim on paper?"
    answer: "Many payers still accept a paper CMS-1500 with the resubmission code and original reference number in item 22, but a growing number require corrections to go electronically or through their portal. Some also ask for the word corrected or a cover sheet on paper submissions. The payer's provider manual tells you which forms it accepts."
  - question: "What happens to the original payment when a corrected claim is processed?"
    answer: "The payer typically reverses the original claim and reprocesses the replacement, so the remittance shows a takeback of the first payment and a new payment on the corrected claim. The net amount may be higher, lower or the same. Post both halves so the account balance matches what actually happened."
  - question: "Should I correct a claim that was denied, or appeal it?"
    answer: "It depends on why it was denied. If the denial happened because your claim contained an error, such as a wrong code, modifier or member ID, a corrected claim is usually the faster route. If the claim was right and the payer disagrees on coverage, medical necessity or policy, you need an appeal or reconsideration instead."
  - question: "Can I add a service I forgot to bill on a corrected claim?"
    answer: "With many commercial payers, yes: a replacement claim with frequency code 7 can add a line, as long as the date of service and provider match the original. Some payers prefer a separate new claim for a missed service on the same date. For Medicare Part B, adding a missed service is generally handled through a reopening or a new claim depending on the MAC's instructions, so check its reopening page first."
  - question: "Why did my corrected claim deny as a duplicate?"
    answer: "The most common reason is that the frequency code was left as 1 or the original claim number was missing, so the payer saw a second original claim for the same service. It also happens when the original claim never finished processing. Resend it with code 7 and the exact payer claim number from the remittance."
  - question: "Is a void claim the same as a refund?"
    answer: "No. A void with frequency code 8 asks the payer to cancel the claim, and the payer then recoups any payment through an offset on a later remittance. A refund is money you send back directly. Some payers prefer one over the other for overpayments, so ask before you choose."
  - question: "How many times can a claim be corrected?"
    answer: "There is rarely a hard limit, but each replacement must reference the most recent payer claim number, not the first one. Repeated corrections on the same claim are a sign that something upstream, often charge entry or coding review, needs attention. Payers may also flag accounts with unusually high correction volume for review."
  - question: "Does Texas Medicaid use frequency codes 7 and 8?"
    answer: "Texas Medicaid and its managed care organizations each publish their own instructions for adjustments, appeals and resubmissions, and the process can differ between traditional Medicaid and each MCO. Check the TMHP provider manual and each MCO's provider manual before sending a correction. Do not assume the commercial payer process carries over."
  - question: "Who should be allowed to send corrected claims?"
    answer: "Limit it to billers who understand the payer rules and who log every correction with a reason. Uncontrolled corrections make it hard to tell what was originally billed and why it changed, which becomes a problem in an audit. A short approval step for corrections that change codes or add charges is a reasonable safeguard."
  - question: "Do corrected claims need documentation attached?"
    answer: "Most do not, because the corrected data speaks for itself. Some payers require notes or records when the correction adds services, changes a procedure code to a higher level, or adds a modifier that affects payment. Payers that want attachments say so in their corrected claim policy."
---

You find the problem after the money has already moved. The claim paid, but with the wrong place of service. Or a modifier was missing, so a procedure was bundled away. Or the front desk keyed the wrong member ID and the payer denied the whole visit. The fix seems obvious: send it again with the right information.

That instinct causes more duplicate denials than almost anything else in billing. A payer that already has a claim on file needs to be told that the new one replaces or cancels the old one, and it needs to know which old one. This post explains how claim frequency codes work, where the original claim number goes, when Medicare wants a reopening instead, how to send a correction step by step, and the mistakes that get corrected claims rejected.

## What a Corrected Claim Is and What It Is Not

A corrected claim is a replacement for a claim the payer has already adjudicated, paid or denied. It tells the payer to set the original aside and process the new data in its place. The key word is adjudicated. If the payer rejected the claim at the front door, it never entered their system, and what you send next is simply a new claim.

That distinction matters because the payer treats the two very differently:

- **Rejected claims** failed clearinghouse or payer edits before processing. There is no claim number to reference. Fix the error and send it as an original.
- **Denied or paid claims** have a payer claim number and a remittance. Any change goes through a corrected claim, a void, a reopening or an appeal.
- **Claims still in process** should usually be left alone. Sending a correction while the original is pending tends to create two claims fighting over the same service.

A corrected claim is also not an appeal. You correct your own errors. You appeal the payer's decision when your claim was right.

## Frequency Codes 1, 7 and 8 Side by Side

Every professional claim carries a claim frequency code. Most of the time it is 1 and nobody thinks about it. The two that matter for corrections are 7 and 8.

| Code | Name | What it tells the payer | Original claim number needed? |
|---|---|---|---|
| 1 | Original | This is a first submission for this service | No |
| 7 | Replacement of prior claim | Reverse the earlier claim and process this one in its place | Yes |
| 8 | Void or cancel prior claim | Cancel the earlier claim entirely and recoup any payment | Yes |

Code 7 replaces the whole claim, not just the line you changed. If the original had four lines and you send a replacement with only the corrected line, many payers will treat the other three as removed and take that money back. Always send every line that should remain on the claim.

Code 8 is the right choice when the claim should never have existed for that payer: you billed the wrong insurer, billed a patient who was not seen, or billed under the wrong provider and need to start clean. Many payers want a void followed by a new original claim when the member ID, billing provider or payer itself changes, because those fields identify the claim and cannot simply be swapped.

## Where the Codes Go on the CMS-1500 and the 837P

On paper, item 22 of the CMS-1500 holds the resubmission code on the left and the original reference number on the right. Our [guide to the CMS-1500 claim form](/guides/cms-1500-claim-form/) walks through the other fields that most often need correcting.

On an electronic 837P, the same information lives in two places in the claim loop:

- **CLM05-3** carries the frequency code: 1, 7 or 8.
- **REF segment with qualifier F8** in loop 2300 carries the payer's original claim control number.

Most practice management systems expose this as a "corrected claim" or "resubmission" option that fills both fields for you. Check that it does. Some systems default to code 7 but leave the reference number blank unless someone pastes it in, and a 7 or 8 without the original number is a common front-end rejection.

The number you need is the payer's claim number from the remittance or portal, not your own patient account number or invoice number. If a claim has already been corrected once, use the claim number from the most recent version.

## Corrected Claim, Appeal or New Claim: Picking the Route

Most wasted effort on corrections comes from choosing the wrong route. A simple sorting rule covers nearly every case:

| Situation | Usual route |
|---|---|
| Claim rejected before processing | Fix and send as a new original claim |
| Your data was wrong (code, modifier, units, POS, diagnosis, dates) | Corrected claim with frequency code 7 |
| Wrong payer, wrong patient or claim should not exist | Void with frequency code 8, then a new claim if needed |
| Your data was right and the payer disagrees | Reconsideration or appeal |
| Payer paid the wrong amount on a correct claim | Payment dispute or reconsideration, not a correction |

The last row trips up a lot of teams. If the claim was correct and the payer priced it wrong, sending a replacement claim with identical data just reprocesses the same mistake. That is a payment dispute. When a denial was caused by your own error, though, a correction is almost always faster than an appeal, and our [denial management services](/services/denial-management/) start with exactly that triage: whose error was it?

## Why Medicare Part B Works Differently

Medicare does not handle corrections the way most commercial payers do. For Part B professional claims, a processed claim is generally changed through a reopening rather than a replacement claim, and sending the same service again usually produces a duplicate denial.

The <a href="https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c34.pdf" target="_blank" rel="noopener">CMS Medicare Claims Processing Manual, Chapter 34</a> covers reopenings, including those for clerical errors and minor omissions. Medicare Administrative Contractors describe clerical error reopenings as the way to fix things like a wrong code, a missing modifier or a transposed date without filing a formal appeal, and they generally must be requested within one year of the initial determination. Most MACs offer the request through their provider portal or by phone for simple fixes, with a written form for the rest.

Claims Medicare returns as unprocessable work differently again. Those carry no appeal or reopening rights, and the MAC's instructions are to correct the information and send a new claim. Because the rules and the request methods differ by contractor, read the reopening page for the MAC that covers Texas before your team builds a Medicare correction workflow.

## How to Send a Corrected Claim Step by Step

A correction that goes out right the first time takes a few extra minutes. One that bounces can take weeks. This is the sequence we would hand to any biller:

1. Pull the remittance and confirm the claim was actually adjudicated, paid or denied, and not rejected or still pending.
2. Identify the exact error and confirm it was yours, by comparing the claim to the chart, the charge ticket and the eligibility record.
3. Check the payer's corrected claim policy for its deadline, accepted submission methods and any required attachments.
4. Decide on the route: replacement with code 7, void with code 8, Medicare reopening, or appeal.
5. Copy the payer's claim number from the most recent remittance or portal record.
6. Rebuild the full claim with every line that should remain, including lines you did not change.
7. Set the frequency code and original reference number, and confirm both appear in the claim preview or 837 output.
8. Send the correction and log it with the date, reason, original claim number and the person who sent it.
9. Watch for the reversal and the new payment on the next remittances, and post both.

Step 9 is where corrections quietly fail. The payer reverses the original, the replacement denies for a different reason, and the account ends up with less money than before the fix. Nobody notices unless someone is tracking the outcome.

## Mistakes That Get Corrected Claims Rejected

Most failed corrections trace back to a short list of habits:

- Sending a corrected claim with frequency code 1, which looks like a duplicate of the original
- Leaving out the original claim number, or using your account number instead of the payer's
- Referencing the first claim number after the claim has already been corrected once
- Sending only the changed line on a replacement, so the payer recoups the lines left off
- Correcting a claim that was rejected, not processed, so there is nothing to replace
- Trying to change the member ID or billing NPI on a replacement when the payer requires a void and new claim
- Sending a correction while an appeal on the same claim is still open
- Missing the payer's corrected claim window, which is often shorter than the original filing limit

That last one deserves attention. Corrections are bound by their own deadlines, and a claim fixed after the window closes usually denies for timely filing even though the fix itself was right. The [timely filing denials guide](/guides/timely-filing-denials/) explains how those limits are counted and how to prove a claim was sent on time.

## Tracking Corrections So They Do Not Disappear

A practice that sends a handful of corrections a month can track them in a spreadsheet. Once volume climbs, corrections deserve their own work queue with the same follow-up discipline as denials.

The tracking log only needs a few columns: patient account, date of service, payer, original claim number, reason for correction, date sent, route used, and outcome. Review it weekly for anything older than 30 days with no response.

Then look at the reasons column. Corrections are rework, and rework has a source. If most corrections are modifier or place-of-service errors, the fix is in charge entry or claim edits. If they are member ID errors, it starts at check-in. A good [claims submission workflow](/services/claims-submission/) catches most of these before the claim ever leaves, which is cheaper than correcting it after the payer has paid or denied it.

## Where to Start This Week

Pull the last 60 days of duplicate claim denials, usually CARC 18. Each one is a likely correction that went out with the wrong frequency code or without the original claim number. Count them by payer and by the biller who sent them, and you will know whether this is a training gap or a system default that needs changing.

Then check your practice management system's corrected claim setting on one test claim and confirm that both the frequency code and the payer claim number appear in the 837 output. If you would like an outside review of where your corrections and denials are coming from, you can request a [free billing assessment](/free-billing-assessment/).
