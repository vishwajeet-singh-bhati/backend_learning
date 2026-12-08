# System design template and worked starting sketches
For each case study write: requirements, explicit load/storage assumptions, API contracts, schema/indexes, diagram, read/write flow, consistency, security, failure matrix, observability, SLO/RPO/RTO, cost and scaling triggers.

| Case | Start simple | Key correctness or scaling question |
|---|---|---|
| URL shortener | API + relational links + optional cache | Unique code, expiry, ownership, abuse, hot redirects |
| Messaging | Messages DB + websocket gateway + catch-up API | Membership, per-conversation ordering, offline replay, duplicates |
| Video | Upload API + private object store + transcode workers + CDN | Upload validation, asynchronous status, bitrate variants, bandwidth |
| Ride booking | Trip DB + geospatial driver index + matching worker | Location freshness, exclusive driver assignment, cancellation races |
| Payment simulation | Ledger + idempotent operations + outbox | Integer money, balanced entries, reconciliation and ambiguous timeouts |
| Scheduler | Jobs DB + scheduler + queue + workers | Lease expiry, fencing, retries, recurring deduplication and missed runs |

## Worked URL shortener starting point
Assume 1 million redirects/day ≈ 11.6 requests/s on average; 10× peak ≈ 116/s. Start with a DB unique index on code; create returns 201, redirect returns 302, expired/missing returns 404 or 410 by policy. Use code collision retry with a unique constraint. Cache only public redirect data if allowed; set expiry and invalidate disabled links. Use 99.9% request success as an example target, not a measurement. Failure example: cache outage falls back to bounded DB traffic; DB outage returns 503 for uncached lookups. Benchmark before adding replicas. In the lab implement this and flesh out all six designs.
