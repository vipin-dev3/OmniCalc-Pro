# Security Policy

## Scope

**OmniCalc Pro** is a client-side static web application with no backend server, user accounts, or private server-side secrets. All calculations execute locally in the browser, and user preferences/history are stored in `localStorage`. External network requests are limited to public read-only currency exchange endpoints (`open.er-api.com` and `api.exchangerate-api.com`).

## Supported Versions

| Version | Supported |
| :--- | :---: |
| `1.0.x` | ✅ |

## Reporting a Vulnerability

If you discover a security vulnerability (for example, in expression parsing, dependency supply chain, or XSS in rendering), please **do not** open a public issue with exploit details.

Instead, report it privately via GitHub's **Security → Advisories → Report a vulnerability** feature on `vipin-dev3/OmniCalc-Pro`. You can expect an acknowledgment within 72 hours.
