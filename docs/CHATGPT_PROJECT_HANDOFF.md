# Pesapal Developer Portal Project Handoff

Use this file to brief ChatGPT when continuing work on this project.

## Project objective

Rebuild the Pesapal Developer Portal, starting with **Module 01: Homepage**. Modernise the presentation while preserving verified Pesapal wording, navigation labels, URL paths, query strings, and destinations.

The product direction includes a real AI Developer Assistant on the homepage and rebuilt documentation pages. The homepage and Integration page each use the verified inventory for that page. The assistant must link to local pages, say when its source is insufficient, and never present a mock response as functional AI.

## Read these project files first

- `docs/PORTAL_MASTERPLAN.md` â€” overall scope, module sequence, route map, review gates, and open decisions.
- `README.md` â€” how to run the local preview and how page files are organized.
- `docs/homepage-content-inventory.md` â€” first-pass homepage content and navigation inventory.
- `docs/integration-page-inventory.md` â€” verified original `/integration` page text, route links, image URLs, and items the inspection tool could not verify.
- `docs/api3-content-inventory.md` â€” verified API 3.0 route map, endpoint fields, examples, access restrictions, and source inconsistencies. Credential values are intentionally excluded.
- `docs/pos-content-inventory.md` and `docs/pos-parity-review.md` - POS API Reference source and parity.
- `docs/pos-wireless-content-inventory.md` and `docs/pos-wireless-parity-review.md` - Wireless Connection source and parity.
- `docs/api3-parity-review.md` â€” content comparison and local checks for API Reference, Authentication, RegisterIPNURL, GetIPNList, SubmitOrderRequest, GetTransactionStatus, RecurringPayments, RefundRequest, OrderCancellation, and AdditionalEndpoints.
- `docs/samples-downloads-content-inventory.md` and `docs/samples-downloads-parity-review.md` - Module 06 resources and source comparisons.
- `docs/api2-content-inventory.md` â€” inspected API 2.0 XML source pages, verified legacy content, links, samples, and unavailable files. No credentials are copied.
- `docs/ROUTING_FIX_REPORT.md` â€” confirmed cause of the routing 404s, implemented fix, and verification results.
- `docs/PORTAL_PARITY_AUDIT.md` - current live-versus-local route and content comparison, including incomplete modules and known gaps.

## Current implementation

- The homepage is implemented in `index.html`, with shared styles and interactions in `styles.css` and `app.js`.
- The Integration page has its own `pages/integration/index.html` and `pages/integration/page.css`; `server.py` maps `/integration` to this page file.
- POS API Reference, Wireless Connection, and Wired Connection each have a folder under `pages/pos/` with their own HTML and page stylesheet. The Samples & Downloads resource index is in `pages/samples-downloads/`. `server.py` maps these four routes locally; inventories and parity reviews are recorded in `docs/pos-*.md` and the `samples-downloads` docs.
- Every API 3.0 route has its own `pages/api3/<endpoint>/index.html` file; `pages/api3/api3.css` holds shared API styles, and page-specific layout changes stay in that route's folder. API Reference, Authentication, RegisterIPNURL, GetIPNList, SubmitOrderRequest, GetTransactionStatus, RecurringPayments, RefundRequest, OrderCancellation, and AdditionalEndpoints each now have their own `page.css`.
- RegisterIPNURL has a local Sandbox/Live form near the top of the page, with a hero jump link. It calls Pesapal's token and IPN registration APIs through `server.py`. Credentials are held only for the request, not logged or stored; successful responses show the IPN ID needed by SubmitOrderRequest. The original online forms are recorded in `docs/api3-content-inventory.md`.
- Authentication has a Sandbox-only token quick test. It loads the first official sandbox credential pair only when requested, requests a Sandbox bearer token through the local backend, displays its expiry, and clears credential inputs after the request. Live merchant credentials are not accepted by this tool.
- RecurringPayments has dedicated page styles, preserved source diagrams, Pesapal-branded display copies with sample name/email updated at the user's request, and a local compass flow preview route.
- SubmitOrderRequest has a Sandbox playground near the top of the page. It loads a Sandbox token, retrieves the test account's registered IPNs, prefills a demo request with a dynamically generated unique order ID and listed notification ID, then sends only to Pesapal Sandbox on button press. It displays the response and a validated Sandbox checkout link; no live credentials are used.
- Shared assistant markup is in `components/assistant-widget.html`; its backend selects verified source sections by local route.
- `server.py` serves the project locally, maps built routes to page files, renders local pending pages for unbuilt routes, and provides `/api/status` and `/api/chat` for page-grounded assistants.
- Start the preview from the project root with `python server.py`, then open `http://localhost:8000/`.
- The project uses plain HTML, CSS, JavaScript, and Python. It has no React application, package manifest, or routing library.
- Required nested route requests now receive a server-rendered local pending page instead of a static-server 404. Credential values are not copied into the project.
- The 29 required routes returned local HTTP 200 on direct and repeated GET requests. The sandbox path shows a local pending notice.
- Browser-level link clicks, refresh, back/forward, and full keyboard review still need review. Corrected 390-pixel mobile captures of POS, Samples, Official Extensions, and Forum pages fit their viewport.
- The `/integration` route is now a built local page based on its verified inventory. Five diagram slots are marked unavailable because the original image files could not be accessed by the inspection tool.
- API 3.0 overview and endpoint routes are built as dedicated local page files. The restricted Additional API3 page only shows the source access notice. The Authentication page and direct local `/api3-demo-keys.txt` route reveal the official sandbox text inline on request through a fixed server-side fetch. Credential values are not stored or cached in the project. Sandbox token and order endpoints are `/api/request-sandbox-token`, `/api/sandbox-ipn-list`, and `/api/submit-sandbox-order`; they target Pesapal Sandbox only.
- API 2.0 source inspection is recorded and all six API 2.0 route pages now have local pages.
- API3 coverage is complete. All three POS pages and the Module 06 Samples & Downloads index are built. The Samples page preserves original downloads as direct Pesapal resource links; the other five API 2.0 pages now have source-informed local summaries. The local preview uses `http://localhost:8000/` when the server is running. Corrected 390-pixel emulation confirms POS and Samples content fits; the in-page navigation scrolls by design.
- The original Introduction menu item resolves to the homepage, so no separate Introduction page has been established.
- This is local development only. Nothing has been deployed to production or published.

