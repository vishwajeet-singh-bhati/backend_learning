# Week 16: Sentinel: distributed AI security monitoring platform

[Course home](../../README.md) · [Weekly assignments](ASSIGNMENTS.md) · [Example code](../../examples/16-capstone/README.md)

**Study plan:** Read the concepts in order; reproduce examples; complete the labs; then explain trade-offs and failure cases without notes. The later paragraphs of each topic move from fundamentals to operational considerations.

## Learning objectives

- Scope and functional requirements
- Architecture and contracts
- Data model and authorization
- API and worker implementation
- Testing, deployment and observability
- Capstone release and expert extension

## Mental model

```mermaid
flowchart TD
 A[Authorized devices] --> B[API and auth]
 B --> C[PostgreSQL event and outbox]
 C --> D[Relay and broker]
 D --> E[Classifier worker]
 E --> F[Persist alert]
 F --> G[Authenticated alert stream]
```

## Scope and functional requirements

Build a consent-based security event platform using synthetic device events first. A device registers to an account, authenticates, submits a minimal event (event ID, timestamp, type, model score, device ID), and sees only its own alerts. A background worker classifies an event using a deterministic baseline or optional Python model; an alert service persists results and streams notifications. Admin roles are explicitly scoped and audited. Keep raw messages, packet payloads and personally identifying content local by default; no real device collection without informed consent, retention and clear opt-out. A one-week capstone is an MVP; further hardening is a separate milestone.

## Architecture and contracts

Use TypeScript/Node/Express for the API, PostgreSQL as the durable source, Redis for cache/rate limits, one broker or durable queue for jobs, and an optional Python/FastAPI inference adapter. Start with a modular monolith plus worker; extract independently deployable services only after the baseline works. Request path: client → reverse proxy → API auth/validation → DB event + outbox transaction → relay → worker → persisted alert → authenticated SSE/WebSocket. Do not publish to the broker and database independently without accounting for partial failure. Use an event schema version and stable IDs for idempotency.

## Data model and authorization

Tables: users, devices(owner_id, status), events(device_id, external_event_id, type, occurred_at, received_at, score), alerts(event_id, severity, status), outbox(event_id, payload, published_at), processed_events(consumer, event_id), audit_log(actor, action, resource, outcome, time). Enforce unique `(device_id, external_event_id)` and unique alert per event/classifier version as appropriate. Index device/time and alert status queries. All user-facing queries scope by owner/tenant, and device credentials must be revocable. Avoid exposing sensitive raw payloads in events, logs or traces. Define deletion, retention, and model output semantics.

## API and worker implementation

Implement POST `/v1/devices`, POST `/v1/events` (202 with event ID after durable acceptance), GET `/v1/events?cursor=...`, GET `/v1/alerts`, PATCH `/v1/alerts/:id` and GET `/v1/stream`. Device authentication is separate from user sessions; scope credentials to a single device, store only verifier material and permit revocation. Validate event size/types/timestamp bounds; reject arbitrary model or command execution. Worker receives event, validates version, computes a score and transactionally records processed ID and alert. If inference times out, retry within a budget or mark failed; never silently mark success. Provide a mock inference provider to enable deterministic tests.

## Testing, deployment and observability

Write unit tests for classification/policy and validation, integration tests for idempotent event insertion and worker retry, and E2E tests from ingestion to alert. Test unauthorized cross-tenant reads, revoked device credentials, invalid inputs, DB/broker interruption and duplicate event delivery. Use local Compose first; cloud deployment is optional and requires cost/security checks. Add health/readiness endpoints, structured logs, request/trace IDs, metrics for ingestion latency/error rate, queue age, processing delay and alert counts. Load-test only your local/authorized test service and record p50/p95/p99, throughput, failures, hardware and configuration. Do not claim a throughput target was met without measured results.

## Capstone release and expert extension

Release an MVP with a README, architecture diagram, OpenAPI contract, migrations, synthetic event generator, tests, deployment instructions, threat model and measured benchmark report. Set example SLOs (e.g. p95 ingestion latency below 200 ms at a specified test arrival rate; 99% of accepted test events processed within 5 seconds) as targets, not results. Demonstrate recovery from a broker interruption and explain privacy limitations. Extensions: partition event data by time, separate inference workers, introduce model versioning and false-alert evaluation, implement outbox CDC, distributed tracing, feature flags and controlled canary rollout. Evaluate model quality separately from backend performance; neither a high model score nor a passing load test establishes real-world security effectiveness.

## Further reading

[FastAPI](https://fastapi.tiangolo.com/) · [OWASP cheat sheets](https://cheatsheetseries.owasp.org/)

## Finish the week

Complete [the assignments and acceptance criteria](ASSIGNMENTS.md). Update [your progress](../../PROGRESS.md).
