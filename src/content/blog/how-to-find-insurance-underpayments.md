---
title: "How to Find Insurance Underpayments in Your Remittances"
seoTitle: "How to Find Insurance Underpayments on Your ERAs"
metaDescription: "How to spot insurance underpayments on remittances: build expected payments, read the adjustment codes, run a monthly variance sweep and request reprocessing."
summary: "An underpaid claim looks exactly like a paid one. The only way to see it is to know what the payer should have paid before you read the remittance. Here is how to build that expectation, read the codes and run a sweep your team can keep up."
category: revenue-cycle
tags: ["underpayments", "remittance advice", "payer contracts", "payment posting"]
publishedDate: 2026-12-12
image: "underpayment-identification-1"
relatedServices: ["underpayment-identification", "payment-posting", "claims-appeals"]
relatedGuides: ["electronic-remittance-advice", "payment-posting"]
sources:
  - label: "X12: Claim Adjustment Reason Codes"
    url: "https://x12.org/codes/claim-adjustment-reason-codes"
  - label: "CMS: Physician Fee Schedule Look-Up Tool overview"
    url: "https://www.cms.gov/medicare/physician-fee-schedule/search/overview"
faqs:
  - question: "Is an underpayment the same as a denial?"
    answer: "No. A denial pays nothing on a line and usually carries a reason that sends the claim to a work queue. An underpayment pays something, just less than the contract or fee schedule supports, so the claim closes as paid and rarely reaches anyone's worklist. That is why underpayments need their own review step."
  - question: "Can we bill the patient for the difference when a payer underpays?"
    answer: "Generally no for in-network claims. The amount the payer reports as a contractual adjustment under group code CO is not patient responsibility, and billing it to the patient usually violates the participation agreement. The fix is to get the payer to correct its payment, not to move the gap onto a statement."
  - question: "How far back should a first underpayment review go?"
    answer: "Most practices start with the last 6 to 12 months of remittances, because payers tend to limit how far back they will reopen a claim and older variances are harder to recover. Check the reconsideration or adjustment window in each contract before you decide. A first sweep also tells you whether an older lookback is worth the effort."
  - question: "What if we cannot find our payer contracts?"
    answer: "Ask each payer's provider relations or network management contact for a copy of the current agreement and the fee schedule that applies to your tax ID. Many payers also post fee schedules in their provider portals. Until you have them, use your most consistent historical allowed amount per code as a working baseline, and treat it as a starting point rather than proof."
  - question: "Do Medicare Advantage plans pay the same as Original Medicare?"
    answer: "Not necessarily. Many Medicare Advantage contracts are written as a percentage of the Medicare fee schedule, but the exact percentage, the locality used and how the plan applies sequestration all depend on the contract. Treat each Medicare Advantage plan as its own payer with its own expected rates."
  - question: "Is the 2 percent sequestration reduction an underpayment?"
    answer: "On Original Medicare claims it is an expected reduction applied after deductible and coinsurance, and it appears under reason code 253. It becomes worth questioning when a commercial or Medicare Advantage plan applies it without contract language allowing it, or calculates it on the full allowed amount instead of the payer's portion."
  - question: "Should underpayment checks happen at posting or later?"
    answer: "Both work, and the best setups do a light check at posting and a deeper sweep monthly. A poster can flag any line paid below the loaded expected amount without stopping to research it. The monthly sweep then groups those flags by payer and cause so one request can fix many claims."
  - question: "What is a reasonable dollar threshold for chasing a variance?"
    answer: "There is no universal number, and a single small variance is often not worth a phone call. The better test is whether the same variance repeats. A few dollars short on a code you bill hundreds of times a month is a bigger problem than one large outlier, so set thresholds by pattern, not by individual claim."
  - question: "Can our practice management system detect underpayments automatically?"
    answer: "Many systems can compare payments to an expected fee schedule if you load contracted rates by payer, though the feature is often switched off or loaded with outdated rates. Ask your vendor where expected allowables live and how variance reports are built. The tool only works as well as the rates behind it."
  - question: "Does a payer have to pay interest or penalties on an underpaid claim in Texas?"
    answer: "For fully insured HMO and PPO plans regulated by the Texas Department of Insurance, state prompt pay rules address how and when carriers must pay clean claims, including amounts paid below the contracted rate. Self-funded employer plans are generally governed by federal law instead. Verify the current rules with TDI before relying on them in a dispute."
  - question: "Who in the practice should own underpayment review?"
    answer: "Ideally someone who can read both a contract and a remittance, which is often a senior biller or the practice manager. The poster should flag and the owner should research and request corrections. Splitting it this way keeps posting fast without letting variances disappear into contractual adjustments."
