---
title: "Credit Balances in Medical Billing: Causes and Cleanup"
seoTitle: "Credit Balance in Medical Billing: Causes and Cleanup"
metaDescription: "What a credit balance in medical billing means, the posting errors and overpayments behind it, and a step-by-step way to research, refund and prevent credits."
summary: "A credit balance means the account shows more money received than owed. Some are posting mistakes, some are real overpayments you have to return. Here is how to tell them apart, work the backlog and stop new credits from forming."
category: revenue-cycle
tags: ["credit balances", "overpayments", "payment posting", "refunds"]
publishedDate: 2026-12-05
image: "payment-posting-2"
relatedServices: ["credit-balance-review", "payment-posting", "billing-audit"]
relatedGuides: ["payment-posting", "coordination-of-benefits"]
sources:
  - label: "42 CFR 401.305: Requirements for reporting and returning of overpayments (Cornell LII)"
    url: "https://www.law.cornell.edu/cfr/text/42/401.305"
  - label: "Texas Comptroller: Unclaimed property holder reporting"
    url: "https://comptroller.texas.gov/programs/unclaimed/"
faqs:
  - question: "Is a credit balance an asset or a liability for a medical practice?"
    answer: "A true credit balance is a liability. It represents money the practice holds that belongs to a patient or a payer until it is refunded or properly applied. Netting credits against open receivables on a report makes total AR look smaller than it is, so many practices report them as a separate line."
  - question: "Can we apply a patient's credit to a future visit instead of refunding it?"
    answer: "Many practices do this with the patient's agreement, and a written financial policy that describes it makes the practice more consistent. Holding a credit indefinitely against visits that may never happen is a different matter and tends to drift into an unclaimed funds problem. For Medicare, Medicaid and plan members with specific contract terms, confirm the applicable rules before using a credit on a different date of service."
  - question: "What is the difference between a credit balance and an unapplied payment?"
    answer: "An unapplied payment is money received and recorded but not yet attached to a specific charge, such as a prepayment or a check with no clear account. A credit balance usually sits on a specific account or line after posting. Unapplied cash often turns into credits later if nobody assigns it, so both belong on the same weekly worklist."
  - question: "Should we wait for the payer to request money back instead of refunding?"
    answer: "For Medicare and Medicaid that approach carries real risk, because the obligation to report and return an identified overpayment does not depend on a demand letter. For commercial payers the contract and the payer's refund procedure govern. Either way, a researched and documented decision is safer than letting a credit sit and hoping nobody asks."
  - question: "How do we refund a Medicare overpayment?"
    answer: "Medicare Administrative Contractors publish their own voluntary refund forms and instructions for Part A and Part B, and many also accept claim adjustments for simple errors. Use the form from your own contractor's website and include the claim details and the reason for the refund. Keep a copy of everything you send with the credit research notes."
  - question: "Can a commercial payer just take the money back from future payments?"
    answer: "Often yes. Many contracts allow offsets, where the payer recovers an overpayment by reducing a later payment, and the recovery shows on a remittance under a different patient or claim. The contract and the payer's notice describe how these recoveries work, so read the payer's notice and post the offset against the original claim, not the claim it was deducted from."
  - question: "Who should approve refunds in a small practice?"
    answer: "The person who researches a credit should not be the same person who releases the refund. In a small practice that often means the biller prepares the refund with documentation and the practice manager or physician owner approves and signs. The split protects the practice against both honest mistakes and misdirected refunds."
  - question: "Do small credit balances under a few dollars need to be refunded?"
    answer: "Small credits still belong to someone, and a blanket write-off policy for them can create problems with government payers or the state's unclaimed property rules. Some practices batch small patient refunds monthly to keep the work manageable. Check with your accountant or compliance advisor before adopting any threshold."
  - question: "Why do credit balances spike after switching practice management systems?"
    answer: "Conversions often bring over payments and charges in a different structure, so a payment can land at account level while its charge lands at line level. Balances that netted to zero in the old system suddenly appear as a credit on one line and a debit on another. Reconcile converted balances before any refund goes out, because many of those credits are artifacts of the migration."
  - question: "How long should we keep credit balance research records?"
    answer: "Keep them at least as long as the underlying claim and payment records, and longer if a government payer is involved. The Medicare overpayment rule reaches back six years from the date of payment, so documentation that explains why a credit was refunded or corrected is worth keeping for that period at a minimum. Your accountant can confirm the retention schedule for unclaimed property records."
  - question: "Does a falling credit balance total always mean things are improving?"
    answer: "Not by itself. A total can fall because staff wrote credits off or moved them to other accounts without research. Watch the count of new credits created each month and the share resolved by refund versus correction, alongside the total."
