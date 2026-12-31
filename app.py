"""Production WSGI entry point for the Pesapal Developer Portal."""

from email.message import Message
from io import BytesIO
import html
import json
import mimetypes
import os
from pathlib import Path
from urllib.parse import unquote, urlsplit

from server import ASSET_SUFFIXES, PAGE_FILES, ROOT, ROUTE_TITLES, PortalHandler


API3_REFERENCE = "/how-to-integrate/e-commerce/api-30-json/api-reference"
API2_ROUTE_PREFIX = "/how-to-integrate/e-commerce/api-20-xml"


GET_API_ROUTES = {"/api/status", "/api/sandbox-credentials", "/api/sandbox-ipn-list", "/api/ipn-list", "/api/transaction-status"}
POST_LIMITS = {
    "/api/chat": 16000,
    "/api/request-token": 4096,
    "/api/request-sandbox-token": 4096,
    "/api/submit-order": 16000,
    "/api/register-ipn": 10000,
    "/api/submit-sandbox-order": 16000,
}
PUBLIC_ASSET_SUFFIXES = ASSET_SUFFIXES | {".html"}


class HandlerContext:
    """Provide the small request/response surface used by PortalHandler APIs."""

    def __init__(self, environ, body):
        self.headers = Message()
        for key, value in environ.items():
            if key.startswith("HTTP_"):
                self.headers[key[5:].replace("_", "-")] = value
        if environ.get("CONTENT_LENGTH"):
            self.headers["Content-Length"] = environ["CONTENT_LENGTH"]
        if environ.get("CONTENT_TYPE"):
            self.headers["Content-Type"] = environ["CONTENT_TYPE"]

        self.rfile = BytesIO(body)
        self.wfile = BytesIO()
        self.path = environ.get("PATH_INFO", "/")
        if environ.get("QUERY_STRING"):
            self.path += "?" + environ["QUERY_STRING"]
        self.command = environ.get("REQUEST_METHOD", "GET")
        self.status = 200
        self.response_headers = []

    def __getattr__(self, name):
        descriptor = PortalHandler.__dict__.get(name)
        if isinstance(descriptor, staticmethod):
            return descriptor.__func__
        value = getattr(PortalHandler, name)
        if hasattr(value, "__get__"):
            return value.__get__(self, type(self))
        return value

    def send_response(self, status, message=None):
        self.status = status

    def send_header(self, name, value):
        self.response_headers.append((name, value))

    def end_headers(self):
        pass


def _response(start_response, status, body, headers=(), method="GET"):
    status_text = f"{status} { _status_text(status) }"
    response_headers = list(headers)
    existing = {name.lower() for name, _ in response_headers}
    defaults = [
        ("X-Content-Type-Options", "nosniff"),
        ("Referrer-Policy", "strict-origin-when-cross-origin"),
        ("Permissions-Policy", "camera=(), microphone=(), geolocation=()"),
    ]
    response_headers.extend((name, value) for name, value in defaults if name.lower() not in existing)
    if not any(name.lower() == "content-length" for name, _ in response_headers):
        response_headers.append(("Content-Length", str(len(body))))
    start_response(status_text, response_headers)
    return [b"" if method == "HEAD" else body]


def _status_text(status):
    from http import HTTPStatus

    try:
        return HTTPStatus(status).phrase
    except ValueError:
        return "Unknown"


def _json_response(start_response, status, payload, method="GET"):
    body = json.dumps(payload).encode("utf-8")
    return _response(
        start_response,
        status,
        body,
        [("Content-Type", "application/json; charset=utf-8"), ("Cache-Control", "no-store")],
        method,
    )


def _fallback_page(route, query):
    if route == "/" and "Itemid=194" in query:
        title = "E-commerce"
    elif route == "/" and "Itemid=286" in query:
        title = "API 2.0 - XML"
    else:
        title = ROUTE_TITLES.get(route, "Pesapal Developer Community")

    shown_route = html.escape(route + (f"?{query}" if query else ""))
    if route == "/api3-demo-keys.txt":
        message = "Official public demo merchant credentials for Sandbox testing are available on request. They do not work with the live API."
        credential_control = (
            '<button class="fallback-original sandbox-credentials-toggle" type="button" '
            'aria-expanded="false" aria-controls="sandbox-credentials-panel">Show sandbox credentials</button>'
            '<section class="sandbox-credentials-panel" id="sandbox-credentials-panel" hidden>'
            '<p class="sandbox-credentials-status" role="status">Official Sandbox demo credentials.</p>'
            '<pre class="sandbox-credentials-output" data-credentials-output></pre></section>'
        )
    else:
        message = "This destination has not been rebuilt yet. Its original route is preserved, and verified content will be added when this page is in scope."
        credential_control = ""

    document = f"""<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{html.escape(title)} | Pesapal Developer Portal</title><link rel="stylesheet" href="/styles.css"></head>
<body><main class="route-fallback"><a class="fallback-brand" href="/">Pesapal Developer Community</a>
<p class="fallback-status">LOCAL PREVIEW · CONTENT PENDING</p><h1>{html.escape(title)}</h1><p>{html.escape(message)}</p>
<a class="fallback-original" href="/">Back to Developer Community</a>{credential_control}
<p class="fallback-route">Local route: {shown_route}</p></main><script src="/app.js"></script></body></html>"""
    return document.encode("utf-8")