---

The claim went out clean, the payer adjudicated it in two weeks, and the ERA posted without an error. Nobody looked twice. The problem is that the allowed amount was a few percent below what your contract says, and the same thing happened on every visit with that code for the last eight months.

That is how insurance underpayments work. They do not produce denials, they do not land on a work queue, and they look identical to a correctly paid claim unless you already know what the right number is. This post covers what counts as an underpayment, how to build an expected payment, which adjustment codes to watch, a monthly sweep your team can run, and how to get a payer to fix its math.

## What Counts as an Underpayment

An underpayment is any line where the payer's allowed amount, or its payment after patient responsibility, is lower than what your contract or the applicable fee schedule supports. The key word is supports. A lower payment is not automatically wrong.

Plenty of legitimate rules reduce a payment: multiple procedure reductions, bundling edits, place-of-service differentials, and Medicare's sequestration adjustment. A real underpayment is a reduction the contract does not allow, or one applied with the wrong math.

It helps to separate three situations early:

- **Pricing errors.** The payer loaded an old fee schedule, the wrong locality, or the wrong percentage of Medicare.
- **Rule errors.** A reduction was applied that should not have been, or applied to the wrong line.
- **Data errors on your side.** A missing modifier, wrong units or wrong place of service led the payer to price the line correctly for what you actually sent.

The third category is not a payer underpayment at all. It is a charge entry or coding problem, and asking a payer to reprocess it wastes everyone's time. Sort it out before any call goes out.

## Build the Expected Payment First

You cannot spot a short pay on a remittance unless you know the right number before you look. That means a table of expected allowed amounts per payer, per code, and where it matters per modifier and place of service.

For Medicare, the starting point is the physician fee schedule. The <a href="https://www.cms.gov/medicare/physician-fee-schedule/search/overview" target="_blank" rel="noopener">CMS Physician Fee Schedule Look-Up Tool</a> shows national and locality amounts along with the payment policy indicators for each code. Texas is split into several Medicare payment localities, so a practice in Houston and one in a rural county should not expect the same allowed amount for the same code. Check that your system uses the locality where the service was performed.

For commercial and Medicare Advantage plans, the contract decides. Most use one of these structures, sometimes mixed in a single agreement:

| Contract structure | How the expected rate is calculated | What tends to go wrong |
|---|---|---|
| Fixed fee schedule | A dollar amount per code, attached to the contract | Payer keeps an old schedule after an amendment |
| Percentage of Medicare | A stated percentage of the Medicare rate for a specific year and locality | Payer uses a different year, locality or base |
| Percentage of billed charges | A percentage of your charge, often with a cap | Charge master changes never reach the payer's math |
| Carve-outs | Separate rates for injectables, labs or specific procedures | Carve-out lines priced at the default rate |

Pay close attention to the Medicare year. A contract that says "a percentage of the current Medicare fee schedule" moves every January. One that names a fixed year does not. Payers and practices misread this constantly, and the difference compounds across thousands of lines.

## Reading the Adjustment Codes That Hide Short Pays

Every adjustment on an electronic remittance carries a group code (such as CO for contractual obligation or PR for patient responsibility) and a Claim Adjustment Reason Code. The standard list is maintained by <a href="https://x12.org/codes/claim-adjustment-reason-codes" target="_blank" rel="noopener">X12</a>, and knowing a handful of them by sight speeds up every review. Our guide to [reading electronic remittance advice](/guides/electronic-remittance-advice/) covers the full file; these are the ones underpayments hide behind:

- **CARC 45**, "charge exceeds fee schedule/maximum allowable or contracted/legislated fee arrangement." This is the normal contractual write-off, and it is exactly where an underpayment hides, because a short-paid line produces a CO-45 that is just a bit larger than it should be.
- **CARC 59**, "processed based on multiple or concurrent procedure rules." Medicare generally pays the highest-valued surgical procedure at 100 percent and additional eligible procedures at 50 percent. Check that the payer ranked the procedures correctly and did not reduce a code that is exempt.
- **CARC 253**, "sequestration, reduction in federal payment." On Original Medicare this is the 2 percent reduction applied after deductible and coinsurance. On commercial claims it deserves a second look.
- **CARC 23**, the impact of prior payer adjudication. Secondary payments that ignore the primary's allowed amount or apply the wrong coordination method often show up here.

