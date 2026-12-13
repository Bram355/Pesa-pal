# API 2.0 XML Module — Source Content Inventory

**Status:** Source inspection is complete. Samples & Downloads is implemented under Module 06. The API Reference, Step By Step, IPN, PHP Sample, and .Net Sample now have local source-informed pages. Legacy code has been summarized with its historical status and source links; unavailable source diagrams and binary targets are not reconstructed.

**Inspection date:** 10 December 2026 (Africa/Nairobi)

## Source scope and verification

Six public pages under API 2.0 - XML were opened and their text and links inspected. Three linked PDF how-to documents and sample-file URLs were followed where the inspection tool allowed it. The ZIP archive link was visible, but could not be opened by the inspection tool. Preserve the deprecated status shown by Pesapal; this is a legacy documentation module.

The page text below is verified from the current public pages. Linked files are separately identified as inspected or inaccessible. This inventory does not copy merchant credentials; code examples use placeholders from the public documentation.

## Routes

| Page | Original route | Status |
|---|---|---|
| API Reference | `/how-to-integrate/e-commerce/api-20-xml/api-reference` | Opened; full page text inspected |
| Samples & Downloads | `/how-to-integrate/e-commerce/api-20-xml/samples-downloads` | Source inventoried and local resource index implemented under Module 06 |
| Step By Step | `/how-to-integrate/e-commerce/api-20-xml/step-by-step` | Opened; six steps and four image links inspected |
| IPN | `/how-to-integrate/e-commerce/api-20-xml/ipn` | Opened; text and PHP/.Net examples inspected |
| PHP Sample | `/how-to-integrate/e-commerce/api-20-xml/php-sample` | Opened; page example inspected; linked PDF also opened |
| .Net Sample | `/how-to-integrate/e-commerce/api-20-xml/net-sample` | Opened; page example inspected; linked PDF also opened |

## Shared source chrome

The source pages show the global Developer, Forum, Introduction, Integration, API navigation; API > Point of sale and E-commerce menus; API 3.0 - JSON and API 2.0 - XML child links; Official Pesapal plugins; breadcrumb `Home / API / E-commerce / API 2.0 - XML /`; and footer links Help & Contact, Terms & Conditions, Privacy Policy, Security, plus `©2009-2017 PesaPal™, all rights reserved`.

API 2.0 child navigation labels and routes:

- Samples & Downloads — `/how-to-integrate/e-commerce/api-20-xml/samples-downloads`
- API Reference — `/how-to-integrate/e-commerce/api-20-xml/api-reference`
- Step By Step — `/how-to-integrate/e-commerce/api-20-xml/step-by-step`
- IPN — `/how-to-integrate/e-commerce/api-20-xml/ipn`
- PHP Sample — `/how-to-integrate/e-commerce/api-20-xml/php-sample`
- .Net Sample — `/how-to-integrate/e-commerce/api-20-xml/net-sample`

## API Reference

### Headings and introduction

- H1: `API Reference`
- Notice: `This API has since been deprecated. Use our new API 3.0 built using JSON REST APIs. Click here to view this new API.` The `here` link targets `/how-to-integrate/e-commerce/api-30-json/api-reference`.
- Sandbox prompt: `Test your integration on https://demo.pesapal.com before you take your site live!`
- H1: `1. IPN (Instant Payment Notification)`
- Pesapal calls the configured URL with `pesapal_notification_type=CHANGE`, `pesapal_transaction_tracking_id=<the unique tracking id of the transaction>`, and `pesapal_merchant_reference=<the merchant reference>`. The response must echo those values in the same query-string form. Pesapal retries a limited number of times if it does not receive the expected response.
- H1: `2. PesaPal API methods`

### Methods and behavior

1. `PostPesapalDirectOrderV4`: posts a transaction; Pesapal presents payment options and redirects the customer back after payment. A tracking ID is returned in the query parameters for later status checks.
2. `QueryPaymentStatus`: requires the merchant's unique order ID and Pesapal tracking ID. Status may be PENDING, COMPLETED, or FAILED; a PENDING payment can later complete or fail.
3. `QueryPaymentStatusByMerchantRef`: same as QueryPaymentStatus, but only requires the merchant's unique order ID.
4. `QueryPaymentDetails`: same as QueryPaymentStatus with additional information returned.

