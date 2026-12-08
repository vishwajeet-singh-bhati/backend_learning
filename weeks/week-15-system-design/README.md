# Week 15: System design and reliability

[Course home](../../README.md) · [Weekly assignments](ASSIGNMENTS.md) · [Example code](../../examples/15-design/README.md)

**Study plan:** Read the concepts in order; reproduce examples; complete the labs; then explain trade-offs and failure cases without notes. The later paragraphs of each topic move from fundamentals to operational considerations.

## Learning objectives

- Functional and non-functional requirements
- Capacity estimation
- High-level design (HLD)
- Low-level design (LLD)
- API design
- Database design
- Identifying system bottlenecks
- Availability and reliability
- SLA, SLO and SLI
- Disaster recovery
- Cost vs performance trade-offs
- Failure scenario analysis

## Functional and non-functional requirements

Functional requirements describe behavior (users can shorten URLs, follow redirects, and delete their own links). Non-functional requirements specify qualities such as latency, availability, security, durability, throughput, privacy and cost. Ask about actors, scale, retention, failure tolerance and abuse. Example: redirect p95 under 100 ms under a specified workload, no unauthorized edits, and link data recoverable within an agreed RPO/RTO. Avoid vague requirements such as 'fast and scalable'. Separate must-have features from optional features.

## Capacity estimation

Estimate orders of magnitude with explicit assumptions. Example: 1 million daily active users × 20 requests = 20 million requests/day; divide by 86,400 ≈ 232 average req/s; a 5× peak factor ≈ 1,160 req/s. If 100,000 records/day × 1 KB = 100 MB/day, one year ≈ 36.5 GB raw before indexes, replicas, backups and metadata. Estimate bandwidth from payload size × throughput. Validate with measurements; peaks, skew and retention matter more than precise-looking guesses. State decimal vs binary units consistently.

## High-level design (HLD)

HLD describes major components, interactions, data stores and trust/failure boundaries. Start with a client → API → service → database design, add cache/queue/replicas only for identified needs. Draw read/write flows, asynchronous events and failure handling. Example: URL shortener uses an API, link store, cache for popular redirects and optional analytics queue. Explain trade-offs and single points of failure. A list of technologies is not an architecture; show how requests and data move.

## Low-level design (LLD)

LLD specifies modules, interfaces, classes/functions, state transitions and algorithms. For URL creation: validate URL and policy, generate code, insert with uniqueness constraint, retry collision, return code. Define repository interfaces, domain errors, transaction boundaries and concurrency behavior. Use sequence diagrams and state machines when helpful. Avoid over-engineering tiny components; provide enough detail to implement and test. HLD and LLD should agree on ownership and guarantees.

## API design

Define resource paths, methods, input/output schemas, authentication, authorization, error codes, pagination and idempotency. Example: POST `/v1/links` creates a link, GET `/{code}` redirects, DELETE `/v1/links/{id}` disables an owned link. Specify status codes, redirect caching, expiry semantics and limits. Version incompatible changes; document with OpenAPI. Consider abuse (malicious links, spam) and operational constraints. APIs are long-lived contracts; clients should not depend on internal table structure.

## Database design

Choose stores based on invariants and access patterns. Model keys, relationships, indexes, uniqueness, transactions and retention. Example: links table `(id, owner_id, code UNIQUE, destination, expires_at, status)` with an index for owner listings. Reads by code can use the unique index; analytics events can be separate. Identify hot keys and read/write ratio. Decide consistency requirements, backup/recovery and migration strategy. Do not assume sharding is necessary before measuring capacity.

## Identifying system bottlenecks

A bottleneck is a component limiting throughput or latency: CPU, memory, disk, network, locks, DB connections, queues or dependency time. Measure p95/p99, utilization, saturation, errors and traces. Example: adding API replicas worsens DB pool contention; EXPLAIN and pool wait metrics reveal the real limit. Optimize the limiting resource first, then measure again because the bottleneck moves. Use realistic workloads and controlled comparisons. Avoid optimizing solely by intuition or benchmarks with no user-visible relevance.

## Availability and reliability

Availability is the fraction of time/requests the system is usable according to a defined metric. Reliability is the ability to deliver correct service over time, including failure behavior and data integrity. A service returning HTTP 200 with wrong data is not reliable. Availability of serial dependencies can multiply under simplified independent-failure assumptions; shared failures invalidate naive calculations. Design redundancy, graceful degradation, backups and correctness checks. Specify what users experience during an outage, not just infrastructure uptime.

## SLA, SLO and SLI

An SLI is a measured indicator, e.g. successful eligible requests divided by eligible requests. An SLO is a target, e.g. 99.9% successful requests over 30 days. An SLA is a formal agreement with commitments and possibly remedies. A 99.9% time-based availability target over a 30-day month permits 43.2 minutes of downtime, but a request-based target has a different error budget. Define exclusions and measurement windows clearly. Use error budgets to balance release velocity and reliability; alert on burn rate rather than isolated noise.

## Disaster recovery

Disaster recovery restores service after serious loss. RPO specifies acceptable data loss; RTO specifies acceptable recovery time. Example: RPO 15 minutes, RTO 2 hours requires a recovery plan capable of meeting both, not just a nightly backup. Plan backups, restoration, failover, DNS/credential changes, dependency recovery and communication. Exercise restores in isolation and document actual recovery time. Multi-region architectures add cost and operational complexity; select according to risk and requirements.

## Cost vs performance trade-offs

More replicas, faster disks, caches and managed services can improve performance but increase direct cost and complexity. Estimate cost per request or workload using real measurements and current provider pricing before decisions. Example: cache popular redirects to reduce DB reads, but account for Redis cost, stale data and operational burden. Prefer simple architecture that meets SLOs; optimize high-cost queries and right-size resources before adding layers. Consider engineering time, data transfer, storage growth and idle capacity. Document why a cheaper alternative was rejected.

## Failure scenario analysis

List dependencies, failure modes, detection, user impact, mitigation and recovery. Examples: DB unavailable → readiness fails and API returns bounded 503; broker unavailable → outbox accumulates and alert fires; duplicate event → uniqueness deduplication prevents extra effect; stale cache → invalidation/TTL limits impact. Test controlled failures and recovery, not just happy paths. Use fault trees/FMEA where useful, prioritizing severity and likelihood. Never promise fault tolerance without defining what remains correct and measuring it under failures.

## Further reading

[System Design Primer](https://github.com/donnemartin/system-design-primer) · [Google SRE books](https://sre.google/books/)

## Finish the week

Complete [the assignments and acceptance criteria](ASSIGNMENTS.md). Update [your progress](../../PROGRESS.md).
