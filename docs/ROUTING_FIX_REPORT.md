# Homepage Routing Fix Report

> Historical routing report: its original route table records an earlier stage of the rebuild. For current route coverage and remaining gaps, use `docs/PORTAL_PARITY_AUDIT.md` and `PAGE_FILES` in `server.py`.

> **Historical snapshot:** This report documents the original routing repair. Its route table and ?pending? labels describe the state immediately after that repair, not the current build. Current module/page status is tracked in `PORTAL_MASTERPLAN.md` and `CHATGPT_PROJECT_HANDOFF.md`.

## Current implementation addendum (10 December 2026)

- `/integration` now serves `pages/integration/index.html`.
- All ten API 3.0 routes listed in the masterplan now serve their page files under `pages/api3/`.
- API 2.0 XML source inspection is complete and recorded in `api2-content-inventory.md`; its six local pages remain pending implementation and approval.
- The Authentication page and `/api3-demo-keys.txt` route now reveal sandbox credentials inline on request through the local backend. The backend fetches Pesapal's fixed public text resource, returns it with no-store caching, and writes no credential values to project files.
- The preview process was started from `server.py` and `http://localhost:8000/` returned HTTP 200 during this session.
- Browser-level appearance and interactions have not been reviewed in this session.

## 1. Actual root cause of the 404 errors

The project is a static HTML, CSS, and JavaScript homepage. It has no `package.json`, React application, or routing library. Port 8000 was served by Python 3.15's built-in `python -m http.server`, which serves files from disk and returns 404 when a requested path does not correspond to a file. The project had `index.html` at `/`, but no files or server fallback for paths such as `/integration`, `/forum`, or `/how-to-integrate/...`.

The reported error was therefore reproduced on nested paths. During this audit, `/` returned HTTP 200 while `/integration`, `/forum`, and `/api3-demo-keys.txt` returned HTTP 404 on the original static server. The root path itself did not return 404 during this check.

## 2. Files inspected

- `index.html`
- `styles.css`
- `app.js`
- `docs/homepage-content-inventory.md`
- Project directory listing; no `package.json` or existing router configuration was present
- Process listening on port 8000: Python 3.15.2, running the standard static HTTP server