### PostPesapalDirectOrderV4

- URL displayed: `https://www.pesapal.com/API/PostPesapalDirectOrderV4`
- OAuth/request parameters listed: `oauth_callback`, `oauth_consumer_key`, `oauth_nonce`, `oauth_signature`, `oauth_signature_method=HMAC-SHA1`, `oauth_timestamp` (Unix time seconds), `oauth_version=1.0`, and `pesapal_request_data` (XML order data).
- Callback is the merchant page receiving the customer after payment. Consumer key/secret are issued at merchant registration; source explicitly says to store secret safely. Nonce must be unique per request. OAuth signs with the consumer secret. Source links PHP/.Net OAuth downloads, oauth.net/code, oauth.net and Hueniverse beginner's OAuth guide.
- XML element: `PesapalDirectOrderInfo`, namespace `http://www.pesapal.com`. Attributes described: required Amount (decimal), Description, Type (`MERCHANT` or `ORDER`), Reference, Email; optional Currency (three-letter ISO pattern), FirstName, LastName, PhoneNumber, AccountNumber. `LineItems` is optional in the schema, but if present the text says it MUST contain one or more `LineItem` children. Line-item fields: UniqueId, Particulars, Quantity, UnitCost and SubTotal.
- Type `MERCHANT` is the default. `ORDER` is for shippable orders whose delivery can be confirmed; funds are held in escrow until delivery and acceptance, and merchant must mark SHIPPED and DELIVERED in the merchant console.
- Reference must be unique per transaction and stored for future status lookups. Email and/or PhoneNumber is accepted; at least one is required.
- Currency defaults to merchant's country currency; a three-letter ISO currency can be specified. Source says Pesapal requests the selected currency where possible and may convert at the day's rate to local currency when the selected payment option does not support it.
- Source discrepancy: the schema marks Email required, while the explanatory text says one of Email or PhoneNumber is required and marks PhoneNumber optional. Preserve both statements without silently resolving the mismatch.
- Two XML samples are shown: a basic order and a USD order with three line items. Sample email addresses are represented here as redacted.
- After checkout, callback query parameters are `pesapal_merchant_reference` and `pesapal_transaction_tracking_id`; both are needed for later status/detail requests. The page gives a URL example with a sample tracking ID; do not reuse the ID as a live value.

### Query methods

- `QueryPaymentStatus` URL: `https://www.pesapal.com/API/QueryPaymentStatus`. OAuth parameters plus `pesapal_merchant_reference` and `pesapal_transaction_tracking_id`. Returns `pesapal_response_data=<PENDING|COMPLETED|FAILED|INVALID>`. INVALID means no transaction was found for the reference; PENDING should be queried again until COMPLETED or FAILED.
- `QueryPaymentStatusByMerchantRef` URL: `https://www.pesapal.com/API/QueryPaymentStatusByMerchantRef`. Uses OAuth parameters plus `pesapal_merchant_reference`; tracking ID is not required. It returns the same status field. The source warns non-unique references may return INVALID and recommends `QueryPaymentStatus`; retry PENDING until COMPLETED or FAILED.
- `QueryPaymentDetails` URL: `https://www.pesapal.com/API/QueryPaymentDetails`. Uses OAuth plus merchant reference and transaction tracking ID. It returns the comma-separated value `pesapal_response_data=pesapal_transaction_tracking_id,payment_method,payment_status,pesapal_merchant_reference`; the payment method is the method used by the customer, and payment status is PENDING, COMPLETED, FAILED or INVALID. The example uses MPESA and PENDING. Retry PENDING until final status.

## Samples & Downloads

H1 `Samples & Downloads`; page groups links under `PesaPal API Reference`, `PHP Sample`, `ASP.Net Sample`, and `All API downloads`.

