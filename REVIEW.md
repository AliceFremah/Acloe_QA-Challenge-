# Review of Kwesi's checkout tests

Kwesi, thanks for putting a first suite up. I would not merge it as it stands. Four of the tests can stay green while a customer is charged the wrong amount, and the fifth never runs. The details below are the five I want changed before it lands. I ran the page, not just the diff.

## 1. The happy path never looks at the money

This blocks the merge.

The test clicks the fourth product card and the third, waits three seconds, waits five more, and checks that the word "Thank you" appears somewhere on the page. Those two cards are the peony bouquet and the loose leaf tea. The test does not check the total, the lines, or that only one order was stored.

"Thank you" is on the page when the receipt is a penny out (T-107, this exact basket plus WELCOME10), when Pay was pressed twice (T-101), and when the bank declined (T-105, the confirmation still says paid). A release check that passes for all three of those will teach us that the suite is green and the customers are not.

Wait for the confirmation text, then assert the total and that `orderList` has one row. The sleeps do not tell you the page is ready. They just make the run take eight seconds longer.

The position of the card will also break the day someone reorders the products. The button text is "Add to cart" on every card. Scope the click to the card that has the product name.

## 2. The totals test expects £141.95 from an empty basket

This blocks the merge.

On a clean page the basket is empty. Subtotal £0.00, London delivery £20.00, total £20.00. I loaded it and read that off the table. The test expects £141.95 and never adds a product.

£141.95 is a real figure, which is why it looks plausible. Bouquet £120 plus tea £15.50 is £135.50. WELCOME10 once is £13.55 off. London delivery £20. The table shows £141.95. The test does not build that basket and does not apply the code. It also does not notice that the receipt for that same basket comes out as GBP 141.94. That penny is T-107. So the expected number is the on-screen total of a different test, and it is the buggy display rather than the receipt.

Build the basket in the test. Assert the total you can explain from the prices. If the test only passes because something was left in localStorage from a manual click, it is not a release check.

## 3. The promo test cannot fail

This blocks the merge.

It fills WELCOME10, clicks Apply, and then asserts `true === true`. Take the assertion out and the test still passes. WELCOME10 pressed once is 10% off, and pressed again it keeps going (T-102). A check that cannot go red will not catch that. Assert the discount in pounds after one press, and assert that a second press does not change it.

## 4. The phone test is skipped for a reason that is not true

This blocks the merge.

The description says it fails on Fridays. I ran the same number, `+447700900123`, on Thursday. The failure has nothing to do with the day. Pay checks the basket before it checks the phone. The test never adds a product and never enters a name, so the message is "Your cart is empty." The phone line is never reached. It will do that on Friday as well.

Add a product over £50 and a name, then look at the phone. Once you do, `+447700900123` is rejected with "Enter a valid phone number." That is T-104, and it happens every day. Skipping it keeps the suite green while those customers cannot pay.

Also decide what the test is for. If it expects the error text, it goes green when the bug is still there. The spec asks for a UK mobile. `+44` is one. I would write the test so that this number can pay, and let it fail until the page agrees.

## 5. The run is pointed at the wrong site, and a failure is retried five times

The base URL and the five retries block the merge. The video setting and the screenshot do not, on their own.

`baseURL` is `https://shop.kerbwise.example`. This checkout is `shop-demo.html`, served from the folder. A green run against a host we do not have is not a green run of the candidate. Point it at the file Tom gave us.

`retries: 5` will hide the double-press bug. That one depends on two clicks landing inside about a second. A retry that happens to click once will go green and we will ship T-101 again. Retry a test when you know it is flaky and you have a ticket to fix the flake. Do not start there. The timeout of two minutes and `headless: false` have the same smell: the suite is being given room to stumble. A local page does not need two minutes, and a release check has to run headless.

`video: 'on'` records every pass. Turn it on when you are debugging a failure. I would not block the merge for that line alone.

The screenshot test takes a picture of the whole page, with no baseline in the pull request, and it listens for a dialog the page does not open on load. Full-page shots differ between machines and people learn to ignore them. Delete it until there is a small, stable region you actually mean to guard. I would not block the merge on that test by itself. I would not leave it in the file either, because a permanent red screenshot is how a suite gets skipped.

## What I would merge

The shape is fine: one file, the real checkout, Playwright. Replace the five tests with three that can fail for a reason a customer would recognise. A complete order whose receipt matches the total. Pay twice, one stored order. A declined payment that does not say paid. I have those in `tests/checkout.spec.ts` in this folder if you want a starting point. Yours should fail today on the second and third. That is a useful red. `expect(true)` is not.
