# Week 08 practical assignments: API security hardening

[Lessons](README.md) · [Course home](../../README.md) · [Reference examples](../../examples/07-auth/README.md)

Work on your own local or explicitly authorized test systems with synthetic data. Commit your implementation and a short `lab-report.md` containing commands, results, failures, design decisions and limitations. Try the assignment before reading the hints. Never commit credentials.

### Lab A — Local threat model and defense
Draw trust boundaries for the auth + task API. Test only your own local service. Create two test users and exercise BOLA on all object operations. Send benign malformed input and punctuation to parameterized DB queries; check no unauthorized data is returned. Verify cookie flags, CORS configuration, CSRF defenses on cookie-auth writes, safe HTML rendering and security headers. Implement a fixed-window or token-bucket limiter and generic login errors.
### Lab B — File, URL and supply-chain controls
Review upload endpoint: verify size/type/content, store private random names, test rejected files with synthetic data. Design an outbound URL fetch feature restricted to an allowlisted mock service; test disallowed destinations with validation tests, not real internal network requests. Run dependency audit; record findings, update dependencies deliberately and rerun tests. Add secret placeholders and audit events for failed access and admin changes.
### Acceptance criteria
- [ ] A threat model lists each risk and mitigation; automated negative tests cover injection, BOLA, CSRF, rate limiting, upload limits and auth failures; XSS and SSRF mitigations are documented and tested locally where applicable.
- [ ] No credentials in Git/logs, audit trail has actor/action/outcome, dependency findings triaged. Security report states residual risks and that tests are not proof of security.
### Hints and solution approach
Prefer allowlists, prepared statements, authorization scoped to the data query, secure browser defaults and least privilege. Check the official OWASP API and web cheat sheets for implementation specifics. Rate limit before expensive authentication work.

### Self-review
Explain the problem each implemented component solves, one alternative, one failure case and how your tests demonstrate correctness. Mark unfinished or simulated steps explicitly.
