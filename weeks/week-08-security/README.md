# Week 08: Backend and API security

[Course home](../../README.md) · [Weekly assignments](ASSIGNMENTS.md) · [Example code](../../examples/07-auth/README.md)

**Study plan:** Read the concepts in order; reproduce examples; complete the labs; then explain trade-offs and failure cases without notes. The later paragraphs of each topic move from fundamentals to operational considerations.

## Learning objectives

- OWASP Top 10
- SQL injection prevention
- Cross-site scripting (XSS)
- Cross-site request forgery (CSRF)
- Server-side request forgery (SSRF)
- Broken object-level authorization (BOLA)
- Rate limiting
- Brute-force protection
- Secure cookies and security headers
- Secrets management
- Secure file uploads
- Audit logs and dependency scanning

## OWASP Top 10

OWASP publishes awareness lists for web and API risks. Treat these as starting points, not a complete security checklist: authorization failures, injection, insecure design/configuration, cryptographic weaknesses, authentication issues, dependency and integrity risks, logging gaps and SSRF are important categories to study. Threat-model assets, trust boundaries and attackers. Example: even an API with correct authentication may leak other users' data via missing ownership checks. Consult the current OWASP Web and API Top 10 lists rather than treating a past edition's numbering as permanent. Test only systems you own or are authorized to test.

## SQL injection prevention

Injection happens when untrusted input becomes executable SQL rather than data. Use parameterized queries (`SELECT * FROM users WHERE email=$1` with a separate email argument), ORM parameter binding and allowlisted dynamic identifiers. Do not construct SQL by string interpolation from user input. Escaping manually is fragile. Use a least-privileged database account and avoid exposing SQL error details. Test with harmless punctuation-containing input in a local database to confirm it is treated as data.

## Cross-site scripting (XSS)

XSS occurs when untrusted content is executed as script in a user's browser. Stored XSS persists content; reflected XSS returns it from a request; DOM-based XSS happens in browser logic. Output-encode according to context, use safe DOM APIs, avoid raw HTML rendering, and sanitize rich HTML with a maintained library when necessary. A Content Security Policy is defense in depth, not a substitute for encoding. HttpOnly cookies prevent direct script reads but malicious scripts may still perform actions as the user. JSON APIs can contribute to XSS if their data is rendered unsafely by clients.

## Cross-site request forgery (CSRF)

A malicious site can cause a victim browser to send a request with automatically attached cookies. The victim may be logged in even though the request did not originate from their application. Use anti-CSRF tokens bound to the session, appropriate SameSite cookies and Origin checks for sensitive actions. Avoid state changes via GET. CORS alone is not protection because some cross-origin requests can still be sent. Authorization header tokens explicitly attached by client JavaScript have a different CSRF exposure but remain vulnerable to token theft/XSS.

## Server-side request forgery (SSRF)

SSRF occurs when an attacker influences a server's outbound request destination, potentially reaching internal services or metadata endpoints. Example: an image-fetch API that accepts arbitrary URLs may access a private network. Prefer a fixed allowlist and restricted outbound networking; validate scheme, host, resolved IPs and redirects, reject private/loopback/link-local ranges where not intended, and prevent DNS rebinding through trusted resolution/connect behavior. Apply timeouts and response limits. Do not rely on a string prefix check. Never access internal networks as part of an unauthorized test.

## Broken object-level authorization (BOLA)

BOLA occurs when a caller can access another object's data by changing its identifier. A login check alone is insufficient. Example: user A requests `/orders/42` owned by user B; the server should query with both order ID and authorized user/tenant and deny otherwise. Apply checks to nested objects, list filters, exports, bulk endpoints and mutations. UUIDs reduce guessability but do not provide authorization. Test with two synthetic users and verify cross-user operations fail consistently.

## Rate limiting

Rate limiting bounds requests or cost over time. Fixed windows are simple but allow bursts across boundaries; sliding windows smooth them; token buckets permit controlled bursts. Choose keys (account, IP, API key, endpoint) and costs according to abuse risks; IP-only limits can penalize shared NAT users. Return 429 and Retry-After when appropriate. A shared Redis atomic operation/Lua script can coordinate limits across replicas. Plan for storage outages explicitly; fail-open and fail-closed have different security/availability trade-offs.

## Brute-force protection

Login and OTP endpoints need attempt limits, progressive delays, suspicious activity monitoring and protection against distributed guessing. Avoid indefinite account lockouts that attackers can trigger against victims. Combine account-based and source-based controls, generic login errors and MFA where appropriate. Use password-hashing work factors that resist offline cracking without making online denial of service trivial. Rate-limit expensive hash operations before verification. Do not distinguish nonexistent accounts through obvious error messages or timing where practical.

## Secure cookies and security headers

Set cookie flags appropriate to the application: Secure, HttpOnly, SameSite, limited path/domain, and expiration. Use HSTS on HTTPS-only domains after checking deployment implications; CSP to limit script/resource execution; frame-ancestors to resist clickjacking; X-Content-Type-Options: nosniff; and a suitable Referrer-Policy. Helmet can set many headers for Express; configure rather than blindly relying on defaults. Security headers protect browser behavior, not backend authorization. Test actual response headers over HTTPS.

## Secrets management

Secrets include database passwords, signing keys and provider credentials. Keep them out of source, images, logs and client bundles. Use managed secret storage or secure deployment injection, least-privileged access, auditability and rotation. Commit only placeholders; `.gitignore` does not remove a secret already committed. If exposed, revoke/rotate it immediately and investigate access; history cleanup alone is insufficient. Use different credentials for development and production and avoid long-lived cloud keys where workload identity is available.

## Secure file uploads

Restrict allowed size and types, validate content rather than extension alone, generate unique names, and store files outside executable paths or in a private object bucket. Authorize upload and download separately. Use streaming limits and quotas to prevent memory/disk exhaustion. Treat compressed archives and document parsing as risky; use safe parsers, sandboxing and decompression bounds. Scan/quarantine as required and serve untrusted active content with safe headers or isolated origins. Never trust the original filename as a filesystem path.

## Audit logs and dependency scanning

An audit log records security-relevant actions: who did what, when, to which resource, and outcome. Protect integrity and access, redact secrets, define retention and correlate with request IDs. Audit events differ from debug logs; failed authorization and admin changes are important. Dependency scanning (`npm audit`, Dependabot or similar) identifies known vulnerable packages; review exploitability and apply tested fixes, not automatic breaking upgrades. Lock dependencies, review CI permissions and use least privilege. Scanning does not prove code is secure.

## Further reading

[OWASP Web Top 10](https://owasp.org/www-project-top-ten/) · [OWASP API Security](https://owasp.org/www-project-api-security/) · [Cheat sheets](https://cheatsheetseries.owasp.org/)

## Finish the week

Complete [the assignments and acceptance criteria](ASSIGNMENTS.md). Update [your progress](../../PROGRESS.md).
