# POS Wireless Connection Source Content Inventory

**Source page:** [Pesapal Wireless Connection](https://developer.pesapal.com/how-to-integrate/point-of-sale/wireless-connection)
**Source route:** `/how-to-integrate/point-of-sale/wireless-connection`
**Inspection:** Rechecked the public page on 12 December 2026. Text, request/response examples, tables, and destinations are recorded below.

## Verified content, in source order

### Breadcrumb and heading

- Breadcrumb: `Home / API / Point of sale (POS) /`
- Heading: `WIRELESS CONNECTIVITY`

### Introduction

- "Achieving seamless integration with your Point of Sale (POS) is possible through wireless transmission of payment details to your designated endpoint."
- "The initiation of this request will originate from the POS devices, and upon a successful transaction, the relevant information will be transmitted to your specified endpoint, allowing you to efficiently settle the bill on your end."
- An image appears after the introduction. Its source URL is `https://developer.pesapal.com/images/wireless1.png`. The inspection tool could not retrieve the image, so its visual content is unverified.
- "This guide covers both endpoints you need to implement: one to receive transaction notifications from Pesapal and one to verify a transaction before settling it in your system."
- Merchants must provide Pesapal a secure URL using SSL encryption. Pesapal initiates an HTTP POST to the merchant system with the transaction details and specified parameters.

### Implementation overview

1. `Transaction Notification Endpoint` — Pesapal sends completed transaction details to the merchant endpoint.
2. `Transaction Verification Endpoint` — Merchant verifies transaction status using `confirmation_code` received from the notification payload.

### ENDPOINT 1: Transaction Notification -Post Request

- After a customer completes payment on a Pesapal terminal, Pesapal sends an HTTP POST request containing transaction details to the merchant's SSL-secured endpoint. The endpoint URL must be provided to Pesapal in advance.
- Pesapal includes merchant-provided authentication credentials in request headers. Merchants should validate these credentials before processing notification data.

#### Headers

| Header | Data type | Description |
| --- | --- | --- |
| `Consumerkey` | String | Merchant application username. |
| `Consumersecret` | String | Merchant application password. |

#### Notification parameters

| Parameter | Data type | Description | Source example |
| --- | --- | --- | --- |
| `first_name` | String | Represents the first name of the customer | `John` |
| `last_name` | String | Represents the last name of the customer | `Doe` |
| `phone` | String | Represents the phone number of the customer if provided | `0712345678` |
| `amount` | Decimal | Represents the amount paid by the customer | `1.00` |
| `payment_option` | String | Represents the payment option used by the customer, e.g. Visa, MasterCard, Mpesa | `Visa` |
| `transaction_date` | datetime | Represents the date and time when the transaction was completed | `2019-08-14T14:41:21.4612553Z` |
| `currency` | String | Represents the currency used during the transaction | `KES, USD` |
| `merchant_reference` | String | Represents the merchant reference if it was provided by the merchant | `1234` |
| `id` | int | Represents the Pesapal unique transaction ID | `12` |
| `confirmation_code` | String | Represents the payment confirmation code received for M-Pesa or card payments | `QWE1234` |

#### Sample notification request

```json
{
  "id":10463,
  "first_name":"joe",
  "last_name":"doe",
  "phone":"+254712345678",
  "amount":1.0,
  "payment_option":"Visa",
  "transaction_date":"2022-02-04T14:19:05.0210431Z",
  "currency":"KES",
  "merchant_reference":"TEST",
  "confirmation_code":"test10"
}
```

#### Expected notification response

- After receiving and processing the notification, respond to Pesapal with HTTP 200.
- Heading: `Expected Json Response`

```json
{
  "status":"200",
  "message":"Ok"
}
```

### ENDPOINT 2: Transaction Verification -Post Request

- After receiving a notification, call the Pesapal-hosted endpoint to independently confirm transaction status before completing an order, activating a service, or settling. The verification response is described as the final source of truth.
- Verification endpoint: `https://ext.pesapal.com/api/transactions/verifytransaction` (the source links this URL; the destination did not return content to the inspection tool).
- An API key is required. The source says to share the server IP address with Pesapal to receive a key.
- Include the API key on every request in the `APIKey` header.

#### Header

| Header | Source value |
| --- | --- |
| `APIKey` | `Your API key xxx` |

#### Request body parameter

| Parameter | Type | Description |
| --- | --- | --- |
| `confirmation_code` | String | The `confirmation_code` received in the Endpoint 1 notification payload (e.g. `QWE1234`). |

#### Sample verification request

```json
{
  "confirmation_code": "QWE1234"
}
```

#### Sample verification response

```json
{
  "amount": 1.00,
  "posting_status": 0,
  "transaction_date": "2026-06-17T07:19:53.767",
  "status": 1,
  "status_description": "completed",
  "currency": "KES",
  "merchant_ref": "test",
  "payment_option": "MasterCard",
  "confirmation_code": "QWE1234",
  "posting_status_description": "Success"
}
```

- Note: For a tailored solution corresponding to the payload, the source asks users to contact Pesapal's team. The linked email address is protected and could not be recovered.

### Shared page elements and links

- Global navigation includes POS API Reference, Wireless Connection, and Wired Connection; the e-commerce API3/API2 and plugin sections are also present.
- The POS API Reference link and registration link are verified elsewhere in their source pages. This page links to the verification API URL above.
- Helpfulness prompt: `Is this article helpful?`
- Footer links: Help & Contact, Terms & Conditions, Privacy Policy, Security.
- Copyright: `©2009-2017 PesaPal™, all rights reserved`.
- No in-body buttons were present.

## Access and verification limits

- `wireless1.png` is linked by the source but could not be retrieved, so the diagram is not reproduced or described.
- The verification URL is visible in the source, but the linked destination could not be opened by the inspection tool.
- The assistance email is protected and unavailable; no address is invented.
- The source page gives examples and field descriptions as transcribed above. No additional request fields or API behavior are inferred.
