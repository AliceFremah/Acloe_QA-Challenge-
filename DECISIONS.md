# Decisions

## What I assumed

The spec is the rule, and the page is wrong where they disagree. Where the spec is quiet, I took the reading that does not take money off the customer or the shop by surprise.

- WELCOME10 is 10% off the goods, not off the delivery. One press does exactly that. I treated delivery as excluded.
- "Orders over £300" for free delivery means the goods total before the discount. Three bouquets at £360 get free delivery. I did not file a bug about a discounted basket that is still over £300 before the code.
- "Over £200" for THISTLE20 might mean strictly over £200, or £200 and above. Eight candles are exactly £200 and the code takes £20 off. I am asking Tom which he meant, and I did not file it.
- The missing card form is the simulation Tom described. I tested the simulated yes and no. I did not file "there is no card number field".
- A mobile ending in 0 is the bank declining. Nothing in the spec says that. It is what the page does, and T-105 is written from trying it.
- Severity is how bad it is when it happens. Priority is whether Friday can go ahead without a fix. They are not the same list. T-104 is medium and still before Friday. T-107 is a penny and can wait past Friday if Tom is short of time.

## What I chose to leave out

The cart badge counts lines, not items. Three candles say Cart (1). The receipt says GBP and the rest of the page says £. Lower case `welcome10` is rejected. I would not spend Friday on any of those.

I did not automate every bug. Three release checks, two of them red on purpose. A longer red suite will be ignored, which is the failure in Kwesi's retries and his skipped test.

I did not spend the hour on a screen-reader pass or a second browser. The money bugs were the better use of it.

I did not recommend holding Friday for the penny, or for the large-text setting on its own. Both are real. Neither is the thing that charges someone twice.

## What I would ask

Hannah: if Tom cannot land the four payment and promo fixes before the advert, do we slip Friday? My recommendation assumes yes. I also need her to confirm that a penny under the receipt is kept in the customer's favour and we do not ask for it.

Tom: is the live decline the same as "mobile ends in 0", or does the real page ask the bank? I can only vouch for this file. Does THISTLE20 include a basket of exactly £200? Is free delivery judged before the promo? When he is back on Friday I would walk him through T-101, T-105, T-103 and B-201 first, in that order.

Dele: for the Manchester order, did they use a code? I can show £20 after a code, and I cannot show it from the dropdown alone. For the double 1004, does her tool show two rows or two emails? On this page the screen shows one thank-you and the stored list has two rows. And how many of the fifty are on a phone under about 430px wide? That decides whether T-106 is in the Friday list or the week after. I have put it in the Friday list because she already said a lot of them are.
