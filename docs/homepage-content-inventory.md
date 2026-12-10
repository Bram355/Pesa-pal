# Module 01: Homepage Content Inventory

**Status:** First-pass content inventory; homepage implementation is present. Remaining browser-level visual and interaction review is tracked in `PORTAL_MASTERPLAN.md`.

**Source:** [Original Pesapal Developer Community homepage](https://developer.pesapal.com/)

## Project folder

At the time of the first inspection, the project folder was empty. The initial homepage implementation now exists alongside this inventory and the routing fix report.

## Homepage content

### Main content

- **Page title:** Pesapal Developer Community
- **Heading:** Developer Community
- **Paragraph:** “Welcome to the Pesapal Developer Community website.”
- **Paragraph:** “This is the place to find information about integrating your website with PesaPal.”
- **Introductory line:** “On this portal you can find :”
- **List items:**
  - **API 3.0 documentation** — “This is our new API built on REST and data in JSON format.”
  - **API 2.0 documentation** — “This API has since been deprecated. Please note - refer to API 3.0 above for your integration.”
  - **Sample codes** — includes a link labeled **API 3 samples code**.
  - “A list of **integrators** we recommend.”
- **Paragraph:** “Furthermore, we have added a **forum**. This is where you can ask integration related questions and have other developers help answer them!”
- **Paragraph:** “Developers can also be able to test their integration using the **PesaPal Sandbox/test credentials here** before going live!”
- **Paragraph:** “Our hope is that this will grow into a community website, where all the resources needed to support the PesaPal Developer Community will be available in one place.”
- **Prominent links:** **Integration Steps + API Reference** and **Samples + Reference downloads**
- **Feedback prompt:** “Is this article helpful?”

## Navigation and linked routes

Routes below are the destinations exposed by the live page. Nested items indicate the observed menu hierarchy.

| Menu label | Destination |
|---|---|
| Developer | `/` |
| Forum | `/forum` |
| Introduction | `/` |
| Integration | `/integration` |
| API | `/how-to-integrate/e-commerce/api-20-xml/api-reference` |
| Point of sale (POS) | Parent menu |
| └ API Reference | `/how-to-integrate/point-of-sale/api-reference` |
| └ Wireless Connection | `/how-to-integrate/point-of-sale/wireless-connection` |
| └ Wired Connection | `/how-to-integrate/point-of-sale/pos-wired-connection` |
| E-commerce | Parent menu; observed target `/?Itemid=194`, could not be opened by the inspection tool |
| └ API 3.0 - JSON | Parent menu |
| &nbsp;&nbsp;└ API Reference | `/how-to-integrate/e-commerce/api-30-json/api-reference` |
| &nbsp;&nbsp;└ Authentication | `/how-to-integrate/e-commerce/api-30-json/authentication` |
| &nbsp;&nbsp;└ RegisterIPNURL | `/how-to-integrate/e-commerce/api-30-json/registeripnurl` |
| &nbsp;&nbsp;└ GetIPNList | `/how-to-integrate/e-commerce/api-30-json/getregisteredipn` |
| &nbsp;&nbsp;└ SubmitOrderRequest | `/how-to-integrate/e-commerce/api-30-json/submitorderrequest` |
| &nbsp;&nbsp;└ GetTransactionStatus | `/how-to-integrate/e-commerce/api-30-json/gettransactionstatus` |
| &nbsp;&nbsp;└ RecurringPayments | `/how-to-integrate/e-commerce/api-30-json/recurringpayments` |
| &nbsp;&nbsp;└ RefundRequest | `/how-to-integrate/e-commerce/api-30-json/refund-request` |
| &nbsp;&nbsp;└ OrderCancellation | `/how-to-integrate/e-commerce/api-30-json/order-cancellation-api` |
| &nbsp;&nbsp;└ AdditionalEndpoints | `/how-to-integrate/e-commerce/api-30-json/additional-api3-endpoints` |
| └ API 2.0 - XML | Parent menu; observed target `/?Itemid=286`, could not be opened by the inspection tool |
| &nbsp;&nbsp;└ Samples & Downloads | `/how-to-integrate/e-commerce/api-20-xml/samples-downloads` |
| &nbsp;&nbsp;└ API Reference | `/how-to-integrate/e-commerce/api-20-xml/api-reference` |
| &nbsp;&nbsp;└ Step By Step | `/how-to-integrate/e-commerce/api-20-xml/step-by-step` |
| &nbsp;&nbsp;└ IPN | `/how-to-integrate/e-commerce/api-20-xml/ipn` |
| &nbsp;&nbsp;└ PHP Sample | `/how-to-integrate/e-commerce/api-20-xml/php-sample` |
| &nbsp;&nbsp;└ .Net Sample | `/how-to-integrate/e-commerce/api-20-xml/net-sample` |
| Official Pesapal plugins | `/official-extensions` |
| └ Download Plugins | `/official-extensions` |
| └ Documentation | `/official-extensions/documentation` |

### Main content links

| Link label | Destination |
|---|---|
| API 3.0 documentation | `/how-to-integrate/e-commerce/api-30-json/api-reference` |
| API 2.0 documentation | `/how-to-integrate/e-commerce/api-20-xml/api-reference` |
| Sample codes | `/how-to-integrate/e-commerce/api-20-xml/samples-downloads` |
| API 3 samples code | [Pesapal-Ltd/sample_api3 on GitHub](https://github.com/Pesapal-Ltd/sample_api3) |
| integrators | `/index.php?Itemid=159&id=10&option=com_weblinks&view=category` |
| forum | `/forum/index` (the visible route redirects to the forum index) |
| PesaPal Sandbox/test credentials here | `/api3-demo-keys.txt` |
| Integration Steps + API Reference | `/how-to-integrate/e-commerce/api-20-xml/step-by-step` |
| Samples + Reference downloads | `/how-to-integrate/e-commerce/api-20-xml/samples-downloads` |

### Footer

- **Is this article helpful?**
- **Help & Contact** → [https://www.pesapal.com/help-support](https://www.pesapal.com/help-support)
- **Terms & Conditions** → [https://www.pesapal.com/terms-and-conditions](https://www.pesapal.com/terms-and-conditions)
- **Privacy Policy** → [https://www.pesapal.com/privacy-policy](https://www.pesapal.com/privacy-policy)
- **Security** → [https://www.pesapal.com/security](https://www.pesapal.com/security)
- Copyright: “©2009-2017 PesaPal™, all rights reserved”

## Images and controls

The page text extraction did not expose inline homepage images or image labels. It did not identify explicitly labeled buttons either; the visible calls to action are links. The feedback prompt is visible, but the extracted page did not reveal whether it has interactive controls.

## Verification and access notes

- The homepage was accessible; its visible text and link destinations were recorded.
- The parent menu destinations `/?Itemid=194` and `/?Itemid=286` could not be opened by the inspection tool. Their visible labels and submenu entries were recorded.
- Linked routes were followed to identify destinations. Their full page contents are outside this homepage inventory.
- All inventory content above is based on the live page extraction. No missing text or image has been inferred.

## Current project structure

```text
PayPal/
|-- .gitignore
|-- README.md
|-- app.js
|-- components/
|   `-- assistant-widget.html
|-- docs/
|   |-- CHATGPT_PROJECT_HANDOFF.md
|   |-- CHATGPT_PROJECT_HANDOFF.txt
|   |-- api2-content-inventory.md
|   |-- api3-content-inventory.md
|   |-- api3-parity-review.md
|   |-- homepage-content-inventory.md
|   |-- integration-page-inventory.md
|   |-- PORTAL_MASTERPLAN.md
|   `-- ROUTING_FIX_REPORT.md
|-- index.html                         # Homepage
|-- pages/
|   |-- api3/
|   |   |-- api3.css
|   |   |-- api-reference/
|   |   |   |-- index.html
|   |   |   `-- page.css
|   |   |-- authentication/
|   |   |   |-- index.html
|   |   |   `-- page.css
|   |   |-- registeripnurl/
|   |   |   |-- index.html
|   |   |   `-- page.css
|   |   `-- <endpoint>/index.html     # One file per remaining API3 route
|   `-- integration/
|       |-- index.html
|       `-- page.css
|-- server.py
`-- styles.css                         # Shared site styles
```

The project currently uses plain HTML, CSS, JavaScript, and a small Python development server; it has no React app or package manifest.
