# API 3.0 Parity Review — Pages Reached So Far

**Review date:** 11 December 2026  
**Scope:** API Reference, Authentication, RegisterIPNURL, GetIPNList, SubmitOrderRequest, GetTransactionStatus, RecurringPayments, RefundRequest, OrderCancellation, and AdditionalEndpoints. API 2.0 is deferred.
**Source:** The corresponding pages on [developer.pesapal.com](https://developer.pesapal.com/).

## Summary

The first three API 3.0 pages retain the source's API facts, endpoint URLs, parameters, examples, and page-to-page navigation. Their layouts have been modernized. The Authentication sample token remains redacted in the local page. RegisterIPNURL has an added local registration form that calls the documented Pesapal authentication and IPN registration APIs; it clears submitted credentials after each attempt and shows the returned IPN ID on success. Pesapal's original hosted forms remain available in a collapsed section.

GetIPNList has now been compared with the source and given a dedicated layout and stylesheet. The endpoint URLs, Bearer token requirement, no-body request, response fields, sample array, and previous/next routes are represented in the local page.

SubmitOrderRequest has now been compared with the source and given a dedicated layout and stylesheet. Its request fields, address object, response details, callback/IPN parameters and examples, and payment status follow-up are present locally.

GetTransactionStatus has now been compared with the source and given a dedicated layout and stylesheet. Its GET endpoints, query parameter, response fields and status mapping, complete sample response, and post-payment guidance are represented locally.

RecurringPayments has been compared with the source and given a dedicated layout and stylesheet. Both request examples, the full subscription object, recurring IPN and response details, and source frequency discrepancy are retained. Both original diagrams remain in the project, with Pesapal-branded display copies shown locally (sample name/email adjusted at the user's request). A local compass flow preview links the order request, customer opt-in, scheduled subscription, and recurring IPN steps.

RefundRequest has now been compared against Pesapal's official indexed page content and given a dedicated layout and stylesheet. Refund conditions, Sandbox/Live URLs, Bearer token and JSON headers, required body fields, request/response examples, finance processing, merchant approval, and confirmation-code guidance are represented locally. The source's `Float`/quoted-string amount difference and `error`/`status` response-name difference are both called out and retained. Direct access to the official page returned a Cloudflare verification screen during this pass, so the comparison used the official Pesapal search-indexed page content and the existing project inventory.

OrderCancellation has now been compared against Pesapal's official indexed page content and given a dedicated layout and stylesheet. The three cancellation constraints, Sandbox/Live endpoints, Bearer token and JSON headers, required `order_tracking_id` (`Guid`), request and response examples, status meanings, and SubmitOrderRequest tracking-ID guidance are represented locally. The source's placeholder x characters despite the Guid type, and its `status` response row with type `message`, are preserved and annotated. The official result was indexed from Pesapal's own developer site.

AdditionalEndpoints has now been compared directly with Pesapal's public access page and given a dedicated layout and stylesheet. The local version preserves the Query API overview, restricted-access notice, verified `/forum` login destination, and `/sign-up` registration route. It notes that the protected contact email could not be read and does not invent it. No restricted endpoint specifications or examples are added.

## Page comparison

### API Reference

Source: [Pesapal API Reference](https://developer.pesapal.com/how-to-integrate/e-commerce/api-30-json/api-reference).

- Preserved the `Pesapal API 3.0` heading and source introduction about REST, GET/POST, JSON requests/responses, and sample code.
- Preserved the Postman collection URL, both Sandbox and Live base URLs, the Error Object explanation, and the `error.type`, `error.code`, and `error.message` sample shape.
- Preserved the Next link to Authentication, article-help prompt, and footer links.
- Added layout labels and cards for REST/JSON, environment URLs, and the error response. These are presentation elements; the endpoint values remain the source values.

### Authentication

Source: [Pesapal Authentication](https://developer.pesapal.com/how-to-integrate/e-commerce/api-30-json/authentication).

- Preserved the POST authentication description, maximum five-minute token lifetime, Bearer Token use, Sandbox/Live token endpoints, header requirements, request fields, sample request, response fields, sample expiry date, response status, and message.
- The source's sample token is redacted in the local sample. The official sandbox test resource is revealed inline only when requested and is not written to project files.
- Added a Sandbox-only token quick test. It fetches the official sandbox credential file on request, prefills the first published credential pair, sends it to Pesapal's Sandbox token endpoint through the local backend, shows the returned token and expiry, and clears the credential inputs after the request. It does not accept live credentials or store the token.
- The live business-account link and Previous/Next routes are retained.
- A comparison found that the local HTTP-header table used different column labels than the source. It now uses `Parameter`, `Required`, and `Description`, with the source descriptions.

### RegisterIPNURL

Source: [Pesapal RegisterIPNURL](https://developer.pesapal.com/how-to-integrate/e-commerce/api-30-json/registeripnurl).

- Preserved the source explanation of IPN, its four listed notification scenarios, public URL requirement, Pesapal-domain allowlisting note, variable-IP warning, requirement to register before order submission, and use of the returned ID as `notification_id`.
- Preserved Sandbox/Live registration endpoints, Bearer-token requirement, JSON headers, request fields, GET/POST choices, request sample, response fields, sample response, and navigation.
- Preserved the source table's `ipn_status_decription` spelling and annotated that the sample uses `ipn_status_description`.
- Preserved Pesapal's original Sandbox and Live form links in a collapsed section. The primary local form uses the same Request Type, Consumer Key, Consumer Secret, and IPN URL inputs, then calls the documented token and registration endpoints through the local backend.
- The primary registration form now appears directly below the IPN overview, and the hero includes a jump link to it.
- No registration was submitted as part of this parity review. The user reported that registration had worked before; this review did not repeat a registration.

### GetIPNList

Source: [Pesapal Get Registered IPNs Endpoint](https://developer.pesapal.com/how-to-integrate/e-commerce/api-30-json/getregisteredipn).

- Preserved the source heading and description, Sandbox and Live endpoint URLs, Bearer token note, and `No payload is required` request detail.
- Preserved the response fields and source descriptions, including the source's `with send` and `liked` wording and its blank description for `error`.
- Preserved the source's two-record response example and Previous/Next routes.
- Added a route-scoped visual layout for the endpoint cards, auth/request summary, response field table, and sample response. These are presentation changes; no API behavior was added.

### SubmitOrderRequest

Source: [Pesapal SubmitOrderRequest](https://developer.pesapal.com/how-to-integrate/e-commerce/api-30-json/submitorderrequest).

- Preserved the source overview, Sandbox/Live endpoints, Bearer token instruction, and required JSON headers.
- Preserved all request parameters and their types, required status, constraints, and descriptions, including the unique merchant reference character limit, redirect modes, callback/cancellation URLs, IPN `notification_id`, branch, and billing address.
- Preserved all Customer Address Object fields and the source's conditional phone/email requirements, country code link, and length constraints.
- Preserved the request example, with the source email address redacted in the local copy. The source types `postal_code` as Integer but supplies an empty string in its example; a note calls out this source inconsistency.
- Preserved the response parameter table and response example. The source table lists `message`, while its sample contains `status`; the local page flags this mismatch and retains the source sample.
- Preserved the redirect/iframe payment guidance, callback parameter table and URL, IPN method guidance, IPN parameter table, sample GET URL, sample POST body, and instruction to call GetTransactionStatus because callbacks/IPNs do not contain payment status.
- Added a page-scoped presentation: endpoint cards, numbered sections, request flow, responsive field tables, code samples, and clear links to Authentication, RegisterIPNURL, and GetTransactionStatus.
- Added a Sandbox-only request playground near the top. It loads official demo credentials on request, gets a Sandbox token, loads registered IPNs for that account, pre-fills a sample body with a valid listed notification ID, and sends the request to the fixed Pesapal Sandbox endpoint. The backend verifies the notification ID, does not accept live credentials, does not store tokens, and returns the response with a Sandbox checkout link when provided. A real order was not submitted during this review.

### GetTransactionStatus

Source: [Pesapal GetTransactionStatus](https://developer.pesapal.com/how-to-integrate/e-commerce/api-30-json/gettransactionstatus).

- Preserved the source introduction, Sandbox/Live query URLs, `OrderTrackingId` callback/IPN origin, Bearer Token note, required JSON headers, and required `orderTrackingId` query parameter.
- Preserved every response parameter and description, all four numeric status mappings, and the complete source sample response.
- The sample contains `payment_status_code`, which is absent from the source's response-parameter table. This is called out in the local page while retaining the source sample.
- Preserved the What Next payment storage/service instructions, IPN JSON response example and status meaning, callback-page instruction, and previous/next navigation.
- Added a route-scoped layout for endpoint cards, request flow, status-code display, response table, source discrepancy note, and code samples.

### RecurringPayments

Source: [Pesapal Recurring / Subscription Based Payments](https://developer.pesapal.com/how-to-integrate/e-commerce/api-30-json/recurringpayments).

- Preserved the source definitions, five benefits, `account_number` explanation/table, both request samples, customer enrollment flow, tokenization text, and subscription-management details.
- Preserved the `subscription_details` parameter and `start_date`, `end_date`, and `frequency` descriptions, plus the source's requirement that customers accept enrollment on the iframe.
- Preserved the source mismatch: the iframe section lists quarterly, while the `frequency` field list omits it. The local page calls out both values without changing them.
- Preserved cancellation, card support, recurring IPN details and sample URL, extra `subscription_transaction_info` fields/sample, What Next guidance, IPN response example, and source warning.
- The two image links are reachable. Added local copies in `pages/api3/recurringpayments/assets/` and embedded both diagrams in the page.
- Added page-scoped visual sections for benefits, request samples, data tables, diagrams, IPN details, and the warning. The diagrams and sample payment data remain attributed to the Pesapal source page.

## Local checks performed

- Direct GET returned HTTP 200 for the seven reviewed pages, their page-specific stylesheets, both RecurringPayments diagrams, the shared `app.js`, and the next route, RefundRequest.
- Source-value checks confirmed the Postman URL, Sandbox/Live base URLs, authentication endpoints, IPN endpoints, and original online-form destinations in the local files.
- `node --check app.js` and `python -m py_compile server.py` completed without syntax errors. Generated `__pycache__` files were removed.
- An invalid registration request was rejected locally with HTTP 400 before any Pesapal API request.
- The local credential-display endpoint was checked in the preceding work; credential values were not printed or written to this report.

- RefundRequest local route and page stylesheet returned HTTP 200; local copy controls, source discrepancy notes, navigation links, and required content markers were checked in the served HTML.
- OrderCancellation local route and page stylesheet returned HTTP 200; endpoint URLs, eligibility constraints, request/response samples, source annotations, and local links were checked in the served HTML.
- AdditionalEndpoints local route and page stylesheet returned HTTP 200; visible access notice, local login/sign-up destinations, and restricted-content boundary were checked in the served HTML.

## Not verified in this review

- Browser screenshot comparison, responsive appearance, mobile taps, keyboard behavior, and native form submission behavior were not inspected in a browser automation session.
- No real authentication or IPN registration request was sent during this review. The successful live behavior of the new backend form therefore still depends on a user-submitted Sandbox request.
- Source content beyond these ten API3 pages has not been compared in this checkpoint.

## Recommended checkpoint

Review the ten API3 routes, including the AdditionalEndpoints access page. API3 page content is now covered; keep API 2.0 deferred. After visual review, continue with Point of Sale API Reference or another approved non-API2 module.
