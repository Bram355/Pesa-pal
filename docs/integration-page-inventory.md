# Module 02: Integration Page Content Inventory

**Status:** Live text and link inventory completed. Image destinations are verified; the image files could not be retrieved by the inspection tool, so their visual contents remain unverified. This inventory is ready for review before implementation.

**Source page:** [Pesapal Integration - Overview](https://developer.pesapal.com/integration)
**Route:** `/integration`
**Inspected:** 2026-12-10

## Page identity and navigation

- Browser title: `Integration - Overview - Pesapal Developer Community`
- The source text extraction does not expose a separate visible page H1. The local page's large `Integration` heading is a route label added for navigation context, not a quoted source heading.
- Breadcrumb: `Home` -> `/`
- The shared navigation, submenus, and footer match the links listed in `docs/homepage-content-inventory.md`.
- The integration page has a link in its opening paragraph labeled `here` to the API 3.0 reference: `/how-to-integrate/e-commerce/api-30-json/api-reference`.
- The page footer includes the `Is this article helpful?` prompt and the shared Pesapal footer links.

## Verified page content

Opening paragraph:

> We have outlined below the steps involved in integrating a website with PesaPal. To view samples and the complete API reference, please click here.

### Step 1

**Heading:** `Step 1`

**Text:**

> Build your site / application that will accept payments from your customers.

> The site / application will:

- Collect customer information, such as First Name, Last Name and Email Address
- Collect payment information, such as Amount and Currency

> Please Note: the information you collect will be dependent on your site / application requirements. But some information is required by PesaPal

### Step 2

**Heading:** `Step 2`

**Title:** `Package the request to post to PesaPal`

**Text:**

> Once you have the customer and payment details, you need to package it to send to PesaPal.

> This involves a few steps as we need to ensure that the communication between your site and PesaPal happens in a secure manner.

> PesaPal uses JSON Web Tokens (JWT) to make sure that no one else interfers with the request you post to PesaPal

### Step 3

**Heading:** `Step 3`

**Title:** `Post the request to PesaPal and load the PesaPal payments page`

**Text:**

> When a request is posted, PesaPal will display a payments page. This is where the customer will make the payment.

> You can embed this payments page directly in your site, providing a seamless experience to your customers. You can do this by inserting an IFrame on the page on your site customers land on when they click pay or checkout.

### Step 4

**Heading:** `Step 4`

**Title:** `Display a post-payment page to your customer`

**Text:**

> Once the customer has completed the payment proces on PesaPal, they will be redirected to a page on your site.

> You can use this page to inform the customer that their payment is being processed.

> Optionally, you can also query PesaPal at this point to see if the payment has completed succesfully, has failed, or is still being processed.

### Step 5

**Heading:** `Step 5`

**Title:** `Query PesaPal for payment status`

**Text:**

> One last step! When you receive an IPN notification from PesaPal, you need to query PesaPal for the payment status using the orderTrackingId that was sent with the notification

> A PENDING status indicates that the payment is being processed by PesaPal and the final status of payment (COMPLETED or FAILED) is not yet known.

## Images and access status

The live extraction labels each of these as `Image`, with no descriptive alt text exposed. The direct image URLs were visible but could not be opened by the inspection tool. Preserve the observed order and destinations; do not recreate their diagrams from guesswork.

| Order on page | Observed source URL | What is verified |
|---|---|---|
| 1 | `https://developer.pesapal.com/images/integration_steps/integration_step1.png` | URL and placement after Step 1 requirements; image pixels unavailable |
| 2 | `https://developer.pesapal.com/images/integration_steps/api3_integration_step_2.png` | URL and placement around Step 2; image pixels unavailable |
| 3 | `https://developer.pesapal.com/images/integration_steps/api3_integration_step_3.png` | URL and placement after Step 3 text; image pixels unavailable |
| 4 | `https://developer.pesapal.com/images/integration_steps/integration_step4.png` | URL and placement after Step 4 text; image pixels unavailable |
| 5 | `https://developer.pesapal.com/images/integration_steps/api3_integration_step_5.png` | URL and placement after Step 5 text; image pixels unavailable |

## Other visible links and controls

- Opening paragraph link: `here` -> `/how-to-integrate/e-commerce/api-30-json/api-reference`.
- Breadcrumb link: `Home` -> `/`.
- Shared main navigation: see the homepage inventory for the full menu and route list.
- Footer prompt: `Is this article helpful?`; extraction does not expose any associated interactive control.
- Shared footer links: Help & Contact, Terms & Conditions, Privacy Policy, Security. Their destinations are recorded in the homepage inventory.
- No additional page-specific buttons were exposed by the live text extraction.

## Verified source versus unverified details

- Verified: page title, route, opening copy, five numbered steps, all extracted headings and paragraphs, two Step 1 bullet points, the API 3.0 reference link, five image URLs, breadcrumb, and shared footer text.
- Not verified: the visual contents of the five image files, their rendered dimensions, whether any image has meaningful alt text in the live DOM, and whether the helpfulness prompt has an interactive control.
- Preserve source spelling and wording when reproducing the page. In particular, `interfers`, `proces`, and `succesfully` are the spellings visible in the source extraction; do not silently edit source text in the faithful-content layer.
- The page describes JWT and IPN behavior. Preserve it as source text, but do not expand it into new technical advice unless the corresponding current Pesapal documentation is inspected and verified.

## Product recommendations (not original Pesapal content)

These are optional experience improvements inspired by common payment-provider documentation patterns; they are not claims about Pesapal functionality:

- Put a compact step navigator beside or above the five original steps.
- Add a clearly labeled API 3.0 reference call-to-action while retaining the original opening paragraph and its `here` link.
- Make the transition from this page to API 3.0, its Postman collection, and the sandbox easy to find, without inventing credentials or sample values.
- Add a progress-oriented "start here" route after the underlying API pages are verified.
- Add AI answers only after this and the relevant API pages have been added to the verified source corpus; link each answer to its supporting local page.

## Source reference

The live original page was retrieved at the source URL above. It linked to all five images, but the inspection tool reported each image URL as inaccessible. No image descriptions or technical details have been inferred.