| Link label | Original target | Inspection result |
|---|---|---|
| API Reference | `/how-to-integrate/e-commerce/api-20-xml/api-reference` | Route verified |
| PHP How-To Document | `/documents/PesaPalIntegrationPHP.pdf` | PDF opened; four pages, PHP integration guide |
| OAuth.php | `/documents/OAuth-php.txt` | Text file opened; OAuth library source |
| pesapal-iframe.php | `/documents/Pesapal-iframe-php.txt` | Link opened; text page has 45 lines |
| shopping-cart-form.php | `/documents/Shopping-cart-form-php.txt` | Link opened; text page has 7 lines |
| Pesapal-ipn-listener.php | `/documents/Pesapal-ipn-listener-php.txt` | Text file opened; 62 lines |
| ASP.Net How-To Document | `/documents/PesaPalIntegrationDotNet.pdf` | PDF opened; seven pages, .Net integration guide |
| PesaPal.APIHelper.dll .Net Framework 2.0 | Download linked from page | Link target not captured in this inspection output |
| PesaPal.APIHelper.dll .Net Framework 3.0 | Download linked from page | Link target not captured in this inspection output |
| PesaPal.APIHelper.dll .Net Framework 3.5 | Download linked from page | Link target not captured in this inspection output |
| PesaPal.APIHelper.dll .Net Framework 4 | Download linked from page | Link target not captured in this inspection output |
| Pesapal API Files (Zip file) | `/documents/PesapalAPI-Files.zip` | Target verified; archive inaccessible to inspection tool |

Footer includes Is this article helpful? (source UI links were not expanded as page content links in the inventory).

## Step By Step

H1 `Step By Step`; opening paragraph says the steps cover integrating a website and links to Samples & Downloads / API Reference.

1. **Step 1 — Build your site that will accept payments or donations from your customers.** Collect customer information such as First Name, Last Name and Email Address, and payment information such as Amount and Currency. A note says collected information depends on site requirements but some is required by PesaPal. Image link follows.
2. **Step 2 — Package the request to post to PesaPal and sign it.** Package customer/payment data; text says this secures communication and OAuth helps ensure nobody else interferes with the request. Image link follows.
3. **Step 3 — Post the request to PesaPal and load the PesaPal payments page.** Pesapal displays payment options; the page may be embedded in the checkout flow in an IFrame. Image link follows.
4. **Step 4 — Display a post-payment page to your customer.** After completing payment on Pesapal, the customer returns to the merchant site; the page can say payment is processing and may optionally query whether it completed, failed or remains in progress. Image link follows.
5. **Step 5 — Add URL to listen to Instant Payment Notifications (IPN) from PesaPal.** In the merchant account's IPN Settings, enter the integrated website domain and the URL that receives transaction state-change notifications (example PENDING to COMPLETED). Image link follows.
6. **Step 6 — Query PesaPal for payment status.** On an IPN, query using `pesapal_transaction_tracking_id` and `pesapal_merchant_reference`; PENDING means final COMPLETED or FAILED status is not yet known. Image link follows.

Four `Image` links were exposed for the first four steps and Step 5/6 image references appear in page text; source images were not retrieved by the inspection tool. Do not redraw unavailable diagrams by assumption. Source has Is this article helpful? and the shared footer.

## IPN

- H1 `IPN`; introduction explains that Pesapal can notify the merchant when transaction status changes and the merchant then queries status.
- H1 `Steps`.
  1. **Enable IPN:** in merchant account, open `IPN Settings` and enter listener URL. Use `https://demo.pesapal.com` for testing. Image link.
  2. **Listen to the IPN:** request query parameters `pesapal_notification_type=CHANGE`, `pesapal_transaction_tracking_id=<tracking id>`, `pesapal_merchant_reference=<merchant reference>`. Respond with the same data. Page gives a sample echoed query string and says Pesapal retries if the correct response is not received, e.g. network failure.
  3. **Query for the Status:** notification sends only tracking ID/reference for security. Query over SSL with `QueryPaymentStatus`, using OAuth as for posting an order.
- H1 `Sample Code`; PHP and .Net sections.
- PHP sample listens for CHANGE, OAuth-signs a GET request to the demo status endpoint using both IDs, receives status, updates a database and sends the acknowledgment on successful update (sample includes a PENDING check).
- .Net sample reads the three query parameters and acknowledges them after `UpdateIpnTransactionStatus`; includes placeholder credentials and a demo status URL. Keep placeholders; never insert real credentials.
- Preserve code sample source caveats and apparent source defects verbatim or annotate separately; do not silently modernize technical instructions.

