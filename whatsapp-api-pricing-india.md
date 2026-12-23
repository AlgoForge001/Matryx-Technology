---
title: "WhatsApp API Pricing in India (2027): Rates & Calculator"
h1: "WhatsApp API Pricing in India (2027): Meta Rates, Provider Fees and a Cost Calculator"
meta_description: "WhatsApp API pricing in India: ₹0.8631 per marketing and ₹0.115 per utility message. See Meta's rate card, GST, provider fees and a free calculator."
slug: whatsapp-api-pricing-india
canonical: https://www.matryxtechnology.com/whatsapp-api-pricing-india
primary_keyword: whatsapp api pricing
secondary_keywords:
  - whatsapp api pricing india
  - whatsapp business api pricing
  - whatsapp business api pricing in india
  - whatsapp api cost per message
  - whatsapp business api cost
  - whatsapp cloud api pricing
  - whatsapp api pricing calculator
author: Nashit Ansari, Founder & Lead Engineer, Matryx Technology
date_published: 2026-12-23
date_modified: 2026-12-23
---

# WhatsApp API Pricing in India (2027): Meta Rates, Provider Fees and a Cost Calculator

**By Nashit Ansari · Matryx Technology · Last updated 23 December 2026 · 9 min read**

## Quick answer

**WhatsApp API pricing in India is charged per delivered message.** On Meta's INR rate card effective 1 October 2026, a marketing message costs **₹0.8631** and a utility or authentication message costs **₹0.115**, both before 18% GST. Service replies are free for the first 1,000 per business phone number each month, then ₹0.115 each. On top of Meta's fee, most businesses also pay a provider (a Business Solution Provider, or BSP) a monthly platform fee or a per-message markup.

| Message type | Meta rate (₹) | With 18% GST (₹) |
|---|---|---|
| Marketing | 0.8631 | 1.0185 |
| Utility | 0.115 | 0.1357 |
| Authentication | 0.115 | 0.1357 |
| Service (after 1,000 free per number/month) | 0.115 | 0.1357 |

