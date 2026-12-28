---
title: "How to Read 999 and 277CA Claim Acknowledgment Reports"
seoTitle: "999 vs 277CA: How to Read Claim Acknowledgment Reports"
metaDescription: "What the TA1, 999 and 277CA reports each prove, how to read codes A0 through A8, and a daily routine for catching claims that never reached the payer."
summary: "A claim marked as sent may never have reached the payer. The 999 and 277CA reports tell you which claims arrived, which bounced and why. Here is how to read them, and how to reconcile them so rejected claims do not sit until the filing deadline."
category: revenue-cycle
tags: ["277CA", "999 acknowledgment", "claim submission", "claim rejections"]
publishedDate: 2026-12-28
image: "denial-management-2"
relatedServices: ["claims-submission", "claims-scrubbing", "accounts-receivable-follow-up"]
relatedGuides: ["medical-claim-lifecycle", "claim-status-follow-up"]
sources:
  - label: "CMS: Medicare Claims Processing Manual, Chapter 24 (General EDI and EDI Support Requirements)"
    url: "https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c24.pdf"
  - label: "X12: Claim Status Category Codes"
    url: "https://x12.org/codes/claim-status-category-codes"
faqs:
  - question: "Is a 277CA the same as a 277 claim status response?"
    answer: "No. The 277CA is an acknowledgment of a claim you submitted, and it reports whether that claim was accepted or rejected at intake. The 277 response answers a 276 status inquiry about a claim that may already be in process or finalized. The similar numbers cause a lot of confusion, so check which one your software is showing."
  - question: "Does an accepted 277CA mean the claim will be paid?"
    answer: "No. It means the claim cleared front-end edits and moved toward adjudication. Coverage, medical necessity, bundling and contract terms are still to be decided, so an accepted claim can deny a week later. The payment decision arrives on the remittance."
  - question: "Are payers required to send 999 and 277CA reports?"
    answer: "The CMS manual lists the TA1, 999 and 277CA as transactions that are not required under HIPAA, although Medicare fee-for-service uses them. Many commercial payers send them or pass equivalent data to the clearinghouse. Ask your clearinghouse which payers on your list return a claim-level acknowledgment and which do not."
  - question: "Why can't I find these files in my practice management system?"
    answer: "Most systems and clearinghouses translate the raw files into a readable report, so you may see names such as payer acceptance report, claim rejection queue or submission status. The raw 999 and 277CA are often still available as a download. Ask the vendor where they are stored and how long they are kept."
  - question: "Can a claim be accepted by the clearinghouse and rejected by the payer?"
    answer: "Yes, and it happens regularly. The clearinghouse runs its own edits, but only the payer can check its member files, provider enrollment records and local rules. Clearinghouse acceptance is an intermediate step, so keep watching until the payer's own response arrives."
  - question: "Can I appeal a claim that was rejected on a 277CA?"
    answer: "Generally there is nothing to appeal, because the claim was refused before the payer made a decision on it. Correct the error and submit it again as an original claim. If you believe the rejection itself is wrong, open a ticket with the clearinghouse or the payer's EDI help desk."
  - question: "What is an entity code on a rejection?"
    answer: "It identifies whom the error is about, such as the billing provider, rendering provider, subscriber or payer. A rejection for an invalid identifier means little until you know whose identifier failed. Read the entity code together with the status code before you change anything on the claim."
  - question: "Who in the practice should own the rejection queue?"
    answer: "One named person, with a named backup for vacations and sick days. Shared ownership usually means nobody opens the queue on a busy day. The owner does not have to fix every error, but should assign each one and confirm that the claim went back out."
  - question: "How long should we keep acknowledgment reports?"
    answer: "Keep them at least as long as a filing dispute or payer audit could still arise under your contracts, and set the period with your compliance adviser. Do not assume the clearinghouse archives them indefinitely. If you change vendors, export the history before access ends."
  - question: "Do paper claims generate a 999 or 277CA?"
    answer: "Not to you in the usual sense, because these reports answer an electronic submission. For paper, your evidence is a mailing record plus a status check showing that the claim is on file. If a clearinghouse prints and mails claims for you, ask what confirmation it provides for those."
  - question: "What should I ask my billing company about acknowledgments?"
    answer: "Ask how it matches claims sent to claims acknowledged, who works rejections, and how you can see the open queue. Then ask for the acknowledgment on three claims you pick yourself. A team that reconciles daily can produce them without a search."
