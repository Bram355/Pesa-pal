# Official Pesapal Extensions Parity Review

**Source listing:** [Documentation](https://developer.pesapal.com/official-extensions/documentation)
**Local listing:** `/official-extensions/documentation`
**Inventory:** `docs/official-extensions-content-inventory.md`

## Preserved

- The Documentation listing contains the five source platform links in source order: Prestashop, WooCommerce, Magento, WHMCS, Shopify.
- Four guides have local pages with the published headings and setup sequence. Version-specific details remain identified as source-era guidance.
- The Shopify listing link and route are preserved, but its article is marked unverified because the source body was unavailable.
- Download Plugins remains a local pending destination because the source route is behind a verification interstitial; no package links, files, or versions were invented.
- Demo credential links lead to the existing local fetch-on-request credential route. Values were not copied into source or docs.

## Local checks

- `server.py` maps the documentation listing and all five article routes; all six returned HTTP 200 on port 8001.
- Download Plugins remains on the generic local pending route and returned HTTP 200.
- Desktop and corrected 390-pixel mobile captures were reviewed. Page content fits; the platform guide navigation scrolls horizontally by design.
- `server.py` compiled successfully and `git diff --check` passed.