*Rates checked on 23 December 2026 against Meta's INR rate card and several Indian providers. India's rates stay the same on the 1 January 2027 INR card. Always confirm on [Meta's pricing page](https://developers.facebook.com/docs/whatsapp/pricing) before you budget.*

## In this guide

1. [How WhatsApp API pricing works](#how-whatsapp-api-pricing-works)
2. [Meta's WhatsApp API rate card for India](#metas-whatsapp-api-rate-card-for-india)
3. [Which category does your message fall into?](#which-category-does-your-message-fall-into)
4. [What is free on the WhatsApp API](#what-is-free-on-the-whatsapp-api)
5. [Provider fees: the second bill](#provider-fees-the-second-bill)
6. [WhatsApp API pricing calculator](#whatsapp-api-pricing-calculator)
7. [Worked examples](#worked-examples)
8. [How to lower your WhatsApp API cost](#how-to-lower-your-whatsapp-api-cost)
9. [What is changing: INR billing and 2027 rates](#what-is-changing-inr-billing-and-2027-rates)
10. [Common mistakes](#common-mistakes)
11. [FAQ](#faq)

## How WhatsApp API pricing works

Since **1 July 2025**, Meta charges the WhatsApp Business Platform **per delivered message**. The older model, which billed per 24-hour conversation, is gone. Today, the price of a message depends on two things:

- **The message category:** marketing, utility, authentication or service.
- **The country of the person receiving it.** A message to a +91 number uses the India rate.

The WhatsApp Cloud API is free to use. Meta charges for the messages you send through it, not for access. That is why "WhatsApp Cloud API pricing" and "WhatsApp Business API pricing" lead to the same rate card.

Most businesses end up with **two bills**:

1. **Meta's bill:** the per-message fee from the rate card below.
2. **Your provider's bill:** a platform subscription, a markup per message, or both. This depends on the provider you choose.

A provider-free setup is possible if you connect directly to the Cloud API. You then pay only Meta, but you need developers to build and maintain the inbox, templates and automation.

## Meta's WhatsApp API rate card for India

These are Meta's list rates per delivered message to an Indian number, in Indian rupees, effective **1 October 2026**.

| Category | Typical use | Rate per message (₹) | Per 1,000 messages (₹) | Per 1,000 with 18% GST (₹) |
|---|---|---|---|---|
| Marketing | Offers, launches, festival greetings, cart reminders, re-engagement | 0.8631 | 863.10 | 1,018.46 |
| Utility | Order updates, payment receipts, delivery alerts, appointment reminders | 0.115 | 115.00 | 135.70 |
| Authentication | OTPs and login codes | 0.115 | 115.00 | 135.70 |
| Service | Replies to a customer who messaged you first (inside the 24-hour window) | 0.115 after 1,000 free per number each month | 0 for the first 1,000 | 0 for the first 1,000 |

Two more details from the rate card:

- **Authentication-international:** a higher rate of **₹2.4971** applies to authentication messages sent to Indian users by some eligible businesses based outside India.
- **Volume tiers:** Meta lowers utility and authentication rates at very high volumes. The India utility rate stays at ₹0.115 until 25 million messages a month, and the authentication rate stays at ₹0.115 until 750,000 a month. Marketing has no volume tiers. Most small and mid-size businesses never reach these tiers.

## Which category does your message fall into?

Meta decides the category from the template content, not from what you call it. Getting this right matters, because a marketing message costs about **7.5 times** as much as a utility message.

- **Utility:** a message about something the customer already did or asked for. Examples: "Your order #4821 has shipped," "Your appointment is tomorrow at 5 pm," "Payment of ₹2,499 received."
- **Marketing:** anything that promotes, sells or re-engages. Examples: a discount, a new product, "We miss you," a cart reminder with an offer.
- **Authentication:** one-time passwords and verification codes only.
- **Service:** free-form replies inside the 24-hour window after a customer messages you.

If you put a discount code inside an order-confirmation template, Meta can reclassify it as marketing. Keep utility templates plain and transactional.

## What is free on the WhatsApp API

- **Messages your customers send you.** Meta never charges for incoming messages.
- **The first 1,000 service messages each month, per business phone number.** After that, each service message costs ₹0.115. The allowance resets monthly and does not roll over.
- **Free entry point windows.** When a customer starts a chat from a Click-to-WhatsApp ad or a Facebook Page call-to-action button, Meta opens a 72-hour window with no message charges. Check the current conditions on Meta's pricing page, because the rules for free windows are updated from time to time.
- **Downloading and using the Cloud API.** There is no licence fee from Meta.

The free WhatsApp Business **app** (the one on your phone) is different from the API. The app has no per-message charges but also has no automation, no multi-agent inbox and limited broadcast ability.

## Provider fees: the second bill

Meta's rate card is only part of what you pay. Providers add their own fees in one or more of these ways:

| Provider fee model | How it works | What to watch for |
|---|---|---|
| Monthly subscription | Fixed fee for the platform, inbox, chatbot builder and a number of agent seats | Seat limits and feature tiers that force an upgrade |
| Per-message markup | A small amount added to Meta's rate on every message | Published examples from Indian providers list marketing at roughly ₹0.95 to ₹0.99 and utility at roughly ₹0.13 to ₹0.14 per message, against Meta's ₹0.8631 and ₹0.115 |
| Pass-through | Meta's rate charged at cost, with the provider earning from the subscription | Often cheaper at high volume, but check the subscription price |
| One-time setup | Fee for onboarding, number verification or templates | Whether it is refundable or already included |

Ask every provider these five questions before you sign:

1. Do you charge Meta's rate at cost, or is there a markup per message? What is the exact markup in rupees?
2. What does the monthly plan include, and what forces an upgrade?
3. Is GST charged on top of both Meta's fee and your fee?
4. Do you charge for service (customer-initiated) replies?
5. Can I export my contacts, templates and conversation history if I leave?

## WhatsApp API pricing calculator

Use the calculator below to estimate your monthly bill from your own message volumes. It uses Meta's India rates from 1 October 2026 and lets you add your provider's markup and monthly fee. You can edit the rates inside the tool if Meta changes them.

<!--
  DEVELOPER NOTE: embed the calculator here.
  Option 1 (simplest): host whatsapp-api-pricing-calculator.html at /tools/whatsapp-api-pricing-calculator.html
  and embed it with the iframe below.
  Option 2: paste the contents of the HTML file into a client component.
-->
<iframe
  src="/tools/whatsapp-api-pricing-calculator.html"
  title="WhatsApp API pricing calculator for India"
  width="100%"
  height="820"
  style="border:1px solid #d9d9d9;border-radius:8px;"
  loading="lazy"></iframe>

### The formula behind the calculator

```
Meta cost = (marketing × ₹0.8631)
          + (utility × ₹0.115)
          + (authentication × ₹0.115)
          + ((service − 1,000 × number of phone numbers) × ₹0.115)

Provider cost = (billable messages × your markup per message) + monthly platform fee

Total = (Meta cost + Provider cost) × 1.18   (18% GST)
```

Billable messages here means marketing, utility, authentication and the service messages above the free allowance.

## Worked examples

All three examples use Meta's list rates from 1 October 2026, one business phone number, and 18% GST. They do not include any provider markup or subscription, so add yours.

### Example 1: Small online store

| Message type | Messages / month | Cost (₹) |
|---|---|---|
| Marketing | 2,000 | 1,726.20 |
| Utility | 1,500 | 172.50 |
| Authentication | 500 | 57.50 |
| Service | 4,000 (3,000 billable) | 345.00 |
| **Meta subtotal** | | **2,301.20** |
| GST at 18% | | 414.22 |
| **Total** | | **₹2,715.42** |

The 2,000 marketing messages cost 75% of Meta's bill. This is why a smaller, better-targeted marketing list saves more than anything else.

### Example 2: Clinic with appointment reminders

| Message type | Messages / month | Cost (₹) |
|---|---|---|
| Marketing | 300 | 258.93 |
| Utility | 2,500 | 287.50 |
| Service | 1,500 (500 billable) | 57.50 |
| **Meta subtotal** | | **603.93** |
| GST at 18% | | 108.71 |
| **Total** | | **₹712.64** |

Reminders and confirmations are utility messages, so this business pays well under ₹1,000 a month to Meta.

### Example 3: High-volume broadcast business

| Message type | Messages / month | Cost (₹) |
|---|---|---|
| Marketing | 20,000 | 17,262.00 |
| Utility | 10,000 | 1,150.00 |
| Authentication | 5,000 | 575.00 |
| Service | 10,000 (9,000 billable) | 1,035.00 |
| **Meta subtotal** | | **20,022.00** |
| GST at 18% | | 3,603.96 |
| **Total** | | **₹23,625.96** |

At this size, a markup of even ₹0.10 per message from your provider would add about ₹4,400 before GST (44,000 billable messages × ₹0.10). Compare providers on the per-message markup, not only the monthly fee.

## How to lower your WhatsApp API cost

1. **Message people who want to hear from you.** Marketing is the expensive category. Send offers to opted-in customers who have engaged recently, not to your whole list.
2. **Keep utility templates purely transactional.** Do not add promotions to order or appointment messages, or Meta may bill them as marketing.
3. **Use the free windows.** Send customers to WhatsApp from Click-to-WhatsApp ads and page buttons, and respond inside the free entry point window.
4. **Answer inside the 24-hour window.** Replying as a service message is cheaper than sending a new template later. Automations that reply instantly keep you inside the window.
5. **Use WhatsApp for OTPs only where it makes sense.** At ₹0.115 an OTP is cheap, but it only reaches people with WhatsApp and data on that number.
6. **Compare provider markups.** Ask for the markup in rupees per message and calculate your total using the tool above.
7. **Watch quality and opt-ins.** Many blocks and reports can lower your messaging limits and force you to send less. Collect clear opt-in before any marketing message.

## What is changing: INR billing and 2027 rates

- **INR billing deadline: 31 December 2026.** According to Meta's pricing page as summarised by Indian providers, businesses whose Sold-To country is India must move every WhatsApp Business Account in their portfolio to INR billing by 31 December 2026. From 1 January 2027, Meta stops delivering messages from non-INR accounts of eligible businesses. Check the currency of every account in Meta's Billing Hub now.
- **1 January 2027 rate cards.** Meta is aligning its USD, INR and IDR cards to the same exchange rates. For messages to India on the INR card, rates do not change: marketing stays at ₹0.8631 and utility and authentication stay at ₹0.115.
- **Notice period.** Meta gives at least six months' notice before a rate card update, so a change to the figures above would be announced well in advance.

We review this page whenever Meta publishes a new rate card.

## Common mistakes

- **Budgeting only for Meta's fee.** Add the provider's subscription or markup and 18% GST before you compare options.
- **Assuming utility messages are free.** Utility templates cost ₹0.115 each. Some were free inside the 24-hour window before 1 October 2026, so older guides may be out of date.
- **Mixing promotions into utility templates.** This can change the category and the price.
- **Ignoring the per-number allowance.** The 1,000 free service messages apply to each business phone number, not to your whole account.
- **Counting sent messages instead of delivered ones.** Meta charges for delivered messages, so your bill follows delivery, not attempts.
- **Picking a provider on the cheapest monthly plan.** A low subscription with a high per-message markup can cost more once volume grows.

## FAQ

### How much does the WhatsApp API cost in India?

Meta charges ₹0.8631 per delivered marketing message and ₹0.115 per utility or authentication message in India, plus 18% GST. Service replies cost ₹0.115 after the first 1,000 free each month per business phone number. Providers add their own platform fee or markup on top.

### What is the WhatsApp API pricing per message?

Per-message pricing depends on category and recipient country. For a +91 number: marketing ₹0.8631, utility ₹0.115, authentication ₹0.115, service ₹0.115 after the free allowance. These are Meta's INR list rates effective 1 October 2026, before GST.

### Is the WhatsApp Business API free?

No. The Cloud API itself is free to use, but Meta charges for each delivered template message, and for service messages beyond the free allowance. Messages your customers send you are free. The WhatsApp Business app is free but is not the API.

### What is the difference between WhatsApp Business API pricing and WhatsApp Cloud API pricing?

There is no difference in Meta's message rates. The Cloud API is Meta's hosted version of the Business API, and both use the same per-message rate card. The difference is in who hosts the connection and any fees your provider adds.

### How much does a WhatsApp marketing message cost in India?

A WhatsApp marketing message to an Indian number costs ₹0.8631 on Meta's rate card, or about ₹1.02 with 18% GST. A provider markup, if any, is added on top. Sending 1,000 marketing messages costs about ₹1,018 with GST before provider fees.

### Do I have to pay GST on WhatsApp API charges?

Yes. Indian businesses are charged 18% GST on Meta's message fees, and on provider fees. Add GST when you compare quotes.

### Are WhatsApp service replies free?

Replies inside the 24-hour customer service window are free for the first 1,000 per business phone number each month. After that, each service message costs ₹0.115. Messages inside a free entry point window, such as one opened by a Click-to-WhatsApp ad, are not charged.

### Does a WhatsApp API provider charge extra?

Most do. Providers charge a monthly platform fee, a per-message markup, or both. Some pass Meta's rate through at cost and earn from the subscription. Ask each provider for the markup in rupees per message so you can compare.

### What is the cheapest way to send WhatsApp messages at scale?

Use utility templates for transactional messages, send marketing only to opted-in and engaged customers, reply inside the 24-hour window, and choose a provider with a low per-message markup. Compare total monthly cost with the calculator above.

### Will WhatsApp API pricing in India change in 2027?

Meta's 1 January 2027 INR rate card keeps India's marketing rate at ₹0.8631 and utility and authentication at ₹0.115. Meta also requires Indian businesses to bill in INR from 1 January 2027, so check your account currency before 31 December 2026.

## Need help setting up WhatsApp automation?

Matryx Technology designs WhatsApp automations for lead follow-up, order updates, appointment reminders and support, using tools such as n8n, Make and the OpenAI API. We can help you choose a provider, set up compliant templates and estimate your monthly cost before you spend anything.

- Read our guide: [AI automation cost in India](/ai-automation-cost-in-india)
- Read our guide: [How to automate WhatsApp customer support with AI](/automate-whatsapp-customer-support-with-ai)
- Explore our service: [AI workflow automation](/services/ai-automation)

## Sources

- Meta for Developers: [Pricing on the WhatsApp Business Platform](https://developers.facebook.com/docs/whatsapp/pricing) (INR rate card effective 1 October 2026)
- Meta for Developers: [Pricing updates on the WhatsApp Business Platform](https://developers.facebook.com/docs/whatsapp/pricing/updates-to-pricing/) (1 January 2027 rate cards and INR billing)
- Published rate guides from Indian providers, checked 23 December 2026, used to cross-check Meta's INR figures and provider markups

*This guide is for general information and is not financial or legal advice. Rates, free allowances and billing rules are set by Meta and your provider and can change. Verify them on Meta's pricing page before you commit to a budget.*

---

<!--
SCHEMA (for developer): the page should output Article + BreadcrumbList + FAQPage JSON-LD, like your other guides.
FAQPage: use the 10 questions in the FAQ section above, with the same answer text.
-->
