# Week 07 practical assignments: Reusable authentication service

[Lessons](README.md) · [Course home](../../README.md) · [Reference examples](../../examples/07-auth/README.md)

Work on your own local or explicitly authorized test systems with synthetic data. Commit your implementation and a short `lab-report.md` containing commands, results, failures, design decisions and limitations. Try the assignment before reading the hints. Never commit credentials.

### Lab A — Passwords, sessions and permissions
Create users with unique normalized login identifiers, hash passwords using a maintained Argon2id or bcrypt library, implement login/logout with generic errors and session rotation, HttpOnly cookie flags and expiry. Add user/admin roles plus ownership checks on `/tasks/:id`. Store session tokens as hashes and keep real secrets out of the repo.
### Lab B — Tokens and identity provider
Implement short-lived signed access tokens using a maintained JOSE library; verify issuer/audience/algorithm/expiry. Implement atomic single-use refresh rotation and revoke a token family after detected replay. Build verification and password reset using random tokens and a fake email adapter. Add OTP attempt limits and expiration. Configure Google OIDC only using a test account and registered callback; use authorization code + PKCE, state and nonce as applicable, and map issuer/subject to local identity. If you cannot configure Google, build a documented mock provider flow and label it mock.
### Acceptance criteria
- [ ] Wrong password, expired/revoked token, cross-user access, regular user admin attempt, repeated reset token and replayed refresh token are denied.
- [ ] Explain session vs JWT, OAuth vs OIDC; include test matrix and sequence diagrams. No plaintext passwords, token values or real credentials in logs.
### Hints and solution approach
The standard-library token helper demonstrates secure random generation, digest storage and constant-time comparison. It is not a full auth server; use a maintained password hashing and JOSE library. Put refresh consume + replacement in one DB transaction and test races. Use a fake email sink; avoid real messages in automated tests.

### Self-review
Explain the problem each implemented component solves, one alternative, one failure case and how your tests demonstrate correctness. Mark unfinished or simulated steps explicitly.
