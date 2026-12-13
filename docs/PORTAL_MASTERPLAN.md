# Pesapal Developer Portal Masterplan

## Project objective

Modernise the Pesapal Developer Portal while preserving its verified documentation, page titles, navigation labels, routes, query strings, links, downloads, examples, technical terminology, and distinction between current and deprecated APIs. The [original Pesapal Developer Portal](https://developer.pesapal.com/) is the source of truth for content.

The work proceeds one module at a time. A module is inspected, inventoried, implemented, checked against the original, and reviewed before the next module begins.

## New product direction AI assistance

The portal should include a useful AI Developer Assistant on the homepage and make it available throughout the documentation experience when later modules are approved. It should answer Pesapal integration questions using verified portal documentation, point users to the relevant local page, and clearly say when the source material does not answer a question.

The user selected the OpenAI API with a server backend. The homepage and Integration page assistants use the OpenAI Responses API from `server.py`, default to `gpt-6.2-astra` (overridable with `OPENAI_MODEL`), and select only the verified inventory for the current page. They must say when that source does not answer a question, link to local pages, and never invent Pesapal technical facts. Keep `OPENAI_API_KEY` in the server environment only; never put credentials in browser JavaScript, source files, or chat. The local preview reports when the key is missing and makes no simulated answers. AI usage is billable and has not been called until a key is configured by the user.

## Current state

- Current progress: Homepage, Integration Guide, and API 3.0 JSON pages are implemented. All three POS pages are implemented. Module 06 Samples & Downloads has a local resource index. Module 07 Official Extensions has the Documentation listing and four verified setup guides. Module 08 Forum has read-only local pages for recent-topic entry, categories, rules, help, and search guidance. The Recommended Integrators source directory is rebuilt locally, and Sign-Up is represented by a local bridge to Pesapal's registration form. The Shopify article is unverified and the protected plugin-download listing remains pending. The other five API 2.0 pages now have source-informed local summaries. Desktop and corrected 390-pixel mobile captures are complete for POS and Samples & Downloads; the local preview uses `http://localhost:8000/` when started.
- The initial homepage is in `index.html`, `styles.css`, and `app.js`.
- The Integration page is in `pages/integration/index.html` with page-scoped styles in `pages/integration/page.css`; `/integration` is mapped to that page by `server.py`.
- API 3.0 routes have their own folders under `pages/api3/`; shared API documentation styling is in `pages/api3/api3.css`, with page-specific stylesheets for reviewed pages. The shared assistant UI lives in `components/assistant-widget.html` and its backend selects the verified source section for the current route.
- The current preview server is `server.py`; start it from the project root with `python server.py`, then open `http://localhost:8000/`.
- The current project is plain HTML, CSS, and JavaScript with a Python development server. The project summary names React, Vite, Tailwind, and React Router, but no React/Vite files, package manifest, or router are present. Decide on any architecture change explicitly before expanding implementation.
- Homepage content and route references are in `docs/homepage-content-inventory.md`; routing findings are in `docs/ROUTING_FIX_REPORT.md`.
- The original `/integration` page has now been inspected and recorded in `docs/integration-page-inventory.md`. Its five image URLs are verified, but the image files could not be retrieved by the inspection tool.
- The homepage 404 fix was verified with HTTP route requests. Browser-level clicks, back/forward, visual comparison, and mobile interactions still need review.
- Unbuilt routes now show local pending pages and remain on the local preview. The sandbox path also stays local; credential values are not copied into the project.
- The Authentication page and local `/api3-demo-keys.txt` route reveal the official sandbox text inline only when requested. The local server fetches it from Pesapal at that time; credential values are not mirrored or cached in this project.
- RegisterIPNURL has an on-page Sandbox/Live form that requests a token and registers the IPN through the local backend. It clears credentials after the request and returns the IPN ID; no live registration is run without the user's own form submission.

## Verified navigation map

The following routes were visible in the original navigation or homepage links and are recorded in the first-pass inventory. Unbuilt route content must be inspected before implementation.

| Original label | Original route |
|---|---|
| Developer | `/` |
| Introduction | `/` (the original menu item resolved to the homepage during inspection; a distinct Introduction page or route is not established) |
| Integration | `/integration` |
| API | `/how-to-integrate/e-commerce/api-20-xml/api-reference` |
| Forum navigation | `/forum` |
| Forum homepage link | `/forum/index` |
| E-commerce parent | `/?Itemid=194` |
| API 2.0 - XML parent | `/?Itemid=286` |
| Integrators | `/index.php?Itemid=159&id=10&option=com_weblinks&view=category` |
| POS API Reference | `/how-to-integrate/point-of-sale/api-reference` |
| POS Wireless Connection | `/how-to-integrate/point-of-sale/wireless-connection` |
| POS Wired Connection | `/how-to-integrate/point-of-sale/pos-wired-connection` |
| API 3.0 JSON Reference | `/how-to-integrate/e-commerce/api-30-json/api-reference` |
| Authentication | `/how-to-integrate/e-commerce/api-30-json/authentication` |
| RegisterIPNURL | `/how-to-integrate/e-commerce/api-30-json/registeripnurl` |
| GetIPNList | `/how-to-integrate/e-commerce/api-30-json/getregisteredipn` |
| SubmitOrderRequest | `/how-to-integrate/e-commerce/api-30-json/submitorderrequest` |
| GetTransactionStatus | `/how-to-integrate/e-commerce/api-30-json/gettransactionstatus` |
| RecurringPayments | `/how-to-integrate/e-commerce/api-30-json/recurringpayments` |
| RecurringPayments Flow Preview | `/how-to-integrate/e-commerce/api-30-json/recurringpayments/flow` (local companion guide) |
| RefundRequest | `/how-to-integrate/e-commerce/api-30-json/refund-request` |
| OrderCancellation | `/how-to-integrate/e-commerce/api-30-json/order-cancellation-api` |
| AdditionalEndpoints | `/how-to-integrate/e-commerce/api-30-json/additional-api3-endpoints` (restricted access notice only) |
| API 2.0 Samples & Downloads | `/how-to-integrate/e-commerce/api-20-xml/samples-downloads` |
| API 2.0 API Reference | `/how-to-integrate/e-commerce/api-20-xml/api-reference` |
| Step By Step | `/how-to-integrate/e-commerce/api-20-xml/step-by-step` |
| IPN | `/how-to-integrate/e-commerce/api-20-xml/ipn` |
| PHP Sample | `/how-to-integrate/e-commerce/api-20-xml/php-sample` |
| .Net Sample | `/how-to-integrate/e-commerce/api-20-xml/net-sample` |
| Official Pesapal plugins | `/official-extensions` |
| Plugin documentation | `/official-extensions/documentation` |
| Sandbox credentials | `/api3-demo-keys.txt` (source file; do not mirror credential values locally) |
| API 3 sample code | `https://github.com/Pesapal-Ltd/sample_api3` |

The original responses for `/?Itemid=194` and `/?Itemid=286` were not accessible to the inspection tool. Preserve these query strings and mark their original behavior as unverified until checked in a browser.

## Module sequence

### Module 01 â€” Homepage

Preserve the Developer Community introduction, API 3.0 REST/JSON description, API 2.0 deprecation notice, sample resources, recommended integrators, forum text, sandbox link, community paragraph, prominent integration/sample links, feedback prompt, footer links, and complete navigation. The first-pass content record is `docs/homepage-content-inventory.md`.

**Next work:** review the new API 2.0 pages and complete final route and browser checks. Corrected mobile emulation shows POS/Samples content fits. Official Extensions docs are implemented where source content was available; protected downloads and two menu-parent routes remain unresolved.

### Introduction navigation item (no separate page established)

The original Introduction menu item resolves to `/` when opened. Keep it as a homepage link unless later inspection establishes a distinct route.

### Module 02 â€” Integration Guide

The original `/integration` page has been inspected and inventoried in `docs/integration-page-inventory.md`. Its verified copy and local layout are implemented in `pages/integration/index.html`; page-only styles are isolated in `pages/integration/page.css`. Five source diagrams remain represented by clearly marked placeholders because the image files were inaccessible to the inspection tool. Do not redraw the unseen diagrams from assumptions.

### Module 03 â€” API 3.0 JSON

Inspect and preserve the original reference, authentication, IPN registration/list, order submission, status, recurring payment, refund, cancellation, and additional endpoint pages. The full first-pass source inventory is `docs/api3-content-inventory.md`; each route has a dedicated `pages/api3/<endpoint>/index.html` file. The additional endpoints page remains access restricted in the source; no hidden details are inferred. Never copy the values exposed by the public sandbox credentials resource.

### Module 04 â€” API 2.0 XML

Preserve the legacy reference, samples/downloads, step-by-step guide, IPN, PHP sample, and .Net sample. Retain the deprecated status and original examples. Source inspection is complete. Samples & Downloads is implemented in Module 06; the other five API 2.0 pages now have local source-informed summaries.

Source inspection for all six API 2.0 pages is recorded in `docs/api2-content-inventory.md`. The Samples & Downloads resource index is built separately under Module 06. **Status:** API Reference, Step By Step, IPN, PHP Sample, and .Net Sample have source-informed local pages under `pages/api2/`. The historical code is labeled as legacy; unavailable diagrams and download payloads are not reconstructed.

### Module 05 â€” Point of Sale

Inspect and preserve API Reference, Wireless Connection, and Wired Connection pages, including any access restrictions and linked resources.

**Current status:** All three local pages and route mappings are implemented. Route and stylesheet HTTP checks passed on the current server code at port 8001. The port 8000 preview belongs to an older process; the current server is running at `http://localhost:8001/`. Desktop captures were reviewed. Corrected 390-pixel emulation shows the pages fit; the POS sidebar scrolls horizontally by design.

### Module 06 â€” Samples and Downloads

Verify each source download and sample link. Preserve the external GitHub API 3 sample destination and any original file destinations.

**Current status:** The resource index is built at `/how-to-integrate/e-commerce/api-20-xml/samples-downloads`. Twelve original download links and the API 3 GitHub sample link are recorded in `docs/samples-downloads-content-inventory.md` and parity-reviewed. DLL and ZIP payloads could not be inspected; their direct source destinations are preserved. Desktop and corrected 390-pixel mobile captures were reviewed; content fits, and the API 2.0 sidebar scrolls horizontally by design.

### Module 07 â€” Official Extensions

**Current status:** The Documentation listing and four verifiable guides are built and inventoried. The Shopify article body was unavailable to inspection and is marked unverified. The Download Plugins route is behind a verification interstitial and remains pending. All local routes returned HTTP 200 on port 8001. See `docs/official-extensions-content-inventory.md` and `docs/official-extensions-parity-review.md`.

Inspect the plugin listing and documentation pages, then preserve source links, titles, and instructions.

### Module 08 â€” Developer Forum

**Current status:** Read-only pages are built for `/forum`, `/forum/index`, `/forum/rules`, `/forum/help`, and `/forum/search`. Live topics and forum functions remain on the original service. Routes returned HTTP 200; corrected 390-pixel mobile captures fit. See `docs/forum-content-inventory.md` and `docs/forum-parity-review.md`.

Preserve the original forum destination and behavior where applicable. Do not imitate forum functionality without a separate approved scope.

### Module 09 â€” Final Integration and Quality Assurance

The Recommended Integrators source page is implemented at `/index.php?Itemid=159&id=10&option=com_weblinks&view=category`; Sign-Up is a local bridge to the official form. Route and stylesheet checks pass. See the `docs/integrators-*` and `docs/signup-*` inventories and reviews.

Next, complete direct-route, refresh, back/forward, responsive, accessibility, and content checks across all built pages. The remaining route gaps are protected plugin downloads and two unverified query-string parent routes; the Shopify article body also remains unavailable.

## Content and route rules

- Inspect original pages before building them. Quote Pesapal wording exactly where it is retained.
- Do not invent API details, code examples, images, download URLs, or routes.
- Keep verified content separate from new interface labels or explanatory copy.
- Preserve original paths and query strings locally.
- Keep users in the local preview. For unbuilt pages, show a local â€œnot built yetâ€ page with a route back to the local homepage; do not send users to the original portal.
- Do not expose or copy credential values into project code or reports.
- Record blocked pages and other unknowns as unverified.
- Ground AI answers in verified Pesapal documentation; do not invent API behavior or examples.
- Make the assistant's answers link to local documentation routes and keep users in the local portal.
- Keep AI provider secrets out of frontend files, reports, and chat content.

## Review gates

For each module:

1. Inspect the original page and relevant links.
2. Record complete content, assets, navigation, and destinations.
3. Separate verified findings from unknowns.
4. Prepare the module layout and content map for review.
5. Implement only after the review direction is clear.
6. Verify routes and visible behavior; report anything that could not be tested.
7. Wait for human approval before starting the next module.

## Current open items

- Check every homepage navigation link and direct route in an actual browser, including back/forward and mobile menu behavior.
- Compare the homepage visually against the original.
- Resolve the React/Vite plan versus the current static implementation before expanding the project architecture.
- Verify the original behavior of the two query-string parent destinations and whether Introduction has a separate destination.

## World-informed product enhancements (proposals, not Pesapal source content)

Current payment-provider documentation commonly groups an integration path with API credentials, SDKs, webhooks, sample requests, API exploration, and testing resources. Adyen's public developer resource index is an example: [Adyen development resources](https://docs.adyen.com/development-resources/). Its testing guide recommends exercising the full integration in a test environment, including webhook delivery: [Adyen integration testing](https://docs.adyen.com/development-resources/testing).

For this rebuild, consider these in order, only after the relevant Pesapal sources are verified:

1. A practical "Start here" route linking the integration guide, API 3.0, Postman collection, and sandbox.
2. Search across locally rebuilt documentation.
3. Clear API status labels and a migration path from deprecated API 2.0 to API 3.0.
4. AI answers with citations to the exact local documentation pages used.
5. Later, interactive API exploration or webhook testing only if Pesapal provides verified schemas, environments, and safe test behavior.

These are product suggestions based on external documentation patterns, not features or promises attributed to Pesapal. Keep this proposal list separate from the verified content inventory. The original portal currently names API 3.0 as its new API, describes API 2.0 as deprecated, and exposes a Postman collection and sandbox/live base URLs in the API 3.0 reference. Verify technical details against current Pesapal sources before expanding AI guidance or publishing new integration instructions.



## Homepage AI setup and limits

- Configure `OPENAI_API_KEY` in the environment of the local Python server. Do not place it in `.env` unless local secret-file handling is deliberately added and secured.
- Optional model override: `OPENAI_MODEL`; default is `gpt-6.2-astra`.
- Restart `python server.py` after setting environment values, then reopen `http://localhost:8000/`.
- Until the key exists, the widget is disabled and clearly reports that the backend is not configured.
- Current grounding covers only the verified homepage inventory. It does not yet contain API technical pages.
- Before any production deployment, add authentication or abuse protection, rate limiting, monitoring, and deployment secret management; this localhost-only preview is not production-ready.
- No live API request has been made; an OpenAI key must be configured before an end-to-end answer can be exercised.
