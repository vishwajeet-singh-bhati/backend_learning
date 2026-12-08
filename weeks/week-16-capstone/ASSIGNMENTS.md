# Week 16 practical assignments: Capstone: Sentinel MVP

[Lessons](README.md) · [Course home](../../README.md) · [Reference examples](../../examples/16-capstone/README.md)

Work on your own local or explicitly authorized test systems with synthetic data. Commit your implementation and a short `lab-report.md` containing commands, results, failures, design decisions and limitations. Try the assignment before reading the hints. Never commit credentials.

### Milestones (build incrementally)
Day 1: requirements, privacy threat model, HLD, schema and OpenAPI. Day 2: auth, device registration and event ingestion with idempotency and limits. Day 3: outbox/worker with deterministic classifier and persisted alerts. Day 4: alert listing, SSE/WebSocket and ownership checks. Day 5: integration/E2E/negative tests and retry/failure drills. Day 6: Compose deployment, observability, controlled load test and README. Day 7: review and release the MVP. Extend the deadline rather than skipping safety or tests.
### Acceptance criteria (release gate)
- [ ] Auth/RBAC and scoped device credentials; revoked device denied; cross-tenant data inaccessible; raw private traffic stays local; synthetic data only by default.
- [ ] Durable acceptance, event uniqueness, outbox, retry and idempotent worker; duplicates create at most one alert under the chosen version policy; broker interruption and recovery tested.
- [ ] Real-time alert and catch-up; retention and deletion policy; API documentation, migrations and synthetic data generator; no secrets committed.
- [ ] Automated tests, CI, Docker Compose, health/readiness, metrics/logs/traces, threat model, architecture decision records and benchmark report with measured results/limitations. Cloud optional.
### Hints and solution approach
Start with the included event schema, synthetic generator, SQL and design scaffold; reuse prior project modules rather than rewriting everything. Mock the classifier before integrating AI. Persist effects and deduplication in a single transaction, then acknowledge; monitor accepted-to-processed latency. If a stretch technology is not implemented, mark it as such rather than implying a production system exists.
### Stretch work after the MVP
Add independently scalable workers, Kafka replay, model versioning, consent-based device opt-in, tenant quotas, data partitioning, canary deployment, distributed tracing and a controlled load/failure test. Review privacy and model quality before any real deployment.

### Self-review
Explain the problem each implemented component solves, one alternative, one failure case and how your tests demonstrate correctness. Mark unfinished or simulated steps explicitly.
