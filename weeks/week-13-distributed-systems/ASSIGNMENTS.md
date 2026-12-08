# Week 13 practical assignments: Scale and break a local system

[Lessons](README.md) · [Course home](../../README.md) · [Reference examples](../../examples/13-distributed/README.md)

Work on your own local or explicitly authorized test systems with synthetic data. Commit your implementation and a short `lab-report.md` containing commands, results, failures, design decisions and limitations. Try the assignment before reading the hints. Never commit credentials.

### Lab A — Scaling and consistency
Run two or three stateless app replicas behind Nginx; show requests distributed by replica ID. Kill one replica and measure error/recovery behavior under controlled load. Compare round robin vs least connections conceptually and with a test if practical. Run the consistent-hashing simulation, add a node and compare remapped keys with modulo hashing. Design a DB replication/read-after-write plan, a monthly partitioning strategy and a shard-key choice; optionally simulate lag with local fake replicas and label it simulation.
### Lab B — Resilience experiments
Create a local fake dependency that sometimes returns 503 or delays. Implement bounded timeout, retry with jitter, breaker and fallback. Test retry of a safe read and an idempotent write; show a stale lease-holder example and propose fencing or DB constraints. Simulate a network partition between two in-memory replicas, choose which operations reject vs accept conflicting writes and explain CAP/consistency. Design a public asset CDN cache policy that excludes private responses.
### Acceptance criteria
- [ ] Load distribution/failure results, remapping comparison, replication/partition/shard trade-offs, CAP and consistency explanation, CDN policy.
- [ ] Retry cannot run forever; breaker opens and recovers; timeout and duplicate effect tests; documented distributed-lock limitations and failure assumptions.
### Hints and solution approach
Use the hashing and bounded retry example; build a small deterministic failure simulator, then test actual local replicas. Separate simulated guarantees from measured deployment behavior. More replicas do not fix shared database bottlenecks.

### Self-review
Explain the problem each implemented component solves, one alternative, one failure case and how your tests demonstrate correctness. Mark unfinished or simulated steps explicitly.
