# Project Audit

**Review date:** 31 December 2026  
**Scope:** Repository structure, page coverage, API 3.0 request flows, Render configuration, and public-use readiness.

## What the project is today

This is a plain HTML, CSS, JavaScript, and Python portal rebuild. It has broad page coverage for the public Pesapal developer portal and a working set of API 3.0 tools. It is not a merchant checkout application: it has no merchant accounts, order database, payment callback/IPN receiver, or fulfillment logic.

The current Render service is a public preview. It can proxy requests to Pesapal, including Live API calls. That does not make the portal itself production-ready for accepting and reconciling customer payments.

## API 3.0 tool coverage

| Flow | Current tool state | Remaining gap |
| --- | --- | --- |
| Authentication | Sandbox and Live token request; token is kept in the browser tab until expiry | Real Live merchant credentials are required to verify Live behavior end to end |
| Register IPN | Interactive Sandbox and Live registration; returns and stores the selected environment's IPN ID in the browser tab | The portal does not host the receiver for that IPN URL |
| List IPNs | Used by the order preparation flow for either environment | The GetIPNList article has no standalone query form |
| Submit order | Sandbox and Live request path; Live send asks for confirmation | The user must supply a real callback URL and review amount/currency before Live submission |
| Get transaction status | Interactive Sandbox and Live status query; uses the latest order tracking ID from this tab | A merchant system still needs to persist tracking IDs and verify status in its own backend |
| Recurring payments | The order proxy now accepts the documented `account_number` and `subscription_details` fields | Recurring subscription behavior still needs a Sandbox payment walkthrough |
| Refund and cancellation | Documentation pages only | Add Sandbox-only interactive tools with stronger confirmation and validation before considering Live tools |
| IPN processing | Documentation only | No webhook receiver, acknowledgement, retry handling, idempotency, or transaction storage exists here |

## Highest-priority work before real customer payments

1. **Add a merchant callback and IPN service.** Accept Pesapal notifications, validate their parameters, query transaction status server to server, store state durably, respond with the required acknowledgement, and make repeated notifications safe. Do not fulfill based only on the browser redirect or notification payload.
2. **Add request limits.** Payload sizes and outbound timeouts are bounded, but API routes have no per-client rate limits. Add limits at Render's edge or in a shared limiter before wider public use.
3. **Keep Live tools clearly separated.** The order page already confirms before sending Live. Add the same careful confirmation, account/transaction details, and validation if Live refund or cancellation tools are introduced.
4. **Exercise every environment path.** Sandbox has public demo credentials and is suitable for end-to-end checking. Live paths need merchant-owned credentials and should be verified with a controlled account. Never put merchant secrets in screenshots, logs, or source control.
5. **Add repeatable checks.** There is no automated test suite or CI workflow. Add route and validation tests for `app.py`, then browser checks for same-tab token/IPN selection, expired-token handling, Sandbox order/status flow, and environment switching.

## Content and product gaps

- Five Integration diagrams and the Wireless Connection source diagram remain unavailable; the pages correctly disclose those placeholders.
- Protected plugin downloads and the unverified Shopify article remain incomplete.
- API 2.0 pages are historical summaries and redirect paths are retained for compatibility; new work should stay on API 3.0.
- GetIPNList is available as part of order preparation but not as a standalone tool.
- RefundRequest, OrderCancellation, and AdditionalEndpoints remain reference pages rather than interactive tools.
- The AI assistant is disabled until a provider secret is configured. If enabled, rate limiting, quota monitoring, and data handling need review.

## Maintenance notes

- Keep `README.md`, `docs/BACKEND_DEPLOYMENT_READINESS.md`, and this audit synchronized as tools change. The backend readiness file describes the Render service as a preview and calls out the missing webhook service and rate limits.
- Sandbox demo values in `server.py` are public test data, not merchant secrets. Compare them with Pesapal's official test-data resource when that resource changes.
- The browser keeps short-lived tokens, environment-specific IPN IDs, and the latest tracking ID in `sessionStorage`. This supports the same-tab walkthrough; it is not an order database or a cross-device store.
- Use a real merchant callback URL for production orders. The sample `myapplication.com` URL is documentation data and is not a working callback for this portal.

## Official references

- [Authentication](https://developer.pesapal.com/api/authentication/)
- [Register IPN URL](https://developer.pesapal.com/api/register-ipn/)
- [List IPN URLs](https://developer.pesapal.com/api/list-ipn/)
- [Submit order](https://developer.pesapal.com/api/submit-order/)
- [Get transaction status](https://developer.pesapal.com/api/transaction-status/)
- [Recurring payments](https://developer.pesapal.com/api/recurring/)
- [Refund](https://developer.pesapal.com/api/refund/)
- [Cancel order](https://developer.pesapal.com/api/cancel-order/)
- [Sandbox and test data](https://developer.pesapal.com/start/test-data/)
