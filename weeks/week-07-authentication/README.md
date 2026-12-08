# Week 07: Authentication and authorization

[Course home](../../README.md) · [Weekly assignments](ASSIGNMENTS.md) · [Example code](../../examples/07-auth/README.md)

**Study plan:** Read the concepts in order; reproduce examples; complete the labs; then explain trade-offs and failure cases without notes. The later paragraphs of each topic move from fundamentals to operational considerations.

## Learning objectives

- Authentication vs authorization
- Password hashing with Argon2 or bcrypt
- Session-based authentication
- JWT structure and verification
- Access and refresh tokens
- Token rotation and revocation
- OAuth 2.0
- OpenID Connect
- Google login
- Role-based access control (RBAC)
- Email verification
- Password reset and OTP systems

## Mental model

```mermaid
sequenceDiagram
 participant C as Client
 participant A as Auth API
 participant D as Session store
 C->>A: Login
 A->>D: Verify and create session
 A-->>C: Session cookie or tokens
 C->>A: Protected request
 A->>D: Check session and authorization
 A-->>C: Authorized response
```

## Authentication vs authorization

Authentication establishes who a caller is; authorization determines what that identity may do. A valid login does not allow a user to read another user's order. Enforce resource ownership and tenant scope in server queries, e.g. `WHERE id=$1 AND user_id=$2`. Deny by default and distinguish invalid credentials (401) from authenticated-but-forbidden access (403), or use 404 when concealing resource existence is appropriate. Never trust roles or user IDs supplied in an unverified request body.

## Password hashing with Argon2 or bcrypt

Password hashing stores a one-way, salted, deliberately expensive verifier instead of plaintext or reversible encryption. Argon2id is a strong default; bcrypt is a common alternative with input-length limitations that must be respected. Libraries generate unique salts; tune memory/time/work factors using your hardware and current security guidance. Verify with the library, use rate limits and do not expose hashes in responses. Example: two users with the same password should have different stored hashes because salts differ. Rehash on successful login when work parameters need upgrading. Never implement custom cryptography.

## Session-based authentication

Generate a cryptographically random session identifier after verifying login, store a server-side session with user, expiration and revocation state, and send the identifier in an HttpOnly, Secure, appropriately SameSite cookie over HTTPS. Rotate the session ID at login or privilege elevation to prevent session fixation. Logout destroys the session. A shared session store supports multiple replicas; expiration and cleanup matter. Cookie-authenticated writes require CSRF protection as applicable. Sessions make immediate revocation straightforward compared with self-contained access tokens.

## JWT structure and verification

A typical signed JSON Web Token contains base64url-encoded header, payload and signature. The signature protects integrity, not secrecy: anyone holding the token can decode the payload. Verify signature with a trusted key and allowed algorithm, check expiration, issuer, audience, not-before and relevant subject claims. Never accept an unverified decoded token or arbitrary algorithm/key supplied by the attacker. Avoid confidential data in tokens. A signed role claim can become stale; short lifetimes and revocation/authorization checks mitigate this. A JWT is a format, not a complete authentication architecture.

## Access and refresh tokens

Access tokens are short-lived credentials used to call APIs. Refresh tokens are longer-lived credentials used to obtain new access tokens; keep them protected and do not send them to every resource endpoint. Example: a 10-minute access token expires while a session-bound refresh token can request a new one. Choose lifetimes based on risk, not a universal number. Browser storage decisions involve XSS and CSRF trade-offs; a server-managed session/BFF may be simpler for a web app. Mobile apps should use platform secure storage.

## Token rotation and revocation

Refresh token rotation replaces a used token with a new one and invalidates the old one. Store token hashes, expiration, session/family ID and revocation state; perform rotation atomically. Reuse of a previously consumed token may indicate theft, and policy can revoke that family. Handle legitimate concurrent refresh requests deliberately. Logout and password reset may revoke active refresh sessions. Short-lived self-contained access tokens remain valid until expiry unless you check revocation or a session version. Do not claim instant logout everywhere without implementing it.

## OAuth 2.0

OAuth is an authorization framework that lets a client receive limited access to a resource server on behalf of a user or itself. Actors: resource owner, client, authorization server and resource server. In authorization code with PKCE, the client sends a code challenge, receives a short-lived authorization code, and exchanges it with the verifier for tokens. State binds the flow to the initiating browser; exact redirect URI validation matters. Avoid deprecated or insecure flows for new applications. OAuth by itself is not a standardized user identity protocol.

## OpenID Connect

OIDC extends OAuth 2.0 with authentication semantics. Request the `openid` scope; an ID token conveys identity claims from the identity provider. Validate issuer, signature, audience, expiry and nonce where required by the flow; use provider discovery and trusted key rotation. An ID token is for the client, not a general API access token. Use the stable issuer + subject pair as the external account identity rather than mutable email. Treat account linking as a security-sensitive operation.

## Google login

Register an OAuth/OIDC client with Google, configure exact callback URLs, use a maintained OIDC client library, and run authorization code + PKCE when appropriate. On callback, validate state and exchange the code server-side; validate the ID token and map issuer/subject to a local user. Create your own session/token for the application. Do not automatically link accounts solely because an email matches without appropriate verified-email and account-linking controls. Request minimal scopes and keep client secrets server-side. Follow Google's current official setup documentation for console steps.

## Role-based access control (RBAC)

Roles group permissions: admin can manage users; member can edit their own tasks; auditor can read reports. Map roles to explicit permission checks and verify ownership/tenant boundaries separately. Avoid scattered `if(admin)` logic; use a central policy function and test permission matrices. A role stored in an old token may be outdated. For more complex policies, attribute-based access control uses resource and caller properties. Log privileged changes without exposing secrets.

## Email verification

Create a random single-use token with expiry, store its hash and associate it with the pending email/account. Send a link over email; consume it atomically and mark the email verified. Avoid revealing account existence in resend responses; rate-limit sends and invalidate superseded tokens where appropriate. Do not mark verified merely because a user entered an email address. Verification demonstrates access to a mailbox at that time, not legal identity. Avoid logging verification URLs or loading untrusted third-party resources on token pages.

## Password reset and OTP systems

For password reset, return a generic response regardless of account existence. Send a high-entropy, expiring, single-use reset token and store its hash. After successful reset, invalidate relevant sessions and notify the user. For numeric OTPs, use a cryptographic RNG, short expiry, strict per-account and per-source attempt limits, and atomic consumption; low entropy makes online guessing a serious risk. Store OTPs using a server-keyed verifier to resist offline guesses after a database leak. Never log codes or allow unlimited retries. Prefer phishing-resistant MFA where the threat model warrants it.

## Further reading

[OWASP authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) · [Google OIDC](https://developers.google.com/identity/openid-connect/openid-connect) · [OAuth security BCP](https://www.rfc-editor.org/rfc/rfc9700)

## Finish the week

Complete [the assignments and acceptance criteria](ASSIGNMENTS.md). Update [your progress](../../PROGRESS.md).
