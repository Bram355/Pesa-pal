# Backend deployment readiness

## Current state

`server.py` is the local preview server built on Python's standard-library `http.server`. It binds to `127.0.0.1` and is suitable for local review.

`app.py` is the production WSGI entry point. It serves the same local pages and dispatches the existing API handlers through a WSGI interface. `requirements.txt` pins Gunicorn, the production WSGI server. On Render, use `pip install -r requirements.txt` as the build command and `gunicorn app:application --bind 0.0.0.0:$PORT --workers 2 --timeout 60` as the start command. The app includes `/healthz` for the platform health check.

The current backend has no database, account system, or persistent merchant credential storage. A database is not needed for the current read-only portal and request-proxy features.

## What is already implemented

- `GET /api/status` reports whether the selected provider key is configured.
- `POST /api/chat` accepts bounded page-grounded assistant requests and calls Gemini or OpenAI from the server.
- Sandbox tools fetch official demo credentials on demand and proxy token, IPN-list, and order requests to Pesapal Sandbox.
- `POST /api/register-ipn` proxies registration requests to the selected Pesapal environment.
- Request payloads are size-limited and validated; third-party calls have timeouts; API responses use `Cache-Control: no-store`.
- Merchant credentials are accepted for the request and are not intentionally written to project files.

## Required before public launch

1. **Choose the hosting target and domain.** Keep the Python application on a private process/network interface and put it behind the host's HTTPS proxy or load balancer.
2. **Configure a production service.** Deploy `app:application` with Gunicorn. Do not expose `server.py` or Python's `http.server` directly to the internet.
3. **Configure secrets in the host.** Gemini is the default: `AI_PROVIDER=gemini`, `GEMINI_API_KEY`, and optional `GEMINI_MODEL` (default `gemini-3.8-flash`). OpenAI can be selected with `AI_PROVIDER=openai`, `OPENAI_API_KEY`, and optional `OPENAI_MODEL`. Never put secrets in source control or browser responses. Merchant credentials should remain request-scoped.
4. **Add abuse and spend controls.** Apply rate limits to `/api/chat` and Pesapal proxy endpoints at the edge or application layer. Set request and connection timeouts and concurrency limits. Gemini free-tier availability and quota depend on account eligibility; avoid enabling billing if the goal is to remain free.
5. **Set origin policy.** Keep the frontend and API same-origin where possible. If they must use separate origins, allow only the exact production origin and the required methods and headers; do not enable wildcard credentialed CORS.
6. **Review data handling.** Ensure proxy/access logs do not record request bodies, authorization headers, tokens, consumer keys, or consumer secrets. Set log retention and error reporting without payment credentials.
7. **Add operations checks.** Provide a platform health check, monitor error rates and latency, and document a rollback and secret-rotation process. `/api/status` only reports assistant-key presence; it is not a full dependency health check.
8. **Run deployment validation.** After choosing a host, verify TLS, allowed origins, proxy limits, every API route, sandbox flows, error responses, and mobile pages in the deployed environment before announcing the URL.

## Hosting information needed for the final deployment plan

The repository now includes `render.yaml` for a personal, free Render preview. It uses the repository's `main` branch, Gunicorn WSGI entry point, and `/healthz` health check. It does not configure an AI key, a custom domain, or paid resources.

To create the preview, sign in to a personal Render account, choose **New > Blueprint**, connect `Bram355/Pesa-pal`, and approve the Blueprint. Render creates a temporary `onrender.com` address. The address is publicly reachable; free services can sleep when idle, so this is for personal review rather than production. No domain purchase or DNS change is needed for this step.

Before enabling AI or inviting public users, add endpoint rate limits and spend controls. Configure any API key only in Render's secret settings; do not send API keys or merchant credentials in chat.
