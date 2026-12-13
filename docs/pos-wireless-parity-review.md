# POS Wireless Connection Parity Review

**Source:** [Pesapal Wireless Connection](https://developer.pesapal.com/how-to-integrate/point-of-sale/wireless-connection)
**Local route:** `/how-to-integrate/point-of-sale/wireless-connection`
**Inventory:** `docs/pos-wireless-content-inventory.md`

## Source match

- Retained the source heading, POS wireless overview, two-endpoint implementation overview, secure URL/SSL requirements, and POST notification explanation.
- Retained all notification headers and ten request parameters with their source types, descriptions, and examples.
- Retained the full notification request sample, HTTP 200 acknowledgment instruction, and expected JSON acknowledgment.
- Retained the verification endpoint URL, API key/IP sharing instructions, `APIKey` header, `confirmation_code` request parameter, and complete source request/response samples.
- The linked image is `https://developer.pesapal.com/images/wireless1.png`; the inspection tool could not retrieve it. The local page labels the image unavailable and does not substitute an invented illustration.
- The tailored-support email is protected and could not be read. The local page identifies this limitation without fabricating an address.
- The verification endpoint link target did not return content to the inspection tool. The URL itself is copied from the source and is not triggered by the local page.

## Presentation added

- Added two endpoint sections, a compact notification-to-verification overview, copy buttons for the source examples, and a responsive field-table layout.
- No API request form was added. The source page documents the endpoint contract; this local guide does not submit notifications or verification requests.

## Local checks

- Checked the current `server.py` route on the local preview at port 8001; it served the Wireless Connection page with its source heading and returned HTTP 200. The existing preview on port 8000 is an older process and still returns its generic pending page for this route.
- Confirmed the page stylesheet and POS sidebar links to API Reference, Wireless Connection, and Wired Connection all return HTTP 200 on the current server code.
- Rechecked the live source on 12 December 2026. Its notification fields, verification instructions, examples, and access limits match the recorded inventory and local page.
- Headless Edge desktop and corrected 390-pixel mobile captures were reviewed. Content fits; the POS navigation scrolls horizontally by design.
