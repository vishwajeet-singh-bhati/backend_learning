# Week 14 practical assignments: Event-driven e-commerce

[Lessons](README.md) · [Course home](../../README.md) · [Reference examples](../../examples/14-events/README.md)

Work on your own local or explicitly authorized test systems with synthetic data. Commit your implementation and a short `lab-report.md` containing commands, results, failures, design decisions and limitations. Try the assignment before reading the hints. Never commit credentials.

### Lab A — Extract one useful worker/service
Start with the modular store. Identify order/inventory/payment simulation/notification boundaries and write an ADR. Run a gateway/proxy and stable service DNS. Use one real broker (RabbitMQ or Kafka) for an implementation, and compare the other in a small producer/consumer experiment or design exercise if resources are limited. Publish order events, configure acknowledgments, consumer groups or queues, retry limits and DLQ. Use synthetic payments only.
### Lab B — Correctness under failure
Write outbox row with the order transaction, relay after commit, deduplicate event IDs and apply consumer effects atomically. Kill the consumer after commit but before ack, restart, verify no duplicate effect. Simulate payment failure and compensate by releasing inventory with an idempotent Saga. Inspect DLQ and replay a corrected event. Define a Protocol Buffers reserve contract and implement a small gRPC client/server using official generated-code tooling. Run a local Kubernetes Deployment/Service with probes, scaling and rollout if feasible; otherwise use manifest validation and label as unexecuted.
### Acceptance criteria
- [ ] Order event persists even during broker outage; replay causes one effect; compensation restores stock; DLQ contains permanent failures and documented recovery process.
- [ ] Document message delivery semantics, sync/async trade-offs, both broker models, discovery and service boundaries; gRPC and Kubernetes practice/design evidence.
### Hints and solution approach
Use the supplied outbox SQL, consumer transaction, `.proto`, Kubernetes manifest and duplicate simulation as starting points. Build the real relay and broker integration according to its delivery model. Do not claim exactly-once external side effects.

### Self-review
Explain the problem each implemented component solves, one alternative, one failure case and how your tests demonstrate correctness. Mark unfinished or simulated steps explicitly.
