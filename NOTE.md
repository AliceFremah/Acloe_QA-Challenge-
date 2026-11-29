# Note for the submission

Finished all three steps.

Step 1: a report for each of the eight tickets, each with steps, what I expected and why, what happened, a severity, and a separate priority. One Playwright test places a complete order and checks the total. It passes. The README says how to run it.

Step 2: two further bugs, B-201 (a promo can be stacked until the total is negative and the order is stored as paid) and B-202 (the quantity can go past the stock or go negative, and Pay accepts it). Two more Playwright checks, so there are three. The new two fail on this build. They are the double press of Pay, and a declined payment that must not say paid. TEST-PLAN.md and DECISIONS.md are in the root.

Step 3: REVIEW.md is the five problems in Kwesi's pull request, in order, and which of them block the merge. REPLY.md is the note to Hannah, under 120 words. The recommendation is no, not Friday.

Left out, on purpose: a screen-reader pass, a second browser, a physical phone, and a release check for every bug. The cart badge, the GBP/£ wording, and lower case promo codes are real and small. I would not spend Friday on them. I also did not treat the missing card form as a bug. Tom said payment is simulated.

Next: the four fixes in the reply, then the +44 numbers and the phone layout. Then the same three checks against the live pilot, and half an hour with Dele on the orders already placed. Then a promo check and a Manchester-after-a-code check, once the payment ones are green.