## Access and permission boundaries

- The project files are in the user's local project folder. Continue by opening this folder in Codex/ChatGPT or by uploading this handoff file into a new conversation.
- The preview is local to this computer. The port 8000 process is an older server; the current `server.py` preview is available at `http://localhost:8001/` because `PORT=8001` was set for this session.
- No special permission is needed for local edits in this project, reading the supplied project files, checking the public original site, or running local route checks.
- Ask before publishing/deploying to production, pushing changes to a remote repository, changing external systems, or handling secrets. The user selected OpenAI API with a backend; billable API use stays disabled until the user configures their key locally.
- Never request or place provider credentials in frontend files, project documents, or chat.
- Ask before replacing the existing static implementation with React/Vite; the supplied summary requests that stack, but the current project does not contain it.
- Continue through the module sequence under the user's direction. Keep each page in its own `pages/<route-name>/` folder and keep each inventory's verified content separate from proposed interface enhancements.

## Working rules

1. Work through the homepage and subsequent modules in the sequence recorded in `docs/PORTAL_MASTERPLAN.md`.
2. Keep navigation on the local preview. Do not redirect users to the original Pesapal portal.
3. Preserve original route paths and query strings locally.
4. For destinations not yet rebuilt, show a local page that says the content is pending. Do not send visitors to the original site from that page.
5. Before adding original page content, inspect the live Pesapal source and record the exact wording, headings, links, and routes. Use verified content only.
6. Do not invent or paraphrase technical documentation, API details, examples, or credentials. Mark unavailable material as unverified or pending.
7. Do not copy sandbox credential values into project files or reports. The Authentication page and local credentials route fetch and display Pesapal's hosted file only after a user requests it; do not store or cache the values.
8. Keep `docs/homepage-content-inventory.md` and `docs/ROUTING_FIX_REPORT.md` current when verified findings or implementation behavior changes.
9. Preserve the existing homepage while making focused changes. Explain what changed and what was actually verified.

## Current next step

The POS, Samples & Downloads, Official Extensions documentation, read-only Forum pages, Recommended Integrators, and Sign-Up bridge are implemented. Corrected mobile emulation shows POS and Samples fit the viewport. Review Forum and Integrators pages, then complete final route and browser checks. The Official Extensions listing has four verified local setup guides; Shopify remains unverified and Download Plugins remains pending because the source is protected. Sign-Up registration remains on Pesapal. All API 2.0 page summaries are now built locally. Keep credential values out of project files.

## Prompt to continue in ChatGPT

> Continue the Pesapal Developer Portal rebuild. Read `README.md`, the handoff, `docs/PORTAL_MASTERPLAN.md`, relevant module inventories, and `docs/ROUTING_FIX_REPORT.md` first. Keep local navigation and original routes. Use a separate `pages/<route-name>/` folder for every page. Do not invent unavailable content or copy sandbox credential values. The Homepage, Integration guide, and API3 pages are built. All three POS pages now have local implementations and source inventories. POS, Samples & Downloads, accessible Official Extensions documentation, read-only Forum pages, and Recommended Integrators are implemented. Corrected mobile emulation shows the pages fit. Review Forum and Integrators pages, then complete final route and browser checks. All six API 2.0 route pages have local source-informed implementations. Shopify guide contents and protected plugin downloads remain unverified.




