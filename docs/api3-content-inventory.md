# Module 03: Pesapal API 3.0 JSON Content Inventory

**Status:** Live inventory and local page implementation are complete for the reference and all listed endpoint routes. Source routes, endpoint fields, examples, navigation, restrictions, and inconsistencies are recorded below. Each route has a dedicated page file. Some source discrepancies remain visible in the inventory so they are not silently resolved.

**Primary source:** [Pesapal API 3.0 Reference](https://developer.pesapal.com/how-to-integrate/e-commerce/api-30-json/api-reference)
**Inspected:** 2026-12-10

## Route and page file map

Every page will have its own `pages/api3/<slug>/index.html`; common API documentation styling can live in `pages/api3/api3.css`.

| Page title / source heading | Original local route | Inventory status |
|---|---|---|
| Pesapal API 3.0 | `/how-to-integrate/e-commerce/api-30-json/api-reference` | Content accessible |
| Authentication Endpoint - `Post Request` | `/how-to-integrate/e-commerce/api-30-json/authentication` | Content accessible |
| IPN URL Registration Endpoint - `Post Request` | `/how-to-integrate/e-commerce/api-30-json/registeripnurl` | Content retrieved through indexed source; direct page request intermittently showed browser verification |
| Get Registered IPNs Endpoint - `Get Request` | `/how-to-integrate/e-commerce/api-30-json/getregisteredipn` | Content accessible |
| Submit Order Request Endpoint - `Post Request` | `/how-to-integrate/e-commerce/api-30-json/submitorderrequest` | Content accessible |
| Get Transaction Status Endpoint - `Get Request` | `/how-to-integrate/e-commerce/api-30-json/gettransactionstatus` | Content accessible |
| Recurring / Subscription Based Payments | `/how-to-integrate/e-commerce/api-30-json/recurringpayments` | Content accessible; two image URLs verified |
| Refund Request | `/how-to-integrate/e-commerce/api-30-json/refund-request` | Content accessible |
| Order Cancellation API | `/how-to-integrate/e-commerce/api-30-json/order-cancellation-api` | Content accessible |
| ADDITIONAL API3 Endpoints | `/how-to-integrate/e-commerce/api-30-json/additional-api3-endpoints` | Only access notice visible; detailed page is restricted |

## Shared API 3.0 navigation and page furniture

- Breadcrumb: `Home / API / E-commerce / API 3.0 - JSON /`.
- Shared site navigation and footer match the homepage and Integration page inventories.
- Each endpoint page shows previous/next links in the API 3.0 sequence, an `Is this article helpful?` prompt, Help & Contact, Terms & Conditions, Privacy Policy, Security, and the original 2009-2017 copyright line.
- The API 3.0 subsection in the shared navigation contains API Reference, Authentication, RegisterIPNURL, GetIPNList, SubmitOrderRequest, GetTransactionStatus, RecurringPayments, RefundRequest, OrderCancellation, and AdditionalEndpoints.

## API reference

**Source heading:** `Pesapal API 3.0`

**Content and sections:** Welcomes developers; describes API 3.0 as REST, with HTTP resources accessed by GET and POST and JSON encoded requests/responses; says the documentation includes sample code for each API.

- Postman collection: `https://documenter.getpostman.com/view/6715320/UyxepTv1`
- Sandbox base URL: `https://cybqa.pesapal.com/pesapalv3`
- Live base URL: `https://pay.pesapal.com/v3`
- `Error Object` section shows JSON properties `error.type`, `error.code`, and `error.message`.
- Has previous/next navigation, article-help prompt, and shared footer.

## Authentication

**Source heading:** `Authentication Endpoint - Post Request`

**Content:** POST authentication uses merchant `consumer_key` and `consumer_secret` to generate an access token. The source says the token is valid for a maximum of 5 minutes and is sent as a Bearer Token to other API 3.0 endpoints.

- Sandbox endpoint: `https://cybqa.pesapal.com/pesapalv3/api/Auth/RequestToken`
- Live endpoint: `https://pay.pesapal.com/v3/api/Auth/RequestToken`
- `HTTP request headers`: `Accept` and `Content-Type`; both required and set to `application/json`.
- `Request Parameters`: `consumer_key` (String, Required; merchant consumer key) and `consumer_secret` (String, Required; merchant consumer secret).
- A live merchant-account link is present; the official sandbox/test-credentials file is `https://developer.pesapal.com/api3-demo-keys.txt`. That file exposes credential values in the source. **Do not copy or store those values in this project**; the Authentication page and local credentials route fetch and reveal the hosted text only after a user requests it.
- `Sample Request`: object containing masked `consumer_key` and `consumer_secret` placeholders.
- `Response Parameters`: `token` (String), `expiryDate` (String, UTC), `error` (Object), `status` (String), `message` (String).
- `Sample Response`: includes a token value in the source, an expiry date, null error, status `200`, and success message. Do not reproduce the sample token value; use a clearly redacted placeholder if a response shape is shown.
- Previous/next, helpfulness prompt, and shared footer.

## Register IPN URL

**Source heading:** `IPN URL Registration Endpoint - Post Request`

**Sections and content:** Defines Instant Payment Notification as server-side status-change notification. Describes reasons an IPN can be needed when the customer disconnects, a server error interrupts the callback, a customer closes the browser, or a transaction is rejected. Says an IPN URL must be registered before submitting API 3.0 orders and the resulting IPN ID is supplied as `notification_id`.

- A note says IP whitelisting is not feasible because Pesapal IP addresses may change; the source also discusses allowing calls from the Pesapal domain where strict rules exist.
- Sandbox endpoint: `https://cybqa.pesapal.com/pesapalv3/api/URLSetup/RegisterIPN`
- Live endpoint: `https://pay.pesapal.com/v3/api/URLSetup/RegisterIPN`
- Bearer token from Authentication.
- Required headers: `Accept` and `Content-Type`, both `application/json`.
- `Request Parameters`: `url` (String, Required); `ipn_notification_type` (String, Required; `GET` or `POST`).
- `Sample Request`: URL plus `GET` notification type.
- `Response Parameters`: `url`, `created_date` (UTC), `ipn_id` (GUID), `notification_type` (1 or 0), `ipn_notification_type_description`, `ipn_status` (1 or 0), `ipn_status_description`, `error` (object or null), and `status`.
- `Sample Response`: registered URL, date, example GUID, notification type, GET type description, active status, null error, and status `200`.
- The online form links are verified: Sandbox/Demo `https://cybqa.pesapal.com/PesapalIframe/PesapalIframe3/IpnRegistration`; Production/Live `https://pay.pesapal.com/iframe/PesapalIframe3/IpnRegistration`. Both forms ask for request type, consumer key, consumer secret, and IPN URL.
- Source spelling mismatch: the response-parameter table says `ipn_status_decription`; the sample response uses `ipn_status_description`.
- **Local implementation note (not original source content):** The local page now provides an inline Sandbox/Live registration form that follows the documented Authentication and Register IPN endpoints through the backend. It does not use the original external form links; those URLs and the inspected form fields remain recorded above. User-supplied credentials are cleared after the request and are not stored.
- Previous/next, helpfulness prompt, and shared footer.

## Get registered IPNs

**Source heading:** `Get Registered IPNs Endpoint - Get Request`

- Describes fetching all IPN URLs for a merchant account.
- Sandbox endpoint: `https://cybqa.pesapal.com/pesapalv3/api/URLSetup/GetIpnList`
- Live endpoint: `https://pay.pesapal.com/v3/api/URLSetup/GetIpnList`
- Bearer token from Authentication; request has no payload.
- `Response Parameters`: `url`, `created_date` (UTC), `ipn_id` (GUID), `error` (Integer in the table, examples are null), `status` (String).
- `Sample Response`: array of two IPN records with URLs, dates, IDs, null errors, and status `200`.
- Previous/next, helpfulness prompt, and shared footer.

## Submit order request

**Source heading:** `Submit Order Request Endpoint - Post Request`

**Overview:** Create a payment request after obtaining a bearer token. Response contains a payment redirect URL which can be opened or loaded in an iframe. The customer later returns to the supplied callback URL; an IPN status alert is also sent.

- Sandbox endpoint: `https://cybqa.pesapal.com/pesapalv3/api/Transactions/SubmitOrderRequest`
- Live endpoint: `https://pay.pesapal.com/v3/api/Transactions/SubmitOrderRequest`
- Bearer token; required `Accept` and `Content-Type` headers set to `application/json`.
- Request fields:
  - `id` (String, Required): unique merchant reference, max 50 characters; allowed characters are alphanumeric, hyphen, underscore, dot, colon; spaces and other special characters are disallowed.
  - `currency` (String, Required; ISO currency codes); `amount` (Float, Required); `description` (String, Required, max 100 characters).
  - `redirect_mode` (String, Optional): `TOP_WINDOW` or `PARENT_WINDOW`; source says blank defaults to `TOP_WINDOW` and explains the two window targets.
  - `callback_url` (String, Required); `cancellation_url` (String, Optional); `notification_id` (Guid, Required, from IPN registration); `branch` (String, Optional); `billing_address` (Object, Required).
- Customer Address Object fields: `phone_number` and `email_address` are each optional when the other is present and mandatory when the other is absent; `country_code` (optional, two characters, ISO 3166-1); optional `first_name`, `middle_name`, `last_name`, `line_1`, `line_2`, `city`, `state` (max 3 characters), `postal_code` (Integer), `zip_code` (Integer).
- `Sample Request`: includes merchant reference, KES amount, description, callback, blank redirect mode, notification ID, branch, and billing address.
- After order creation, response contains `order_tracking_id`, `merchant_reference`, `redirect_url`, `error`, and `message`; sample response has status `200` and sandbox redirect URL.
- Text explains redirecting or using an iframe.
- `Callback Details`: appended `OrderTrackingId`, `OrderNotificationType` (`CALLBACKURL`), `OrderMerchantReference`; includes sample callback URL.
- `IPN Details`: either GET or POST based on registered method; parameters `OrderTrackingId`, `OrderNotificationType` (`IPNCHANGE`), `OrderMerchantReference`; includes GET URL and POST JSON examples.
- Explicit note: callback and IPN do not include payment status; call GetTransactionStatus after callback and IPN.
- Previous/next, helpfulness prompt, and shared footer.
- **Local implementation note (not source content):** A Sandbox playground fetches the official demo credentials on request, gets a Sandbox bearer token, retrieves registered IPNs for that test account, and fills the request's `notification_id` from the returned list. It sends orders only to the fixed Sandbox endpoint and shows the response plus its Sandbox checkout link. No live credentials are used and no order is submitted automatically.

## Get transaction status

**Source heading:** `Get Transaction Status Endpoint - Get Request`

- Says to query using `OrderTrackingId` after callback/IPN.
- Sandbox endpoint: `https://cybqa.pesapal.com/pesapalv3/api/Transactions/GetTransactionStatus?orderTrackingId=xxxxxxxxxxxx`
- Live endpoint: `https://pay.pesapal.com/v3/api/Transactions/GetTransactionStatus?orderTrackingId=xxxxxxxxxxxx`
- Bearer token; required `Accept` and `Content-Type` headers set to `application/json`.
- Required query parameter: `orderTrackingId` (string), unique Pesapal order ID.
- Response fields: `payment_method`, `amount`, `created_date`, `confirmation_code`, `payment_status_description`, `description`, `message`, `payment_account` (masked), `call_back_url`, `status_code`, `merchant_reference`, `currency`, `error` (error_type, code, message, call_back_url), and `status` (HTTP status).
- Source maps `status_code` values: `0` INVALID, `1` COMPLETED, `2` FAILED, `3` REVERSED. The description above this list names INVALID, FAILED, COMPLETED, REVERSED.
- `Sample Response`: includes a Visa transaction, amount/date, confirmation code, Failed description, masked account, callback URL, status code 2, KES, error fields, and status `200`.
- Source inconsistency: the sample response contains `payment_status_code`, which is not listed in the Response Parameters table. Preserve the sample field and call out the mismatch.
- `What Next?`: store payment details and provide the paid service; IPN JSON response uses status `200` or `500`, with example; callback page should redirect to a page on the merchant system and should not return JSON.
- Previous/next, helpfulness prompt, and shared footer.

## Recurring / subscription based payments

**Source headings:** `Recurring / Subscription Based Payments`; `Definitions`; `How can recurring payments benefit your business?`; `How do i enable recurring payment for my customers?`; `Is it possible to send the extra subscription parameters (Frequency, amount, period) via the API?`; `Can a customer opt out of recurring payments before the end date?`; `Which cards are currently supported?`; `How will Pesapal alert my business about successful recurring payments?`; `Recurring Payments Extra Data (subscription_transaction_info)`; `What Next?`.

- Intro describes recurring authorization and examples; benefit list covers saved time, prompt payment, customer loyalty, cash-flow prediction, lower collection costs.
- Basic opt-in uses optional `account_number` on SubmitOrderRequest. The page supplies a full request sample and describes iframe enrollment, schedule, and email notification. Source claims Pesapal does not store card details and describes tokenization.
- Two diagrams are linked: `https://developer.pesapal.com/images/card_tokenization.png` and `https://developer.pesapal.com/images/subscriptions.png`.
- **Local implementation note (not source content):** Both source image URLs are reachable. Local copies are stored in `pages/api3/recurringpayments/assets/` and shown within this page.
- Optional `subscription_details` object has required `start_date`, `end_date` (both `dd-MM-yyyy`), and `frequency` (`DAILY`, `WEEKLY`, `MONTHLY`, `YEARLY`). Page includes a second request example and describes the iframe behavior.
- Says a customer can cancel; page says email reminders are sent a day or two before charges.
- Source says supported cards are Visa and MasterCard.
- Recurring IPN has `OrderNotificationType` = `RECURRING`; includes sample URL and details `OrderTrackingId`, `OrderNotificationType`, `OrderMerchantReference`.
- IPN contains limited payment data; GetTransactionStatus adds `subscription_transaction_info` with `account_reference`, `amount`, `first_name`, `last_name`, `correlation_id`. A response example includes this object.
- `What Next?` describes storing data and providing the subscribed service; IPN response status `200` or `500` example; source warns repeated complaints can lead to feature termination/profile ban.
- Previous/next, helpfulness prompt, and shared footer.

## Refund request

**Source heading:** `Refund Request`; section `Definitions`.

- Says refunds return to the original card or mobile money wallet. Lists seven limits: merchant approval; cannot exceed collected amount; only COMPLETED payments; card payments may be partial or full; mobile payments full only; original currency; one refund per payment.
- Sandbox endpoint: `https://cybqa.pesapal.com/pesapalv3/api/Transactions/RefundRequest`
- Live endpoint: `https://pay.pesapal.com/v3/api/Transactions/RefundRequest`
- Bearer token; required JSON `Accept` and `Content-Type` headers.
- Required request fields: `confirmation_code` (String), `amount` (Float), `username` (String), `remarks` (String). Sample request includes these values.
- Request goes to finance to start processing. Response fields: `error` (Integer; 200 received/processing, 500 rejected), `message` (String). The text says status 200 does not mean the refund has been effected; Pesapal needs the merchant's go-ahead before finalizing it. Sample response included.
- Source discrepancies preserved: the `amount` type is `Float`, while the request example quotes `"100.00"`; the response field table names `error`, while its sample response uses `status`.
- Advises storing payment confirmation codes from Get Transaction Status.
- The original route did not state an HTTP method in the inspected page copy; the local guide does not add one.
- Previous/next, helpfulness prompt, and shared footer.

## Order cancellation

**Source heading:** `Order Cancellation API`; section `Definitions`.

- Describes revoking incomplete orders, including failed or pending transactions. Constraints: only failed/pending payments, one cancellation request, not allowed after processing.
- Sandbox endpoint: `https://cybqa.pesapal.com/pesapalv3/api/Transactions/CancelOrder`
- Live endpoint: `https://pay.pesapal.com/v3/api/Transactions/CancelOrder`
- Bearer token; required JSON `Accept` and `Content-Type` headers.
- Required `order_tracking_id` (Guid) request parameter; sample request uses `xxxxxxxxxxxxxxxxxxxxxxx` as a placeholder. The sample is preserved, and the local page notes merchants must replace it with the actual ID.
- Text says a successful cancellation prevents further payment on the cancelled order. The response table lists `status` with type `message` and includes `message` (String); prose says 200 means processed successfully and 500 means the request failed. The sample response is preserved.
- Advises storing the Pesapal order tracking ID returned by SubmitOrderRequest.
- The source page does not explicitly state an HTTP method; the local page does not add one.
- Previous/next, helpfulness prompt, and shared footer.

## Additional API3 endpoints (restricted)

**Visible source heading:** `ADDITIONAL API3 Endpoints`.

- The visible intro describes an additional Query API for querying customer transactions using a Number or Email Address sent during Submit Order Request.
- Page explicitly says documentation and assets are restricted. Visitors may not be logged in or their profiles may have limited access.
- The login link resolves to `/forum`; the registration link resolves to `/sign-up`. Both destinations are kept local in the preview.
- The page directs developers with accounts to request API access using a protected contact email. The email-protection destination could not be read, so the local page tells users to use the contact address displayed on Pesapal's original page rather than inventing an address.
- No endpoint schema, request/response fields, examples, or assets were publicly accessible. Do not invent or implement hidden endpoint details.
- Shared footer and helpfulness prompt.

## Source inconsistencies and access limitations

- Authentication says maximum token lifetime is five minutes; sample response is dated 2021. Preserve the source statement and date; do not imply the sample is current.
- SubmitOrderRequest labels `postal_code` as Integer, while its sample is an empty string. Preserve the discrepancy or annotate it; do not silently coerce the example.
- GetTransactionStatus lists INVALID/FAILED/COMPLETED/REVERSED and numeric status codes; the separate Integration guide describes PENDING as an interim state. Preserve page attribution and flag the distinction.
- Recurring payment prose says iframe cadence options include quarterly, but the `frequency` parameter list omits QUARTERLY. Keep both source details distinct.
- Refund `amount` is typed Float but shown as a quoted string in the sample.
- Additional API3 details remain access restricted. The login link resolves to `/forum`, and the registration link resolves to `/sign-up`; the protected email destination is not exposed.
- The authentication page reveals Pesapal's official sandbox credentials file only on request. Its values were visible during source inspection but have deliberately not been copied into this inventory or project. The local route uses a fixed server-side fetch and does not cache the response.

## Implementation rules for this module

- Put each page in its own route folder under `pages/api3/`; use a shared API3 stylesheet only for common layout.
- Keep every original route local and retain the API 3.0 navigation order.
- Use the source's exact request/response property names, endpoint paths, methods, and examples where safe. Do not store any credential values from the public sandbox file or copy its body.
- Preserve source text separately from explanatory UI. Mark the restricted page's missing content as unavailable, never fabricate it.
- Extend the assistant only with verified page-specific source sections. It must cite local pages and answer that source is insufficient when details are restricted or inconsistent.