---

Your software says the claim was sent. Six weeks later a biller calls to ask why it has not paid, and the payer says there is no claim on file. Nobody lied to you. "Sent" meant the claim left your system, and the notice that it was refused went into a report that nobody opened.

Those reports have names: the TA1, the 999 and the 277CA. This post explains what each one proves, how to read the codes that matter, and how to reconcile them every day so a refused claim gets fixed this week instead of surfacing after the filing deadline.

## Where Each Report Comes From

An electronic claim travels in layers. Claims sit inside a transaction, transactions sit inside a group, and the group sits inside an outer envelope called the interchange. Each report checks a different layer.

| Report | What it checks | What a failure affects | What an acceptance proves |
|---|---|---|---|
| TA1 | The outer envelope: sender, receiver, control numbers | The whole interchange | The envelope could be opened |
| 999 | The structure and syntax of the claim file | A transaction set, which may hold many claims | The file could be read |
| 277CA | Individual claims against front-end business rules | One claim at a time | That claim was accepted at intake |
| 835 remittance | Nothing at intake; it reports adjudication | Paid, denied or adjusted claims | The payer made a decision |

You may never see a TA1, since some payers return one only on request or when something fails. The 999 and 277CA are the pair to learn.

If a clearinghouse sits between you and the payer, expect two rounds of responses. The first says whether the clearinghouse took the claim. The second, passed back later, says whether the payer did. For the stages on either side of this handoff, see our [guide to the medical claim lifecycle](/guides/medical-claim-lifecycle/).

## How to Read a 999

The 999 answers a narrow question: was this file built correctly? It does not know whether your patient has coverage or whether the modifier was right.

Two segments carry the result. IK5 gives the status of each transaction set, and AK9 gives the status of the group. The letters you will see most often are:

- **A:** accepted, with no errors reported.
- **E:** accepted, but errors were noted. The file moves on, and specific claims may still be rejected.
- **P:** partially accepted. At least one transaction set was rejected, so look for the IK5 marked R.
- **R:** rejected. The claims in that transaction set did not go forward.

An R is urgent because of its size. If 60 claims traveled in one transaction set, all 60 stopped. They will not show up as 60 rejections on a later report either, because a file refused at this stage does not reach claim-level editing.

The E status is the one people misread. The <a href="https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c24.pdf" target="_blank" rel="noopener">CMS manual chapter on electronic data interchange</a> describes these as errors that let the transaction set through but can lead to claim-level rejections on the 277CA. Treat an E as a warning to read the next report closely.

Most 999 failures are software, setup or mapping problems. Your biller usually cannot fix them by editing a claim, so send the file and the 999 to your vendor or clearinghouse the same day.

## How to Read a 277CA

The 277CA is the report your billing team should live in. It lists claims individually, and each result sits in a segment called STC. That segment contains a category code, which gives the overall outcome, and a status code, which gives the reason. Sometimes an entity code follows to say whether the problem concerns the subscriber, the billing provider or someone else.

The category codes come from a national list <a href="https://x12.org/codes/claim-status-category-codes" target="_blank" rel="noopener">maintained by X12</a>. In plain terms:

| Category code | Meaning | What to do |
|---|---|---|
| A0 | Forwarded to another entity | Wait for that entity's response |
| A1 | Received, which is not acceptance | Keep the claim open and look for a later status |
| A2 | Accepted into the adjudication system | Record it and start the follow-up clock |
| A3 | Returned as unprocessable | Correct and resubmit |
| A4 | Not found in the adjudication system | Check the payer ID and trace the batch |
| A5 | Split on acceptance | Track each resulting claim |
| A6 | Rejected, information missing | Add the missing data and resubmit |
| A7 | Rejected, information invalid | Correct the data and resubmit |
| A8 | Rejected, relational field in error | Compare the fields that must agree |

A1 and A2 deserve the most care. Many software screens show both as a green check mark, yet an A1 says only that someone received the claim. If a claim has an A1 and nothing else after a few business days, treat it as unconfirmed.

For Medicare claims, an accepted 277CA also returns the claim control number. Save it to the account. It lets your team ask about that exact claim without searching by patient and date.

## Rejection Reasons and Where They Start

The category code tells you the claim bounced. The status code points to the desk where the problem began:

