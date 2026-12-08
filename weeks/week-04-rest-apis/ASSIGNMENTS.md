# Week 04 practical assignments: Task management REST API

[Lessons](README.md) · [Course home](../../README.md) · [Reference examples](../../examples/03-04-api/README.md)

Work on your own local or explicitly authorized test systems with synthetic data. Commit your implementation and a short `lab-report.md` containing commands, results, failures, design decisions and limitations. Try the assignment before reading the hints. Never commit credentials.

### Lab A — Complete and document the API
Add list, get, create, patch and delete. Implement page size 1–100, offset or cursor, status filtering, allowlisted sorting and search. Add v1 paths and an OpenAPI spec with response codes. Configure explicit browser origins; test allowed/disallowed origins and explain why curl is not blocked by CORS. Include an authorized small-file upload/download design; implement in a private local folder using a maintained multipart parser and size limit.
### Lab B — Retries and API correctness
Implement POST idempotency keys in the teaching API, reject reused keys with changed bodies, document expiry and limitations. Submit two identical concurrent requests and show one created task. Add a 204 delete response without body and a consistent 409 error. Design persistent key storage for week 5. Test pagination with inserts and compare offset/cursor behavior.
### Acceptance criteria
- [ ] CRUD, filtering, sorting, search, bounded pagination, versioning, documented errors, CORS and safe file handling demonstrated.
- [ ] Same key/same body returns the same result; different body fails. Explain why in-memory keys do not survive process restart or replicas.
### Hints and solution approach
Use the included in-memory task API as a baseline, and extend it with cursor pagination, durable storage, upload/download and user-scoped keys. Include an OpenAPI entry for each new endpoint and add tests for authorization once week 7 is complete.

### Self-review
Explain the problem each implemented component solves, one alternative, one failure case and how your tests demonstrate correctness. Mark unfinished or simulated steps explicitly.
