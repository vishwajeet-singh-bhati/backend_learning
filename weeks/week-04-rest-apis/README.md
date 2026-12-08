# Week 04: Professional REST API development

[Course home](../../README.md) · [Weekly assignments](ASSIGNMENTS.md) · [Example code](../../examples/03-04-api/README.md)

**Study plan:** Read the concepts in order; reproduce examples; complete the labs; then explain trade-offs and failure cases without notes. The later paragraphs of each topic move from fundamentals to operational considerations.

## Learning objectives

- CRUD operations
- REST API naming conventions
- Pagination
- Filtering and sorting
- Searching
- API versioning
- Swagger and OpenAPI documentation
- CORS
- File uploads and downloads
- Consistent API response formats
- Idempotency fundamentals

## CRUD operations

Create, Read, Update and Delete are basic resource operations. For tasks: POST `/tasks` creates with 201, GET `/tasks` lists, GET `/tasks/:id` reads, PATCH updates selected fields, DELETE removes with 204. Store generated IDs on the server and validate ownership for every read or write. Return 404 if a record is missing and 409 for conflicts such as duplicate unique values. CRUD is not the whole domain: checkout, approval and cancellation often require explicit business workflows.

## REST API naming conventions

Use nouns for resource collections (`/orders`, `/orders/123/items`), plural consistently, clear identifiers, and standard HTTP semantics. A business command may be modelled as a resource (`POST /orders/123/cancellations`) when state transitions matter. Do not expose table names mechanically; design around client use cases. Use predictable field names and stable public contracts. Keep sensitive actions off GET endpoints even if a browser link would be convenient.

## Pagination

Offset pagination (`limit=20&offset=40`) is simple but large offsets can be slow and concurrent inserts can cause skips or duplicates. Cursor/keyset pagination uses the last ordered value(s), e.g. `WHERE (created_at,id) < ($1,$2) ORDER BY created_at DESC,id DESC LIMIT 21`; return 20 rows and a next cursor if a further row exists. Use a stable tiebreaker and matching index. Cap the page size, validate cursors and avoid exposing sensitive cursor contents. Cursor pagination is not a complete snapshot unless you provide snapshot semantics.

## Filtering and sorting

Filter by permitted fields (`status=done`); sort with an allowlist (`sort=createdAt&order=desc`). Parameterize values; SQL identifiers generally cannot be bound as ordinary value parameters, so map sort fields to trusted SQL fragments. Combine filters using well-defined AND/OR semantics. Example: select completed tasks in newest-first order. Keep database indexes aligned with common filters and ordering. Reject arbitrary field names instead of letting clients inject expressions.

## Searching

For small tables, case-insensitive substring matching can be enough; a leading wildcard often defeats a normal B-tree. PostgreSQL full-text search uses tokenized documents, queries and GIN indexes; trigram indexes help fuzzy or substring matching. Use external search infrastructure only when needs justify it. Example: a task search for `meeting` returns relevant titles, limited by authorization and page size. Escape or parameterize queries, cap query length and measure relevance and latency rather than returning every match.

## API versioning

An API contract includes fields, statuses, semantics and error shapes. Additive optional fields often remain compatible; removing or changing a field's meaning can break clients. A path version (`/api/v1`) is explicit; header/media-type versioning is another option. Keep old versions for an announced migration window, track usage and document deprecation. Do not version for every internal refactor. Test compatibility with representative clients.

## Swagger and OpenAPI documentation

OpenAPI describes paths, methods, schemas, authentication, parameters and responses in YAML or JSON. Swagger UI renders interactive documentation from an OpenAPI specification. Example: define POST `/tasks` with a required JSON title, response 201 and errors 400/401. Document pagination and error formats, not just happy paths. Treat the spec as a contract and validate it against implemented behavior. Protect interactive production docs if they expose sensitive capabilities; never embed real credentials.

## CORS

Cross-Origin Resource Sharing is a browser-enforced mechanism for allowing a page at one origin to read responses from another. An origin is scheme, host and port. A browser may send an OPTIONS preflight for a non-simple request. Configure allowed origins, methods and headers; with credentials, allow a specific origin rather than `*`. CORS is not authentication and does not stop curl or other servers from calling an endpoint. A simple cross-origin request may still reach the server even if the browser blocks reading the response; CSRF needs separate protection.

## File uploads and downloads

Multipart form uploads carry files and fields. Enforce byte limits, allowlisted types, inspect file contents where relevant, generate safe storage names, and store uploads outside executable/public paths. For larger uploads, use object storage with short-lived scoped signed URLs and validate completion. Downloads need authorization, appropriate Content-Type and Content-Disposition, and possibly range support. Stream rather than load large files into memory. Treat uploaded files as untrusted and quarantine/scan when needed. Never concatenate an arbitrary filename to a filesystem path.

## Consistent API response formats

Define predictable success and error schemas. Example success `{"data":{"id":1,"title":"Read"}}` and error `{"error":{"code":"VALIDATION_ERROR","message":"Invalid title"},"requestId":"..."}`. Alternatively adopt HTTP Problem Details (RFC 9457). Use real HTTP statuses rather than returning 200 for every error. A 204 response has no body. Distinguish list metadata (`nextCursor`) from resource data. Do not include stack traces or credentials; document error codes clients can depend on.

## Idempotency fundamentals

A retry may occur after the server commits but before the client receives a response. For non-idempotent POST operations, accept an idempotency key scoped to the user and operation; persist the key, a request fingerprint, and the result atomically with the operation. Reusing the key with a different payload should fail, often 409. Concurrent duplicates must not both create side effects. Set a retention policy and document it. For an order, two retries with the same key should create one order; distinct keys may create different orders. In-memory key storage is only a single-process demonstration.

## Further reading

[OpenAPI](https://spec.openapis.org/oas/latest.html) · [MDN CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)

## Finish the week

Complete [the assignments and acceptance criteria](ASSIGNMENTS.md). Update [your progress](../../PROGRESS.md).