def _public_file(route):
    normalized = route.rstrip("/") or "/"
    if normalized in PAGE_FILES and PAGE_FILES[normalized].is_file():
        return PAGE_FILES[normalized]

    requested = (ROOT / route.lstrip("/")).resolve()
    try:
        relative = requested.relative_to(ROOT)
    except ValueError:
        return None

    if any(part.startswith(".") for part in relative.parts):
        return None
    if relative.parts and relative.parts[0].lower() in {"docs", "__pycache__"}:
        return None
    if not requested.is_file() or requested.suffix.lower() not in PUBLIC_ASSET_SUFFIXES:
        return None
    return requested


def application(environ, start_response):
    method = environ.get("REQUEST_METHOD", "GET").upper()
    raw_path = environ.get("PATH_INFO", "/")
    route = unquote(urlsplit(raw_path).path)
    query = environ.get("QUERY_STRING", "")

    if method in {"GET", "HEAD"} and (
        (route in {"/", "/index.php"} and "Itemid=286" in query)
        or route == API2_ROUTE_PREFIX
        or route.startswith(API2_ROUTE_PREFIX + "/")
        or route == "/pages/api2"
        or route.startswith("/pages/api2/")
        or route == "/pages/samples-downloads"
        or route.startswith("/pages/samples-downloads/")
    ):
        return _response(start_response, 302, b"", [("Location", API3_REFERENCE), ("Cache-Control", "no-store")], method)

    if method == "GET" and route == "/healthz":
        return _response(start_response, 200, b"ok", [("Content-Type", "text/plain; charset=utf-8"), ("Cache-Control", "no-store")])

    if method == "GET" and route in GET_API_ROUTES:
        context = HandlerContext(environ, b"")
        PortalHandler.do_GET(context)
        return _response(start_response, context.status, context.wfile.getvalue(), context.response_headers)

    if method == "POST":
        if route not in POST_LIMITS:
            return _json_response(start_response, 404, {"error": "Not found"}, method)
        try:
            size = int(environ.get("CONTENT_LENGTH") or "0")
        except ValueError:
            return _json_response(start_response, 400, {"error": "Request size is invalid."}, method)
        if size < 0:
            return _json_response(start_response, 400, {"error": "Request size is invalid."}, method)
        if size > POST_LIMITS[route]:
            return _json_response(start_response, 413, {"error": "Request size is invalid."}, method)
        body = environ["wsgi.input"].read(size) if size else b""
        context = HandlerContext(environ, body)
        PortalHandler.do_POST(context)
        return _response(start_response, context.status, context.wfile.getvalue(), context.response_headers, method)

    if route.startswith("/api/"):
        return _json_response(start_response, 404, {"error": "Not found"}, method)

    if method not in {"GET", "HEAD"}:
        return _response(start_response, 405, b"Method not allowed", [("Content-Type", "text/plain; charset=utf-8"), ("Allow", "GET, HEAD, POST")], method)

    is_homepage = route == "/" and "Itemid" not in query
    file_path = ROOT / "index.html" if is_homepage else _public_file(route)
    if file_path is not None and file_path.is_file():
        body = file_path.read_bytes()
        content_type = mimetypes.guess_type(file_path.name)[0] or "application/octet-stream"
        if content_type.startswith("text/") or content_type in {"application/javascript", "image/svg+xml"}:
            content_type += "; charset=utf-8"
        cache = "no-cache" if content_type.startswith("text/html") else "public, max-age=300"
        return _response(start_response, 200, body, [("Content-Type", content_type), ("Cache-Control", cache)], method)

    if Path(route).suffix.lower() in PUBLIC_ASSET_SUFFIXES:
        return _response(start_response, 404, b"Not found", [("Content-Type", "text/plain; charset=utf-8")], method)

    body = _fallback_page(route, query)
    return _response(start_response, 200, body, [("Content-Type", "text/html; charset=utf-8"), ("Cache-Control", "no-cache")], method)