The original portal was checked at [developer.pesapal.com](https://developer.pesapal.com/), including its homepage navigation, the integration and forum pages, POS and API pages, plugin documentation, the integrators destination, and the sandbox credentials endpoint.

## 3. Files changed

- `server.py` â€” added a small development server with page-route fallback
- `app.js` — retains the responsive navigation toggle and closes the mobile menu after link selection
- `index.html` — aligned navigation order and route destinations with the source, removed fake feedback links and unverified logo/marketing claims, and used original labels for resource links
- `styles.css` â€” added styling for the temporary route fallback and menu parent links
- `docs/homepage-content-inventory.md` â€” corrected the `API` destination and separated it from the `E-commerce` parent query-string route

No framework or routing package was added.

## 4. Fixes implemented

- `server.py` serves a local pending page for unbuilt page paths, preserving each requested pathname and query string in the browser.
- The server renders a local pending page for unbuilt routes. It names the destination, displays the local path and query string, and offers a link back to the local homepage. It does not link to the original Pesapal portal.
- Existing static files such as CSS and JavaScript are still served as files. Missing assets continue to return 404 rather than receiving a route fallback page.
- `/api3-demo-keys.txt` remains a local route and shows a pending notice. Credential values are not copied into the project.
- Homepage links use their source paths. The homepage forum link points to `/forum/index`; the main navigation Forum link points to `/forum`.
- The `E-commerce` and `API 2.0 - XML` menu entries retain `/?Itemid=194` and `/?Itemid=286`, respectively.
- The server provides normal full-page navigation; the browser URL remains the requested original path. The browser's native history behavior is therefore retained by the implementation, but browser history controls were not exercised in this environment.

## 5. Correct command to start the project

From the project root, run:

```powershell
python server.py
```

Then open [http://localhost:8000/](http://localhost:8000/). This replaces the basic static server command because `server.py` contains the route fallback.

## 6. Original-versus-local route verification

The original site's navigation and links expose these destinations. For local destinations that have not been rebuilt, the local route now serves a pending view without sending visitors to the original portal.

| Original label or destination | Original path | Local result |
|---|---|---|
| Developer | `/` | Homepage |
| Introduction | `/` | Homepage |
| Integration | `/integration` | Local pending page |
| Main Forum navigation | `/forum` | Local pending page |
| Homepage forum link | `/forum/index` | Local pending page |
| API | `/how-to-integrate/e-commerce/api-20-xml/api-reference` | Local pending page |
| E-commerce parent | `/?Itemid=194` | Query string preserved; local pending page |
| API 2.0 - XML parent | `/?Itemid=286` | Query string preserved; local pending page |
| Integrators | `/index.php?Itemid=159&id=10&option=com_weblinks&view=category` | Local pending page |
| Sandbox/test credentials | `/api3-demo-keys.txt` | Local pending page; no credential values copied |
| POS API Reference | `/how-to-integrate/point-of-sale/api-reference` | Built local page in `pages/pos/api-reference/` |
| POS Wireless Connection | `/how-to-integrate/point-of-sale/wireless-connection` | Built local page in `pages/pos/wireless-connection/` |
| POS Wired Connection | `/how-to-integrate/point-of-sale/pos-wired-connection` | Local pending page |
| API 3.0 JSON Reference | `/how-to-integrate/e-commerce/api-30-json/api-reference` | Local pending page |
| API 3.0 Authentication | `/how-to-integrate/e-commerce/api-30-json/authentication` | Local pending page |
| API 3.0 RegisterIPNURL | `/how-to-integrate/e-commerce/api-30-json/registeripnurl` | Local pending page |
| API 3.0 GetIPNList | `/how-to-integrate/e-commerce/api-30-json/getregisteredipn` | Local pending page |
| API 3.0 SubmitOrderRequest | `/how-to-integrate/e-commerce/api-30-json/submitorderrequest` | Local pending page |
| API 3.0 GetTransactionStatus | `/how-to-integrate/e-commerce/api-30-json/gettransactionstatus` | Local pending page |
| API 3.0 RecurringPayments | `/how-to-integrate/e-commerce/api-30-json/recurringpayments` | Local pending page |
| API 3.0 RefundRequest | `/how-to-integrate/e-commerce/api-30-json/refund-request` | Local pending page |
| API 3.0 OrderCancellation | `/how-to-integrate/e-commerce/api-30-json/order-cancellation-api` | Local pending page |
| API 3.0 AdditionalEndpoints | `/how-to-integrate/e-commerce/api-30-json/additional-api3-endpoints` | Local pending page |
| API 2.0 Samples & Downloads | `/how-to-integrate/e-commerce/api-20-xml/samples-downloads` | Local pending page |
| API 2.0 API Reference | `/how-to-integrate/e-commerce/api-20-xml/api-reference` | Local pending page |
| API 2.0 Step By Step | `/how-to-integrate/e-commerce/api-20-xml/step-by-step` | Local pending page |
| API 2.0 IPN | `/how-to-integrate/e-commerce/api-20-xml/ipn` | Local pending page |
| API 2.0 PHP Sample | `/how-to-integrate/e-commerce/api-20-xml/php-sample` | Local pending page |
| API 2.0 .Net Sample | `/how-to-integrate/e-commerce/api-20-xml/net-sample` | Local pending page |
| Official Pesapal plugins | `/official-extensions` | Local pending page |
| Plugin documentation | `/official-extensions/documentation` | Local pending page |

The original query-string URLs `/?Itemid=194` and `/?Itemid=286` were visible as menu targets but could not be opened by the web inspection tool. Their original response behavior remains unverified; local pending pages preserve the exact path and query string without linking away. The integrators URL opened as the original â€œWeb Linksâ€ page. The API 3.0 samples link leads to [Pesapal-Ltd/sample_api3 on GitHub](https://github.com/Pesapal-Ltd/sample_api3).

## 7. Test results for every route

Direct HTTP GET was run twice per path to check direct access and the server response to a repeated request. Results:

| Path group | Result |
|---|---|
| `/`, `/integration`, `/forum`, `/forum/index` | HTTP 200 on both requests |
| All POS, API 3.0 JSON, API 2.0 XML, and plugin documentation paths listed above | HTTP 200 on both requests |
| `/?Itemid=194`, `/?Itemid=286`, and the integrators query-string path | HTTP 200 on both requests |
| `/api3-demo-keys.txt` | HTTP 200 on both requests; server-rendered local pending page |
| `/styles.css`, `/app.js` | HTTP 200 |

`node --check app.js` and `python -m py_compile server.py` completed without syntax errors.

A homepage source-content check found all 18 required phrases in `index.html`. All 28 unique root-relative links found in the homepage returned HTTP 200. The sandbox endpoint was checked for HTTP 200 and local pending text on both requests; credential values are not stored in the project.

Browser-level link clicks, screenshot-based visual review, browser refresh controls, back/forward buttons, and mobile menu interactions were **not verified** because no browser automation tool is available in this session. The 58 GET requests verify direct and repeat server responses, not those browser interactions.

## 8. Remaining issues or unverified destinations

- The original behavior of `/?Itemid=194` and `/?Itemid=286` could not be independently opened by the inspection tool. Local pending pages preserve the exact requested path and query string.
- Several original pages (including `/official-extensions`) show a browser verification interstitial to automated inspection. Their menu route labels and destinations are visible, but the current full page content could not be confirmed through that inspection.
- Pending pages are server-rendered and their content is present in direct HTTP responses. Browser-level visual rendering and interactive behavior were not tested.
- Browser interaction and history behavior still need a human check in the local preview.

## 9. Readiness assessment

The confirmed static-server 404 for nested routes is addressed by the new server command. Direct HTTP requests and repeat requests for all required route paths no longer return 404. Unbuilt pages remain on the local preview and show a pending notice; the sandbox route does not expose or redirect for credentials. Browser-level interaction checks remain for human review.

No Introduction, Integration, API, POS, Forum, or plugin documentation module was started.










