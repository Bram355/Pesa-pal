# Backend deployment readiness

## Current state

`server.py` is the local preview server built on Python's standard-library `http.server`. It binds to `127.0.0.1` and is suitable for local review.

`app.py` is the production WSGI entry point. It serves the same local pages and dispatches the existing API handlers through a WSGI interface. `requirements.txt` pins Gunicorn, the production WSGI server. On Render, use `pip install -r requirements.txt` as the build command and `gunicorn app:application --bind 0.0.0.0:$PORT --workers 2 --timeout 60` as the start command. The app includes `/healthz` for the platform health check.

The current backend has no database, account system, or persistent merchant credential storage. A database is not needed for the current read-only portal and request-proxy features.

## What is already implemented

- `GET /api/status` reports whether the selected provider key is configured.
- `POST /api/chat` accepts bounded page-grounded assistant requests and calls Gemini or OpenAI from the server.
- Sandbox demo credentials are represented in server configuration from Pesapal's published test-data resource and are returned on request.
- Authentication, IPN-list, SubmitOrderRequest, and transaction-status proxies support both Sandbox and Live Pesapal endpoints. `POST /api/register-ipn` registers an IPN in the selected environment.
- Browser-tab session storage holds the short-lived bearer token, IPN ID, and latest order tracking ID for convenience. The portal does not persist merchant credentials, orders, or payment state on the server.
- Request payloads are size-limited and validated; third-party calls have timeouts; API responses use `Cache-Control: no-store`.
- Merchant credentials are accepted for the request and are not intentionally written to project files.

## Required before inviting public users or relying on Live payments

1. **Treat the current Render service as a preview.** It is publicly reachable and can proxy Live requests, but it is not a production payment application. Keep `app:application` behind Render's HTTPS proxy; do not expose `server.py` or Python's `http.server` directly to the public internet.
2. **Build a merchant callback/IPN receiver.** The portal can register an IPN URL but does not receive notifications, verify payment status on callback automatically, acknowledge notifications, or store transactions. A merchant app needs a publicly reachable handler, idempotent status verification, durable order records, and fulfillment rules.
3. **Configure secrets in the host.** Gemini is the default: `AI_PROVIDER=gemini`, `GEMINI_API_KEY`, and optional `GEMINI_MODEL` (default `gemini-3.6-flash`). OpenAI can be selected with `AI_PROVIDER=openai`, `OPENAI_API_KEY`, and optional `OPENAI_MODEL`. Never put secrets in source control or browser responses. Merchant credentials should remain request-scoped.
4. **Add abuse and spend controls.** Request bodies are bounded and provider calls time out, but there is no per-client rate limit. Add rate limits to `/api/chat` and Pesapal proxy endpoints at the edge or application layer. Set connection and concurrency limits. Gemini free-tier availability and quota depend on account eligibility; avoid enabling billing if the goal is to remain free.
5. **Set origin policy.** Keep the frontend and API same-origin where possible. If they must use separate origins, allow only the exact production origin and the required methods and headers; do not enable wildcard credentialed CORS.
6. **Review data handling.** Ensure proxy/access logs do not record request bodies, authorization headers, tokens, consumer keys, or consumer secrets. Set log retention and error reporting without payment credentials.
7. **Add operations checks.** Provide a platform health check, monitor error rates and latency, and document a rollback and secret-rotation process. `/api/status` only reports assistant-key presence; it is not a full dependency health check.
8. **Run deployment validation.** Verify TLS, allowed origins, proxy limits, every API route, Sandbox flows, Live behavior with merchant-owned credentials, error responses, and mobile pages before relying on the service for production payments.

## Hosting information needed for the final deployment plan

The repository now includes `render.yaml` for a personal, free Render preview. It uses the repository's `main` branch, Gunicorn WSGI entry point, and `/healthz` health check. It does not configure an AI key, a custom domain, or paid resources.

To create the preview, sign in to a personal Render account, choose **New > Blueprint**, connect `Bram355/Pesa-pal`, and approve the Blueprint. Render creates a temporary `onrender.com` address. The address is publicly reachable; free services can sleep when idle, so this is for personal review rather than production. No domain purchase or DNS change is needed for this step.

Before enabling AI or inviting public users, add endpoint rate limits and spend controls. Configure any API key only in Render's secret settings; do not send API keys or merchant credentials in chat.
