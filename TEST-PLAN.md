# Test plan

One page on the order of work. The build is `shop-demo.html` against `checkout-spec.md` version 3. About fifty customers of Fern & Thistle have been on it since Tuesday. The advert wants every shop on Friday.

## What I tested first, and why

The eight tickets, in the order support received them, before anything else. They are the things a customer has already hit, and they are most of the score of this exercise. I read the spec first so "expected" was the written rule, not whatever the page happened to do.

Within each ticket I did a control as well as the failure. One press of Pay stores one order. WELCOME10 pressed once really is 10%. Manchester with no code really is £15. A heart in the name really does look normal. A mobile written `07700900123` really is accepted. Those controls are how I decided the ticket was a real miss and not the whole page being broken.

Then the money paths the tickets only touch the edge of. The promo rules (one code, THISTLE20 once, total not below zero) and the quantity rules (a whole number, at least 1, no more than stock). I did those next because a wrong total or a negative line is worse than a clipped layout, and both are in the spec in a few lines.

The three Playwright checks follow that same cut. The one that must stay green is a complete London order whose receipt matches the total. The two that are red are the double press and the decline. I would run those three before every release. I would not automate the other bugs until these are green.

## What I did not test

- A real card, 3-D Secure, or the pilot's actual charges. Tom said this file is the checkout and that payment is simulated. The decline is a mobile ending in 0. I have not seen a live transaction.
- Any shop except Fern & Thistle, and any catalogue except these five products.
- A physical phone. T-106 is a 320px-wide browser window. The table width is in the CSS, so I trust the clip. I do not trust that I know how a customer's thumb scrolls it.
- Slow data on a hosted URL. After this file has loaded it makes no further requests. A slow connection can only fail the first load. I would throttle the real host, not this file.
- Safari, Firefox, and a screen reader. I used Chromium.
- A full pass on labels, focus, and contrast. The fields use placeholders and no labels. I left that.

## What I would do with another day, or a real phone

On a handset, the size Dele's customers use, with the large-text setting turned on: can I read the total, and can I reach Pay without scrolling sideways. Then the same basket on a slow network against the real host, not this file.

Then the orders already placed. Sit with Dele and match the eight complaints to rows: two rows with one number, a Manchester delivery of £20, a receipt a penny under the screen, a name that contains a "<".

Then two more release checks, once the payment ones are green: WELCOME10 a second time does not change the discount, and changing the city after a code changes the delivery.
