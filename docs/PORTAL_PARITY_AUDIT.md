# Pesapal Developer Portal Parity Audit

**Audit date:** 13 December 2026 (Africa/Nairobi)
**Source of truth:** [developer.pesapal.com](https://developer.pesapal.com/)
**Purpose:** Compare the live portal navigation and publicly visible page content with this project's local pages, route mappings, and source inventories.

## Overall assessment

The rebuild has good source coverage for the homepage, Integration guide, API 3.0, POS, all six API 2.0 route surfaces, Samples & Downloads, Official Extensions documentation, read-only Forum pages, and Recommended Integrators. Remaining gaps include the protected Official Extensions download listing and the unavailable Shopify article body. Sign-Up uses a local information page with registration completed on Pesapal.

This audit compares the source pages and link destinations visible to the web inspection tool. It does not establish content behind account restrictions, reproduce live forum activity, or verify the blocked plugin-download listing. Desktop browser captures were reviewed. The first mobile captures were cropped because Edge used a 492-pixel CSS viewport for a 390-pixel screenshot. A corrected 390-pixel device emulation shows POS and Samples content fits; only the in-page navigation bars scroll horizontally by design.

## Route coverage

| Portal area | Live source finding | Local project status | Parity result |
| --- | --- | --- | --- |
| Homepage and global navigation | Developer Community landing page, resource links, sandbox, forum, API hierarchy, plugins, and footer | Built in `index.html`; content inventory in `docs/homepage-content-inventory.md` | Content and main destinations match the current public homepage. The original menu targets `/?Itemid=194` and `/?Itemid=286` remain unverifiable; local routes keep the query strings but show a pending page. |
| Introduction | Menu entry resolves to `/` in the observed navigation | Local link points to `/` | Match; no distinct Introduction page was established. |
| Integration | Five integration steps, API 3 reference link, five linked images | Built at `/integration`; inventory and page are present | Text and sequence match. Five image slots remain placeholders because image pixels could not be retrieved. [Live Integration page](https://developer.pesapal.com/integration) |
| API 3.0 JSON | Reference, Authentication, RegisterIPNURL, GetIPNList, SubmitOrderRequest, GetTransactionStatus, RecurringPayments, RefundRequest, OrderCancellation, AdditionalEndpoints | Ten local routes and page parity checkpoint | Source content, examples, routes, and known source inconsistencies are recorded in `docs/api3-content-inventory.md` and `docs/api3-parity-review.md`. The restricted AdditionalEndpoints page also has a public Query API overview locally; restricted details remain excluded. [Live API 3.0 reference](https://developer.pesapal.com/how-to-integrate/e-commerce/api-30-json/api-reference) |
| POS | API Reference, Wireless Connection, Wired Connection | All three local pages, inventories, and parity reviews now exist | Public text and examples match the source. Wired API details remain restricted. The Wired login link resolves to `/forum` and is now preserved locally. [Live POS API Reference](https://developer.pesapal.com/how-to-integrate/point-of-sale/api-reference), [Wireless Connection](https://developer.pesapal.com/how-to-integrate/point-of-sale/wireless-connection), [Wired Connection](https://developer.pesapal.com/how-to-integrate/point-of-sale/pos-wired-connection) |
| API 2.0 XML | API Reference, Samples & Downloads, Step By Step, IPN, PHP Sample, .Net Sample; API is marked deprecated | All six routes have local page surfaces. The five pages added in this pass summarize the verified legacy source; unavailable diagrams and binary download targets remain unavailable. | Resource labels and direct downloads match the source; historical assets are linked to Pesapal rather than copied. See `docs/api2-content-inventory.md` and `docs/samples-downloads-parity-review.md`. |
| Official Pesapal plugins | Documentation listing has five platform guides; Download Plugins is behind a verification interstitial. | Documentation listing and four verified setup guides are built. Shopify article body is unverified. Download Plugins remains local pending. | Source platform routes and the four accessible setup articles were inspected. No restricted downloads are invented or mirrored. See `docs/official-extensions-content-inventory.md`. [Plugin documentation](https://developer.pesapal.com/official-extensions/documentation), [Download Plugins](https://developer.pesapal.com/official-extensions) |
| Developer Forum | Live forum has Recent Topics, category index, login controls, current discussions, rules, help, and search | Read-only local pages for Recent Topics entry, categories, rules, help, and search guidance; live posts and controls remain on Pesapal. | Category descriptions and rules are represented. Current user-generated posts, login, search execution, posting, and counters are not replicated. [Recent Topics](https://developer.pesapal.com/forum), [Categories](https://developer.pesapal.com/forum/index), [Rules](https://developer.pesapal.com/forum/rules), [Help](https://developer.pesapal.com/forum/help), [Search](https://developer.pesapal.com/forum/search) |
| Recommended Integrators | The Web Links page lists Verviant Consulting Services and Pamoja Media, their descriptions, and external links. | Built at `/index.php?Itemid=159&id=10&option=com_weblinks&view=category`. | The source descriptions and verified link targets are preserved. Display/input controls are not simulated; inconsistent legacy link labels are recorded. See `docs/integrators-content-inventory.md`. [Web Links destination](https://developer.pesapal.com/index.php?Itemid=159&id=10&option=com_weblinks&view=category) |
| Sign-Up | User Registration form with six required fields | Local `/sign-up` summarizes the fields and links to the official form | No local collection or registration is simulated. [Sign-Up source](https://developer.pesapal.com/sign-up) |
| Sandbox credentials | Source serves a plain-text credential resource | Local route fetches Pesapal's resource only when a user requests it; values are not copied into project files | Deliberate handling difference; source values must not be copied into this report or project. [Credential resource](https://developer.pesapal.com/api3-demo-keys.txt) |
| Recurring Payments flow preview | No separate source route; this is a local companion visualization | Local-only route | Clearly an addition, not original Pesapal content. |


## Coverage estimate

This is a **route-surface estimate**, not a claim that all source behavior and assets match. The denominator is 38 distinct public destinations in the audited scope: homepage/Introduction (one shared route), Integration (1), API 3.0 (10), POS (3), API 2.0 (6), Official Extensions (7), Forum (5), Recommended Integrators (1), Sign-Up (1), sandbox resource (1), and the two unresolved query-string menu parents (2). A local source-informed page, static guide, or explicit bridge exists for 35 of those destinations: **35/38 = 92% represented locally**. The remaining **3/38 = 8%** lack local content: the protected plugin download listing and two unverified query-string parent pages.

| Area | Local source-page coverage | Caveat |
| --- | ---: | --- |
| Homepage / Introduction | 1/1 (100%) | Introduction shares the homepage route. |
| Integration | 1/1 (100%) | Five diagram images are placeholders. |
| API 3.0 | 10/10 (100%) | AdditionalEndpoints restricted details are not reproduced. |
| POS | 3/3 (100%) | Wired details are restricted; Wireless illustration is unavailable. |
| API 2.0 | 6/6 (100%) | Local summaries cover the five legacy pages; unavailable diagrams and binary download targets are not reproduced. |
| Official Extensions | 6/7 (86%) have a local page surface; 5/7 (71%) have source-verified details | Shopify has an unavailable-content notice; protected downloads remain pending. |
| Forum | 5/5 (100%) have read-only local pages | Live topics, authentication, search, posting, and statistics remain on Pesapal. |
| Recommended Integrators | 1/1 (100%) | Display/input controls are not simulated; legacy outbound links remain external. |
| Sign-Up | 1/1 (100%) | Local field summary links to Pesapal for actual registration. |
| Sandbox resource | 1/1 (100%) | Fetch-on-request; values are not stored locally. |
| E-commerce / API 2.0 menu parents | 0/2 (0%) | Original query-string parent behavior could not be verified. |

A separate **all-details fidelity percentage is not yet measured**. It would need a weighted item-by-item score for wording, examples, assets, links, and live behavior. The route percentage overstates completeness if read as functional parity: several local pages are read-only bridges or omit source material that is restricted, dynamic, or unavailable.

## Detailed findings

### Content confirmed in the rebuilt pages

- Homepage wording, deprecated API 2.0 label, resource links, forum and sandbox copy, and footer are represented in the homepage page and inventory.
- Integration steps and source text match. The five source diagrams remain visibly unavailable rather than reconstructed from assumptions.
- API 3.0 endpoints retain source request/response details and annotate source inconsistencies. The public AdditionalEndpoints description about querying transactions by number or email is present locally before the access restriction; restricted details are not inferred.
- POS Wireless retains its notification headers, ten parameters, request/acknowledgment examples, verification endpoint, APIKey header, and response example.
- POS Wired retains the public overview and restricted-access notice. No hidden API fields or assets have been added.
- Sandbox credential values are not duplicated into local documentation or this report.

### Known parity gaps or review limits

1. **Unbuilt or source-limited destinations:** Official Extensions downloads remain protected, the Shopify article body is unverified, and two query-string parent routes remain unresolved. Forum interactive behavior and Sign-Up submission remain on the original service.
2. **Forum coverage:** read-only local routes now show the category directory and rules. Current discussions, authentication, search execution, and posting remain on Pesapal's live forum.
3. **Unavailable images:** five Integration diagrams and the Wireless Connection source diagram have placeholders because the source image pixels were unavailable to the inspection tool.
4. **Restricted/blocked content:** Wired API details, Additional API3 details, protected contact emails, and the Official Extensions download listing cannot be fully inspected publicly.
5. **Query-string menu parents:** `/?Itemid=194` and `/?Itemid=286` cannot be opened by the web inspection tool. Their destinations are retained locally, but their source behavior is unverified.
6. **Browser verification:** Headless Edge desktop and corrected 390-pixel mobile captures were obtained for POS, Samples & Downloads, Official Extensions, and Forum pages. Desktop layouts looked sound. Corrected 390-pixel device emulation shows POS and Samples content fits the viewport; sidebar navigation scrolls horizontally by design. Keyboard use, native browser history, and menu behavior still need browser interaction checks.

## Source checks performed

The live homepage, API 3.0 reference, POS API Reference, Samples & Downloads page and its linked resources, six API 2.0 routes, plugin documentation listing and accessible Prestashop, WooCommerce, Magento, and WHMCS guides, protected plugin-download route, Forum index, Recommended Integrators page, Sign-Up page, and sandbox credential resource were opened or rechecked on 13 December 2026, or had a recent live capture available. Forum activity and external partner links are dynamic; recheck them before any future update.

Existing detailed inventories and parity notes remain the record for individual fields and examples:

- Homepage: `docs/homepage-content-inventory.md`
- Integration: `docs/integration-page-inventory.md`
- API 3.0: `docs/api3-content-inventory.md`, `docs/api3-parity-review.md`
- API 2.0: `docs/api2-content-inventory.md`; local page files are under `pages/api2/`
- Samples & Downloads: `docs/samples-downloads-content-inventory.md`, `docs/samples-downloads-parity-review.md`
- Official Extensions: `docs/official-extensions-content-inventory.md`, `docs/official-extensions-parity-review.md`
- Forum: `docs/forum-content-inventory.md`, `docs/forum-parity-review.md`
- Recommended Integrators: `docs/integrators-content-inventory.md`, `docs/integrators-parity-review.md`
- Sign-Up: `docs/signup-content-inventory.md`, `docs/signup-parity-review.md`
- POS: `docs/pos-content-inventory.md`, `docs/pos-parity-review.md`, `docs/pos-wireless-content-inventory.md`, `docs/pos-wireless-parity-review.md`, `docs/pos-wired-content-inventory.md`, `docs/pos-wired-parity-review.md`

## Recommended order after this comparison

1. POS, Samples, Forum, Integrators, and Sign-Up have corrected 390-pixel mobile captures; content fits, with horizontal scrolling limited to POS/Samples navigation.
2. The five remaining API 2.0 routes now have local pages based on the source inventory. Include these pages in the next browser and mobile review.
3. Remaining route-surface gaps are the protected plugin download listing and two unverified query-string parent pages. Public deployment depends on selecting a host and domain.