- **Subscriber or subscriber ID not found:** registration. The name, date of birth or member ID does not match the payer's file.
- **Claim submitted to the wrong payer:** registration or payer setup. Often the plan changed, or the wrong payer ID was attached to the right plan name.
- **Provider NPI or taxonomy problem:** enrollment or system setup. If this appears, check whether every claim for that provider is failing.
- **Diagnosis code or modifier problem:** coding or charge entry. An outdated code set after an annual update is a common cause.
- **Billing address or ZIP code problem:** system setup, usually after a move or a new location.

Notice how many of these start before a biller touches the claim. Member ID mismatches are the clearest example, and [verifying insurance eligibility before the visit](/services/insurance-eligibility-verification/) is a far cheaper place to catch them than a rejection queue.

Fix the source as well as the claim. Correcting one member ID on the claim but leaving it wrong in the patient's record guarantees the same rejection next month.

## A Daily Reconciliation Routine

Reading rejections is only half of the job. The other half is noticing the claims that produced no response at all, and you find those by counting.

1. Record the number of claims and total charges in each batch when it goes out.
2. Confirm that the clearinghouse received the same count and the same dollar total.
3. Check the 999 for every file, and escalate any R or P that day.
4. Match the payer's 277CA responses to the batch, claim by claim or by count.
5. Sort the results into accepted, rejected and no response.
6. Correct the rejections, resubmit them, and log the new submission date.
7. Trace any claim with no payer response within the time that payer normally takes.
8. Close the batch only when every claim is accepted or has been moved to a named person's queue.

Here is what the count reveals. Suppose you send 84 claims on Monday. The clearinghouse accepts 82 and rejects 2. By Wednesday the payers have accepted 77 and rejected 3. That accounts for 82 of the original 84, and two claims are silent. No report will list those two for you. The arithmetic does.

Response times vary by payer, so learn the normal gap for your five largest and set step 7 around it. If silent claims have already piled up, our page on [high no-response claim volume](/solutions/high-no-response-claim-volume/) covers how to work through the backlog.

## Rejected Is Not Denied

Teams use these words interchangeably, and it costs them money. A rejected claim was refused at the door. A denied claim was processed, and the payer decided not to pay it.

The difference changes three things. First, a rejection normally goes back as a new original claim, not as a corrected claim or an appeal. Second, it will not appear on a remittance, so a denial report will never show it. Third, the payer may treat a rejected claim as though it was never filed.

That third point is why speed matters. The filing window generally keeps running while a rejected claim sits in a queue, and some contracts are shorter than practices assume. Look up the limit in each payer's current manual or your contract.

Track rejections separately from denials as well. If the two are blended into one number, a bad payer ID setup can look like a coding problem, and the wrong person spends a week investigating.

## Using Acknowledgments as Proof of Filing

When a payer denies for late filing and you know the claim went out on time, the acknowledgment is your best evidence. Its strength depends on who issued it and what it says.

A screenshot from your own system showing a submission date is weak. It proves that you pressed a button. A clearinghouse acceptance is better, though some payers will not take it alone. The strongest version is the payer's own 277CA showing that the specific claim was accepted, with a date and a claim number.

A rejection report is a poor choice for this purpose. It shows that you tried, but it also shows that the payer refused the claim. Check each payer's manual for the proof it accepts, and keep the file where a biller can find it by patient and date of service. Our [guide to timely filing denials](/guides/timely-filing-denials/) explains how to build the rest of that file.

## Three Numbers Worth Reviewing Each Month

You do not need to read raw files as an owner or manager. You do need to know that someone is. Ask for these three figures:

- **Rejection rate by payer:** rejected claims divided by claims submitted. A sudden jump at one payer usually points to an enrollment or setup change.
- **Average days from rejection to resubmission:** this shows whether the queue is worked daily or whenever there is time.
- **Unacknowledged claims older than five business days:** the target is zero, or a short list with a reason beside each claim.

Look at the second figure first. A practice with a modest rejection rate and a three-week turnaround is in worse shape than one that rejects more often and fixes everything by the next morning.

## Test It on Ten Claims This Week

Pick ten claims submitted about two weeks ago, spread across your main payers. For each one, ask your biller or billing vendor to show you the payer's acknowledgment. The clearinghouse receipt does not count for this exercise.

If all ten turn up quickly, your process works. If several cannot be found, pull every claim older than 30 days with no remittance and check its status before doing anything else. Should you want a second set of eyes on what turns up, you can request a [free billing assessment](/free-billing-assessment/).
