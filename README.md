# Pesapal Developer Portal Rebuild

## Run the local preview

From this project directory, run:

```powershell
python server.py
```

Open <http://localhost:8000/>. The preview is local to this computer.

## Page-by-page project structure

- `index.html` is the homepage page file.
- `pages/integration/index.html` is the Integration page file.
- `pages/integration/page.css` contains styles used only by the Integration page.
- `pages/pos/api-reference/` contains the POS API Reference page and its isolated stylesheet.
- `pages/api3/<endpoint>/index.html` contains the API 3.0 overview and a separate file for each endpoint page; `pages/api3/api3.css` holds shared API documentation styles. A page that receives a distinct layout also gets its own `pages/api3/<endpoint>/page.css` so layout changes stay isolated.
- `components/assistant-widget.html` is the shared Pesapal assistant UI mounted by built pages.
- `styles.css` and `app.js` contain shared site styles and behavior.
- `server.py` maps original public routes to their local page files. Routes that are not built yet receive a local pending page.
- The RegisterIPNURL page submits credentials to Pesapal's documented token and registration endpoints through the local server; credentials are cleared after each request and not written to disk.
- `docs/homepage-content-inventory.md`, `docs/integration-page-inventory.md`, `docs/api3-content-inventory.md`, and `docs/api2-content-inventory.md` record verified source content and unknowns separately.
- `docs/api3-parity-review.md` records the source comparison and checks for the API3 pages. `docs/pos-content-inventory.md` and `docs/pos-parity-review.md` record the POS API Reference source and local page. API2 work remains deferred; review POS and continue with Wireless Connection.
- `docs/PORTAL_MASTERPLAN.md` tracks modules and proposed product enhancements.

When a new page is approved, create a folder under `pages/<route-name>/` for its HTML and page-specific CSS. Keep shared navigation and common styles in the existing shared files, add the original route to `PAGE_FILES` in `server.py`, and create/update a source inventory before implementing technical content.

## AI assistant

The homepage, Integration page, and API 3.0 assistants use the OpenAI Responses API from the Python backend and read only the verified inventory section for the current page. Set `OPENAI_API_KEY` in the server process environment before restarting `python server.py`. Never put API credentials in frontend files or commit them. The assistants remain disabled if no key is configured. Other technical documentation must be verified and added before the assistant answers from those pages.
