# Week 01 practical assignments: HTTP from scratch

[Lessons](README.md) · [Course home](../../README.md) · [Reference examples](../../examples/01-http/README.md)

Work on your own local or explicitly authorized test systems with synthetic data. Commit your implementation and a short `lab-report.md` containing commands, results, failures, design decisions and limitations. Try the assignment before reading the hints. Never commit credentials.

### Lab A — Observe real requests (30–45 min)
1. In browser developer tools, open Network and reload a site you are allowed to access. Record method, status, Content-Type, response size and whether a request was cached. Avoid recording cookies or tokens.
2. Run `dig example.com A`, `curl -I https://example.com`, and `curl -v https://example.com`. Draw DNS → TCP/TLS (or negotiated transport) → HTTP → response. Identify which output proves each step; do not assume the protocol.
3. Run the local reference server (`node server.mjs`), then use curl or Postman to request `/health`, an unknown route and an unsupported method. Inspect raw response headers.
### Lab B — Implement a raw server (90 min)
Extend the example: implement GET `/hello?name=...`, POST `/echo` with JSON validation and a 4 KB limit, GET `/health` and consistent 404/405 errors. Test valid input, malformed JSON, oversized payload, and unknown paths. Explain why GET should not create state.
### Acceptance criteria
- [ ] Server uses only the Node standard library; returns correct content type and statuses; oversized body returns 413; bad JSON returns 400.
- [ ] Evidence: sanitized curl output and a request flow diagram. Explain TCP vs UDP, DNS caching, TLS vs HTTP and cookies vs sessions.
### Hints and solution approach
Use `new URL(req.url, 'http://localhost')`, iterate request chunks asynchronously and enforce bytes before parsing; response helper sets status and content type. Do not use raw client-supplied host headers as a trusted base. See the example implementation.

### Self-review
Explain the problem each implemented component solves, one alternative, one failure case and how your tests demonstrate correctness. Mark unfinished or simulated steps explicitly.
