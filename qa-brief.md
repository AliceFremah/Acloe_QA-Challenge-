# Brief: test the new checkout for Kerbwise

This is a forwarded email thread. Kerbwise and everyone in it are invented for this exercise.

**About Kerbwise.** A London startup, two years old, eleven people. Independent shops (bakeries, florists, delis, gift shops) use Kerbwise to take orders, send them out with same-day couriers and talk to their customers. You are a QA engineer from Acloe who has just joined their team.

---

**From:** Hannah Whitlock, founder of Kerbwise
**To:** you

Hi, welcome aboard. We have a new checkout page for our shops. We switched it on for about 50 customers of our pilot shop, Fern & Thistle, on Tuesday, and I would like to switch it on for every shop on Friday, because our advert goes out that morning. Support has had some complaints since Tuesday (Dele will send them). I would like you to test it before Friday and tell me what to fix first. After that I want checks that run by themselves before every release, so we stop finding problems through customers.

I cannot give you much time with Tom, so please work from what you have. Thank you.

Hannah

---

**From:** Tomasz Zielinski, developer (he built the checkout)
**To:** you, Hannah

The page is `shop-demo.html`: open it in a browser, or serve the folder (`npx serve`). It keeps everything in the browser, so there is nothing to install and nothing real can be charged. The rules are in `checkout-spec.md` (version 3). Payment is simulated. I am travelling this week and will not see replies until Friday.

---

**From:** Dele Adeyemi, customer success
**To:** you, Hannah

I have put the complaints from Tuesday to now in `support-tickets.txt`, as customers wrote them. A lot of the shop's customers are on older phones with small screens and some use the large text setting. A few are on slow data.

---

## What you are doing

You are the only tester. The steps are on the challenge page. Use Playwright for the automation.
