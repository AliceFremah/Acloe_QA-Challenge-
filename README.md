# Fern & Thistle checkout

QA notes for the Kerbwise checkout pilot. The page under test is `shop-demo.html`. Nothing is installed and nothing is charged. Payment is simulated.

## Run the tests

You need Node 18 or newer.

```
npm install
npx playwright install chromium
npx playwright test
```

Playwright starts the page itself on port 4173. The first test passes on this build. The other two fail, because the page stores two orders for two quick presses of Pay, and because a declined payment is still marked paid. Those two failures are the release checks for T-101 and T-105. They should go green when the page is fixed, and they should stay red until then.

To run only the passing order check:

```
npx playwright test -g "complete order"
```

A normal run takes under a minute once Chromium is installed.

## What the three checks are for

1. **complete order total matches the basket.** Gift hamper and scented candle, London, no code. The customer is shown £135.00 and the confirmation says GBP 135.00. This is the one that must pass on a clean run. It fails if the prices, the delivery, or the receipt total move.
2. **pressing Pay twice stores one order.** This is the duplicate 1004 complaint. It fails on this build.
3. **a declined payment is not marked paid.** A mobile ending in 0 is how this demo makes the bank say no. The confirmation still says paid. The test fails on this build.

I would not add more than these three to the line that runs before every release until these are green. A suite that is always red gets switched off. Promo stacking and the Manchester fee are written up in the bug reports and should be the next two checks once Pay is trustworthy.

## Bug reports

| Report | What it is | Severity | When |
| --- | --- | --- | --- |
| [T-101](bugs/T-101.md) | Two paid orders, same number | Critical | Before Friday |
| [T-102](bugs/T-102.md) | WELCOME10 stacks past 10% | High | Before Friday |
| [T-103](bugs/T-103.md) | Delivery freezes after a code | High | Before Friday |
| [T-104](bugs/T-104.md) | +44 mobiles are rejected | Medium | Before Friday |
| [T-105](bugs/T-105.md) | A decline still says paid | Critical | Before Friday |
| [T-106](bugs/T-106.md) | The total is off the phone screen | High | Before Friday |
| [T-107](bugs/T-107.md) | The receipt is one penny under | Low | This week |
| [T-108](bugs/T-108.md) | A name with a tag breaks the confirmation | High | Before Friday |
| [B-201](bugs/B-201.md) | Codes stack until the total is negative | Critical | Before Friday |
| [B-202](bugs/B-202.md) | Quantity can pass the stock, or go negative | Critical | Before Friday |

Severity and priority are separate. T-104 is medium because the customer can retype the number, and it is still a Friday fix because those customers are already blocked. T-107 is a penny in the customer's favour. I would not hold the launch for it alone.

## The other notes

- [TEST-PLAN.md](TEST-PLAN.md) — what I tested first, what I left, what I would do with more time
- [DECISIONS.md](DECISIONS.md) — assumptions, what I left out, what I would ask
- [REVIEW.md](REVIEW.md) — Kwesi's pull request
- [REPLY.md](REPLY.md) — the note back to Hannah
- [NOTE.md](NOTE.md) — what is finished, for the submission form
