# Week 10 practical assignments: Test and benchmark the messaging/API backend

[Lessons](README.md) · [Course home](../../README.md) · [Reference examples](../../examples/10-testing/README.md)

Work on your own local or explicitly authorized test systems with synthetic data. Commit your implementation and a short `lab-report.md` containing commands, results, failures, design decisions and limitations. Try the assignment before reading the hints. Never commit credentials.

### Lab A — Automated tests and architecture
Add Jest/Supertest unit and HTTP tests to the existing API. Add integration tests against a separate PostgreSQL database with migrations; include stock race, permissions, duplicate events, rollback and timeout. Add E2E registration→login→task/order→notification journey using a fake mailer. Inject repository, clock and notification strategy; show a factory, repository and observer example, and explain SOLID trade-offs.
### Lab B — Performance and CI quality
Configure ESLint/Prettier and coverage report. Run supplied k6 local script with your own test server; record p50/p95/p99, throughput, errors and system saturation. Test at two workloads and compare caching on/off, with the same data/hardware. Report which bottleneck you observed and one improvement. Test assertions and workload must match the contract; do not use real third-party services.
### Acceptance criteria
- [ ] Unit, integration and E2E tests; independent test DB, fixtures and mocks; critical negative cases; lint/format and coverage report.
- [ ] Repeatable benchmark with exact commands, hardware, workload, percentile/error/throughput results and limitations; no invented metrics.
### Hints and solution approach
Run the dependency-free Node test example first, then use Jest/Supertest on your actual app. Use k6 checks plus thresholds; report failure if thresholds are not met. Do not confuse coverage with quality.

### Self-review
Explain the problem each implemented component solves, one alternative, one failure case and how your tests demonstrate correctness. Mark unfinished or simulated steps explicitly.
