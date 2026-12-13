# POS Wired Connection Parity Review

**Source:** [Pesapal Wired Connection](https://developer.pesapal.com/how-to-integrate/point-of-sale/pos-wired-connection)
**Local route:** `/how-to-integrate/point-of-sale/pos-wired-connection`
**Inventory:** `docs/pos-wired-content-inventory.md`

## Source match

- Preserved the source heading and both publicly visible overview paragraphs.
- Preserved the restricted-access notice, including login status/profile access, developer account request-access guidance, and registration-then-request-access guidance.
- The source contact email is protected and not reproduced. The source login link resolves to `/forum`; the local link preserves that route, which currently shows the local pending forum page.
- No restricted wired API detail, example, or asset was invented.
- The source registration path `/sign-up` is linked locally. It currently resolves to the local pending fallback because a sign-up module has not been built.
- Shared navigation, POS sidebar, helpfulness prompt, and footer are present.

## Presentation added

- Added a standalone POS Wired page and page-scoped stylesheet under `pages/pos/wired-connection/`.
- Added a clearly labeled access panel and a note distinguishing the public overview from restricted source material.

## Local checks

- The current `server.py` route on the local preview at port 8001 served the Wired Connection page and returned HTTP 200. Its page stylesheet also returned HTTP 200. The existing preview on port 8000 is an older process and still returns its generic pending page for this route. The POS sidebar routes returned HTTP 200 on the current server code.
- Headless Edge desktop and corrected 390-pixel mobile captures were reviewed. Content fits; the POS navigation scrolls horizontally by design.
