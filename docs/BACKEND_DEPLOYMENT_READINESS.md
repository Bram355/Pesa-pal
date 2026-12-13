# Backend deployment readiness

## Current state

`server.py` is a local preview server built on Python's standard-library `http.server`. It serves the portal and proxies selected requests to OpenAI and Pesapal. It binds to `127.0.0.1` and is suitable for local review, not direct public deployment.

The current backend has no database, account system, or persistent merchant credential storage. A database is not needed for the current read-only portal and request-proxy features.

## What is already implemented

- `GET /api/status` reports whether `OPENAI_API_KEY` is configured.
- `POST /api/chat` accepts bounded page-grounded assistant requests and calls the OpenAI Responses API.
- Sandbox tools fetch official demo credentials on demand and proxy token, IPN-list, and order requests to Pesapal Sandbox.
- `POST /api/register-ipn` proxies registration requests to the selected Pesapal environment.
- Request payloads are size-limited and validated; third-party calls have timeouts; API responses use `Cache-Control: no-store`.
- Merchant credentials are accepted for the request and are not intentionally written to project files.

## Required before public launch

1. **Choose the hosting target and domain.** Keep the Python application on a private process/network interface and put it behind the host's HTTPS proxy or load balancer.
2. **Replace the development server.** Run the application with a production-capable Python server/runtime supported by the selected host. Do not expose `http.server` directly to the internet.
3. **Configure secrets in the host.** `OPENAI_API_KEY` is optional and enables the assistant. `OPENAI_MODEL` is optional; the current default is `gpt-6.2-astra`. Never put secrets in frontend files, source control, or browser responses. Merchant credentials should remain request-scoped.
4. **Add abuse and spend controls.** Apply rate limits to `/api/chat` and Pesapal proxy endpoints at the edge or application layer. Set request and connection timeouts, concurrency limits, and an OpenAI spend alert/budget appropriate to the owner.
5. **Set origin policy.** Keep the frontend and API same-origin where possible. If they must use separate origins, allow only the exact production origin and the required methods and headers; do not enable wildcard credentialed CORS.
6. **Review data handling.** Ensure proxy/access logs do not record request bodies, authorization headers, tokens, consumer keys, or consumer secrets. Set log retention and error reporting without payment credentials.
7. **Add operations checks.** Provide a platform health check, monitor error rates and latency, and document a rollback and secret-rotation process. `/api/status` only reports assistant-key presence; it is not a full dependency health check.
8. **Run deployment validation.** After choosing a host, verify TLS, allowed origins, proxy limits, every API route, sandbox flows, error responses, and mobile pages in the deployed environment before announcing the URL.

## Hosting information needed for the final deployment plan

The remaining external decision is the hosting provider and public domain. Once those are known, map the provider's runtime, secret manager, TLS, edge rate limiting, logs, and health checks to the items above. Do not send API keys or merchant credentials in chat; configure them through the provider's secret settings.
