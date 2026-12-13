# Official Pesapal Extensions Content Inventory

**Source:** [Official Pesapal plugins](https://developer.pesapal.com/official-extensions) and [Documentation listing](https://developer.pesapal.com/official-extensions/documentation)
**Checked:** 13 December 2026 (Africa/Nairobi)

## Documentation listing

- Page title: Documentation; breadcrumb: Home / Official Pesapal plugins / Documentation.
- Five links, in order: How to setup Pesapal on Prestashop; Woocommerce; Magento; WHMCS; Shopify.
- Footer links: Help & Contact, Terms & Conditions, Privacy Policy, Security.
- The article link routes were confirmed for all five platforms. The Shopify article destination returned an inspection-tool error.

## Verified articles

### Prestashop Installation Guide

Source route: `/official-extensions/documentation/43-how-to-setup-pesapal-on-prestashop`.
Five steps: download and unzip `pesapal_prestashop_module_8.1.0`, re-zip its Pesapal folder; log in to PrestaShop admin; navigate to Modules / Module Manager / Upload a Module; select the zipped Pesapal folder; configure after successful upload. Live setup uses merchant Consumer Key and Consumer Secret; the page points demo users to the official sandbox text. Save and test the gateway.

### WooCommerce Installation Guide

Source route: `/official-extensions/documentation/20-woocomm-pesapal`.
Intro describes Mobile money and card payment methods. Three sections: Download the plugin, Install the plugin, Confirm all is well. The source says latest version at time of writing is v3.1.3, recommends downloading only WooCommerce, and describes installation/activation, configuration keys, optional IPN email notifications, order statuses, and checkout verification. The source refers to a demo gateway option. This is legacy/versioned material; do not present the stated version as current.

### Magento Installation Guide

Source route: `/official-extensions/documentation/19-magento-plugin`.
Two sections: Install the Plugin (copy Pesapal folder into `app/code`; run `bin/magento setup:upgrade`) and Setup plugin and complete Configurations (create account, clear cache, open payment settings, configure enabled/test/API key and secret/order status, save). A link to Magento Stack Exchange is in the source.

### WHMCS Installation Guide

Source route: `/official-extensions/documentation/18-whmcs-pesapal`.
Includes a note that the gateway requires modified templates provided in the distribution and that those templates are based on WHMCS 7.1.X++ and its default theme. Six setup steps describe file placement, admin activation, account/credentials, demo/live switch, saving, and a note not to change display name.

### Shopify

Source route: `/official-extensions/documentation/17-setup-shopify-plugin`.
The listing link and destination are verified; the article body could not be retrieved by the inspection tool. No installation guidance is inferred.

## Download Plugins route

Source route: `/official-extensions`.
The route is behind a verification interstitial (“Please wait while your request is being verified”). Listing, download links, package versions, and payloads could not be verified. Preserve this as unavailable/pending locally; do not invent or mirror plugin downloads.

## Handling limits

- Article instructions are legacy source text and may refer to old platform versions. Preserve source context and date rather than implying current compatibility.
- Sandbox credential values are not copied. Link to the local credential-resource route only where a source article links to the hosted official text.
- The Shopify article and protected download listing remain unverified.
