# Pesapal Developer Portal Rebuild

## Run the local preview

From this project directory, run:

```powershell
python server.py
```

Open <http://localhost:8000/>. If that port is occupied, set `$env:PORT = '8001'` before `python server.py` and open <http://localhost:8001/>. The preview is local to this computer.

The user walkthrough video is [`artifacts/portal-user-walkthrough.webm`](artifacts/portal-user-walkthrough.webm) and is served at `/artifacts/portal-user-walkthrough.webm` on the deployed portal.

## Page-by-page project structure

- `index.html` is the homepage page file.
- `pages/integration/index.html` is the Integration page file.
- `pages/integration/page.css` contains styles used only by the Integration page.
- `pages/pos/<page>/` contains each POS page and its isolated stylesheet. The Samples & Downloads index is in `pages/samples-downloads/`; Official Extensions documentation and the verified setup guides are in `pages/official-extensions/`; read-only Forum pages are in `pages/forum/`; the Recommended Integrators directory is in `pages/integrators/`; the local Sign-Up bridge is in `pages/signup/`.
- `pages/api3/<endpoint>/index.html` contains the API 3.0 overview and a separate file for each endpoint page; `pages/api3/api3.css` holds shared API documentation styles. Legacy API 2.0 page source remains in `pages/api2/` for reference but is not served by the portal.
- API 2.0 has been removed from portal navigation. Legacy API 2.0 URLs redirect to the API 3.0 reference.
- `components/assistant-widget.html` is the shared Pesapal assistant UI mounted by built pages.
- `styles.css` and `app.js` contain shared site styles and behavior.
- `server.py` maps original public routes to their local page files. Routes that are not built yet receive a local pending page.
- `app.py` is the production WSGI entry point. Install `requirements.txt`, then run `gunicorn app:application --bind 0.0.0.0:${PORT:-8000} --workers 2 --timeout 60` in a Linux host environment. `server.py` remains the local preview server.
- The Authentication and RegisterIPNURL pages send credentials through the server for the selected Sandbox or Live request. Merchant credentials are cleared from the form and are not intentionally persisted. Short-lived bearer tokens and registered IPN IDs are kept in the current browser tab so SubmitOrderRequest can select matching environment values.
- SubmitOrderRequest supports Sandbox and Live, with a confirmation before a Live order. GetTransactionStatus can check the latest order tracking ID from the same tab. These tools do not receive IPN callbacks or maintain an order database; a merchant application must provide its own public callback/IPN handler and durable payment records.
- Source inventories record verified content and unknowns separately: `docs/homepage-content-inventory.md`, `docs/integration-page-inventory.md`, `docs/api3-content-inventory.md`, `docs/api2-content-inventory.md`, `docs/samples-downloads-content-inventory.md`, and `docs/official-extensions-content-inventory.md`, `docs/forum-content-inventory.md`, `docs/integrators-content-inventory.md`, and `docs/signup-content-inventory.md`.
- `docs/api3-parity-review.md` records source comparison and checks for API3 pages. POS inventories and parity reviews are in the corresponding `docs/pos-*.md` files. Samples & Downloads, API 2.0, Official Extensions, the Forum, Recommended Integrators, and Sign-Up have source inventories and parity notes.
- `docs/PORTAL_MASTERPLAN.md` tracks modules and proposed product enhancements. `docs/PORTAL_PARITY_AUDIT.md` compares live portal coverage with the current local build and records remaining gaps. `docs/BACKEND_DEPLOYMENT_READINESS.md` lists the work required before public deployment.
- `docs/PROJECT_AUDIT.md` summarizes API tool coverage, production-readiness gaps, and the recommended next steps.

When a new page is approved, create a folder under `pages/<route-name>/` for its HTML and page-specific CSS. Keep shared navigation and common styles in the existing shared files, add the original route to `PAGE_FILES` in `server.py`, and create/update a source inventory before implementing technical content.

## AI assistant

The homepage, Integration, API 3.0, POS, and Samples & Downloads assistants read only the verified inventory section for the current page. The default provider is Gemini (`AI_PROVIDER=gemini`, `GEMINI_API_KEY`, optional `GEMINI_MODEL`, default `gemini-3.6-flash`); OpenAI remains available with `AI_PROVIDER=openai`, `OPENAI_API_KEY`, and optional `OPENAI_MODEL`. Never put API credentials in frontend files or commit them. The assistant remains disabled if its provider key is missing. Gemini's free tier has eligibility and rate limits, and Google may use free-tier submitted content to improve its products. Other technical documentation must be verified and added before the assistant answers from those pages.

## Backend deployment

`server.py` is for local preview and is not ready to expose directly to the public internet. See [`docs/BACKEND_DEPLOYMENT_READINESS.md`](docs/BACKEND_DEPLOYMENT_READINESS.md) for what is implemented and the deployment work required before launch.

For a personal Render preview, `render.yaml` defines a free web service with AI disabled. The current preview is deployed from the `main` branch at <https://pesapal-developer-portal-preview.onrender.com>. The preview uses Render's temporary `onrender.com` address; no custom domain is required.
