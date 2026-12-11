# Pesapal POS API Reference Parity Review

**Source:** [Pesapal POS API Reference](https://developer.pesapal.com/how-to-integrate/point-of-sale/api-reference)  
**Local route:** `/how-to-integrate/point-of-sale/api-reference`

## Verified content retained

- Source heading, Sabi machine overview, and the statement that there are two ways to receive payment data.
- Wireless Connection description: secure internet HTTP POST REST API, SSL-enabled merchant URL shared with Pesapal, and transaction data sent for each successful Sabi machine payment.
- Original `here` link to `/how-to-integrate/point-of-sale/wireless-connection`.
- Wired Connection description: on-premises POS computer connected to Pesapal devices by PDQ or PinPad cable; devices perform transactions and send responses back to the POS.
- Wired connection access restriction and its account/request-access instructions.
- Registration path `/sign-up`, verified at the original source and linked locally.
- The source's contact email is protected and was not readable, so no address has been invented.
- Original shared navigation, breadcrumb, helpfulness prompt, and footer are retained in the local page shell.

## Presentation added

- A dedicated layout in `pages/pos/api-reference/` presents wireless and wired as the two integration choices.
- The wireless card links to the local Wireless Connection page.
- The wired card and access panel make the source restriction visible; no hidden wired API details are inferred.
- No original images or action buttons were present on the inspected source page; no source image assets were replaced or represented as official diagrams.

## Local checks

- The local POS API Reference route and its stylesheet returned HTTP 200. The Wireless Connection and sign-up links remain on local routes; neither sends visitors to developer.pesapal.com.
- Browser visual and mobile review remains outstanding.