---

The aged trial balance shows a column nobody likes to open: accounts with a negative balance. Some have been sitting there for two years. A few belong to patients who moved away. One is a Medicare payment from last spring that looks like it was paid twice. Nobody is sure which of these are real money owed back and which are just posting noise.

That uncertainty is the problem. A credit balance can be a harmless bookkeeping artifact or a federal repayment obligation with a deadline, and from the report alone they look the same. This post covers what a credit balance in medical billing actually is, the usual causes, how to sort real overpayments from posting errors, the rules that put a clock on government credits, and a cleanup sequence you can run with the staff you already have.

## What a Credit Balance Actually Means

A credit balance appears when the payments and adjustments on an account or a claim line add up to more than the charges. The system shows the balance as negative, and on paper the practice owes someone money.

That last part is only sometimes true. There are two very different kinds of credit:

- **True credits.** The practice really did receive more than it was owed. A payer paid twice, a secondary paid as if it were primary, or a patient paid an estimate larger than their final responsibility.
- **False credits.** The money was received correctly but recorded incorrectly. A payment was posted to the wrong visit, a reversal was never posted, or an adjustment was entered twice.

False credits need a posting correction and no refund. True credits need a refund or a documented, permitted application to another balance. Refunding a false credit sends away money the practice earned, and correcting a true credit as if it were an error hides an obligation. The whole job is telling them apart.

## The Most Common Causes

In most practices, the same handful of causes produce the bulk of credits. Knowing them speeds up the research because you already know where to look.

| Cause | Usually a | How it shows up | Typical resolution |
|---|---|---|---|
| Patient paid estimate or copay above final responsibility | True credit (patient) | Credit appears after the primary ERA posts | Refund patient or apply per written policy |
| Duplicate payer payment | True credit (payer) | Two payments for the same claim, often from a resubmission | Refund payer or let the payer recoup, then post it |
| Wrong payer order on coordinated coverage | True credit (payer) | Secondary paid as primary; later the real primary pays | Refund the payer that should not have paid first |
| Retroactive takeback not posted | False credit | Payer recouped on a later remittance; original claim still shows paid | Post the recoupment against the original claim |
| Payment posted to wrong visit or patient | False credit | Credit on one account, matching open balance on another | Transfer the payment to the correct line |
| Missing or reversed adjustment | False credit | Contractual write-off posted twice, or charge reduced after payment | Correct the adjustment |
| Rebilled claim with original payment left in place | Either | Corrected claim paid again without reversal of the first payment | Research both remittances before deciding |

Coordination of benefits causes more payer credits than most people expect, because a plan change mid-year can leave two payers each believing they are primary. If your credits cluster around patients with two coverages, the [coordination of benefits rules](/guides/coordination-of-benefits/) are the place to look first.

## Why Government Credits Come With a Clock

Commercial credits are governed mostly by your contracts. Medicare credits are governed by federal regulation, and that changes the urgency.

Under <a href="https://www.law.cornell.edu/cfr/text/42/401.305" target="_blank" rel="noopener">42 CFR 401.305</a>, a provider that has identified a Medicare overpayment must report and return it within 60 days of identification. The rule ties identification to knowingly receiving or retaining an overpayment, which includes situations where reasonable diligence would have found it. Since the 2025 update, the 60-day deadline can be suspended for up to 180 days while the provider conducts a timely, good-faith investigation into related overpayments. The lookback reaches six years from the date the payment was received.

Retaining an identified overpayment past the deadline can create liability under the federal False Claims Act, which is why an old Medicare credit on an aging report is more than untidiness. The federal statute behind the rule also covers Medicaid, so Texas Medicaid credits, including those from managed care plans, deserve the same attention. Each plan has its own refund procedure, so confirm the current process with the plan or TMHP before sending money.