The amount is only half the story. A CO-45 that writes off 30 percent of the charge looks routine until you notice the contract only supports a 24 percent write-off on that code.

## The Usual Causes of Underpaid Claims

Most underpayments trace back to a small number of causes, and they tend to repeat across a payer's entire book until someone notices:

- A contract amendment or annual rate increase that the payer never loaded
- The wrong Medicare year or locality used as the base for a percentage contract
- Multiple procedure reductions applied to add-on codes, or to the wrong primary procedure
- Bilateral procedures priced as a single side, or modifier 50 lines paid at the wrong percentage
- Services from a newly credentialed provider priced at an out-of-network rate before the enrollment fully loaded
- Injectable drugs priced from a stale average sales price file or with units misread
- Sequestration applied by a commercial plan without contract language allowing it

Notice that almost none of these are one-off mistakes. They are configuration problems inside the payer's system, which is why one corrected configuration can fix hundreds of claims at once. The [common symptoms of underpaid claims](/solutions/underpaid-claims/) usually show up in collections long before anyone finds the cause.

## A Monthly Variance Sweep You Can Run In-House

You do not need special software to start. A spreadsheet export and a few hours a month will surface the biggest problems. Run the sweep in this order:

1. Pull 90 days of line-level payment data: payer, plan, CPT, modifiers, units, place of service, rendering provider, billed amount, allowed amount and paid amount.
2. Load your expected allowed amounts for your top payers and your top 20 to 30 codes by volume. That usually covers the large majority of your revenue.
3. Calculate the variance for every line as allowed minus expected, and keep the sign. Overpayments matter too.
4. Filter out lines where the variance is explained by a legitimate rule such as a multiple procedure reduction applied correctly.
5. Group the rest by payer and code, then by month, to see whether the variance started on a specific date.
6. Check a sample of claims from each group against the actual ERA to confirm the data export matches what the payer sent.
7. Rule out your own errors in that sample: units, modifiers, place of service and rendering provider.
8. Log confirmed patterns with the payer, code, start date, number of lines and total dollars short.

Step 5 is the one most teams skip, and it is the most useful. A variance that starts on January 1 points to a fee schedule update. One that starts the week a new physician joined points to credentialing. The date tells you who to call.

## Deciding Which Variances Are Worth Chasing

Not every short pay deserves a phone call. A practice that chases every variance measured in cents will burn out its billers and get nothing back. Our view is that patterns matter far more than individual claims.

Prioritize in roughly this order: repeating variances on high-volume codes, any variance on high-dollar procedures, and anything that looks like the payer is using the wrong contract altogether. One-off variances on low-volume codes go to the bottom of the list unless they keep coming back.

Watch your reopening windows as well. Contracts commonly limit how long you have to request a correction or reconsideration, and an underpayment found after that window closes may be impossible to recover. If you are not sure where your posting process leaves gaps, the [payment posting guide](/guides/payment-posting/) explains why blanket contractual adjustments make these problems invisible in the first place.

## How to Ask a Payer to Fix Its Math

Start with the least formal route that works. For a systemic issue, a provider representative or network contact can often correct the payer's configuration and reprocess the affected claims in a batch. For individual claims, most payers have a claim reconsideration or adjustment request process through the portal or by phone.

A good request includes:

- The contract section and rate that applies, quoted exactly
- The claim numbers, dates of service, codes and units affected
- The amount paid, the amount expected and the difference per line
- A clear ask: reprocess at the contracted rate and confirm the configuration is fixed going forward

If reprocessing fails, escalate through the payer's formal dispute or appeal process. Our [claims appeals service](/services/claims-appeals/) handles that step when a payer will not move. For fully insured plans regulated by the Texas Department of Insurance, Texas prompt pay rules also address payment below the contracted rate, while self-funded employer plans generally fall under federal law. Confirm which applies to each plan, and check current rules directly with TDI before citing them.

Keep a log of every request and response. Payers sometimes fix the claims you sent and leave the configuration alone, so the same variance comes back next month.

## Where to Start This Month

Pick your two largest commercial payers and your 15 highest-volume codes. Find the current contract rates, compare them to the last 90 days of allowed amounts, and see whether anything stands out. That single exercise usually tells you whether underpayments are a rounding error in your practice or a pattern worth a standing process.

If the comparison shows more than your team can work, or you cannot locate the contracts at all, you can request a [free billing assessment](/free-billing-assessment/) to get an outside read on where the gaps are.