## PHP Sample

- H1 `PHP Sample`; sandbox test reminder.
- Headings/steps visible: `1. Include`; `2. Assign Variables`; `4. Assign Form Details`; `4. Define the callback_url`; `5. Construct the post_xml variable`; `6. Construct the OAuth Request url`; `7. Display the iframe`; `8. Store`; `9. Listen to IPN and Query for Status`. Numbering skips/duplicates step 3/4 in source; preserve or identify if reproducing.
- Include OAuth.php; set token/params null, consumer key/secret placeholders, HMAC-SHA1 signature method, and demo `PostPesapalDirectOrderV4` endpoint.
- Read posted amount, description, type, reference, optional first/last name, email and phone number. Source comments say one of email or phone is required; amount is formatted to two decimal places.
- Set callback URL; build `PesapalDirectOrderInfo` XML and encode it with `htmlentities`.
- Build and sign OAuth request, set callback and XML request data, then render the resulting URL in an iframe.
- On return, store reference and tracking ID. IPN section queries payment status then updates the database and acknowledges notification; the source sample has PHP/CURL and TLS/SSL verification issues. Inventory warns these are historical samples; do not silently imply they are current production-safe code.
- Page has helpfulness prompt and shared footer.

## .Net Sample

- H1 `.Net Sample`; sandbox test reminder.
- Step 1: add reference to `PesaPal.API.dll`; link to downloads.
- Step 2: create a page to display payment processing form (example `Payment.aspx`) and embed an iframe. The inline note says the CMS prepends a slash to iframe src and that the displayed value should omit its leading slash.
- `GetPesapalUrl()` uses demo `PostPesapalDirectOrderV4`, callback URL, builder with consumer key/secret placeholders, OAuth v1, HMAC-SHA1, GET method, and `APIHelper`. Build line items with Particulars, UniqueId, Quantity, UnitCost and SubTotal; compose `PesapalDirectOrderInfo`; submit and use returned URL in iframe.
- Step 3: create callback/processing page (example `PaymentBeingProcessed.aspx`), read `pesapal_merchant_reference` and `pesapal_transaction_tracking_id`, and store tracking ID against order reference.
- Step 4: listen for IPN and query status; code example acknowledges only after successful DB update and shows API helper and status values.
- `Other PesaPal API Methods`: `QueryPaymentStatusByMerchantRef` (tracking ID unnecessary) and `QueryPaymentDetails` (additional fields). Both include sample C# and demo URLs.
- Page has helpfulness prompt and shared footer.

The separately linked .Net PDF is titled `PesaPal Integration - .Net`; it has seven pages. The page's inline code and the linked PDF are separate original assets.

## Items unavailable or requiring a further check

- The ZIP archive could not be opened; .NET DLL download destinations did not surface in the text extraction. Keep each link target unverified until captured from the source page or browser.
- Step-by-step diagrams are linked but unavailable as image data in the inspection output.
- API Reference extraction exposed the text and schema but its full source image/diagram assets, if any, were not independently checked.
- Source docs date the footer to 2009–2017 and explicitly mark API 2.0 deprecated. API path behavior and sample downloads can change; recheck links before release.
- The host returned source pages and linked document pages, but the inspection tool does not execute code or validate these historical samples.

## Original source pages

- [API Reference](https://developer.pesapal.com/how-to-integrate/e-commerce/api-20-xml/api-reference)
- [Samples & Downloads](https://developer.pesapal.com/how-to-integrate/e-commerce/api-20-xml/samples-downloads)
- [Step By Step](https://developer.pesapal.com/how-to-integrate/e-commerce/api-20-xml/step-by-step)
- [IPN](https://developer.pesapal.com/how-to-integrate/e-commerce/api-20-xml/ipn)
- [PHP Sample](https://developer.pesapal.com/how-to-integrate/e-commerce/api-20-xml/php-sample)
- [.Net Sample](https://developer.pesapal.com/how-to-integrate/e-commerce/api-20-xml/net-sample)