This is educational context, not legal advice. If research turns up a pattern, such as a coding error repeated across many claims, bring in your compliance advisor or health care counsel before you calculate and return anything.

## Patient Credits and Texas Unclaimed Property

Patient credits feel lower stakes, and they usually are, but they do not disappear when ignored. Money owed to a patient that sits unclaimed long enough generally becomes reportable to the state. In Texas, businesses that hold property owed to others are holders, and the <a href="https://comptroller.texas.gov/programs/unclaimed/" target="_blank" rel="noopener">Texas Comptroller's unclaimed property program</a> requires holders to file an annual report. Your accountant can tell you which dormancy period applies to patient refunds and how to handle due diligence letters.

The practical answer is simple: refund patient credits promptly, keep the patient's current address on file, and do not let a stack of uncashed refund checks become next year's reporting problem. Practices that hold credits for future visits should put that rule in the financial policy patients sign, so the decision is consistent rather than made account by account.

## How to Work a Credit Balance Backlog

A one-time cleanup and an ongoing process are different jobs. Start with the cleanup, then build the routine so the backlog does not return.

1. Pull a credit balance report with patient, payer, date of service, payment date, amount and the date the credit first appeared.
2. Separate government payer credits (Medicare, Medicaid and Medicaid managed care) from commercial and patient credits, and work the government group first.
3. Within each group, sort by age and then by amount, so the oldest and largest credits get researched before the small recent ones.
4. For each credit, open the remittances and the posting history, and classify it as true or false using the causes in the table above.
5. Correct false credits with a posting fix and a short note explaining what was wrong.
6. Prepare true credits for refund with the remittance, the calculation and the payer or patient address, then route them for approval.
7. Record the cause code for every credit you resolve so you can count which causes recur.
8. Rerun the report and confirm that each resolved credit actually closed, because transfers sometimes create a new credit on the receiving account.

Expect reported collections to dip during a large cleanup. Correcting inflated payments and posting missed takebacks makes the numbers smaller and more accurate. That is the point, so warn the partners before the month-end report lands.

If the backlog is large or several years old, a structured [credit balance review and resolution](/services/credit-balance-review/) can do the inventory and research while your team keeps current work moving.

## Preventing New Credits

Cleanup without prevention just resets the clock. Most new credits trace back to front-desk and posting habits you can change.

- **Collect estimates carefully.** Base time-of-service collections on verified benefits and a current fee schedule, not on a guess at the deductible.
- **Verify coverage order at every visit.** Ask about other insurance at every check-in instead of just at registration, since a new spouse's plan or Medicare eligibility can flip primary and secondary.
- **Post takebacks against the original claim.** When a recoupment shows up on an unrelated remittance, attach it to the claim it belongs to.
- **Reverse before you rebill.** When a corrected claim is sent, make sure the original payment and adjustments are handled so a second payment does not stack on top.
- **Reconcile deposits daily.** Matching bank deposits to posted payments catches misapplied and duplicate postings before they age.

Most of these are posting discipline problems. When credits keep appearing for the same reasons, the root issue is usually [inconsistent payment posting](/solutions/inconsistent-payment-posting/) rather than anything the payers are doing.

## Reporting That Keeps Credits Visible

Credits hide well when they are netted into total AR. Report them as their own line so they stay in view.

A short monthly page is enough: total credit dollars and count, the same figures split into government, commercial and patient, the count of credits older than 60 days, new credits created in the month by cause code, and refunds issued. My view is that the count of government credits older than 60 days should be zero, or each one should have a documented investigation note explaining why it is still open.

Review the page with the practice manager every month and with the owners each quarter. When the same cause code leads month after month, fix the workflow that produces it rather than working the credits faster.

## Where to Start This Month

Run the credit balance report today and pull out every Medicare and Medicaid credit older than 60 days. Research those first, document each decision, and get refunds or corrections approved. Then set a weekly slot, even 90 minutes, for new credits so the list never grows past what one person can clear.

If you want an outside read on how many of your credits are real and where they come from, you can [request a free billing assessment](/free-billing-assessment/) and bring the credit report with you.
