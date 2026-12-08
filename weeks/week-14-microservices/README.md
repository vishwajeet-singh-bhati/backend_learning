# Week 14: Microservices and event-driven architecture

[Course home](../../README.md) · [Weekly assignments](ASSIGNMENTS.md) · [Example code](../../examples/14-events/README.md)

**Study plan:** Read the concepts in order; reproduce examples; complete the labs; then explain trade-offs and failure cases without notes. The later paragraphs of each topic move from fundamentals to operational considerations.

## Learning objectives

- Modular monolith vs microservices
- Service boundaries
- API gateway
- Service discovery
- Synchronous vs asynchronous communication
- RabbitMQ
- Apache Kafka fundamentals
- Publish-subscribe pattern
- Message delivery guarantees
- Dead-letter queues
- Idempotent consumers
- Saga pattern
- Transactional outbox pattern
- gRPC and Protocol Buffers
- Kubernetes fundamentals

## Mental model

```mermaid
flowchart LR
 A[Order service] --> B[DB and outbox]
 B --> C[Relay]
 C --> D[Broker]
 D --> E[Inventory worker]
 D --> F[Notification worker]
```

## Modular monolith vs microservices

A modular monolith is one deployable application with clear internal feature boundaries. Microservices are independently deployable services communicating over networks, often owning their data. Monoliths simplify transactions, debugging and deployment; microservices enable independent scaling/team ownership but introduce network failures, contracts and operational cost. Start with a modular monolith and extract a service when measured needs justify it. Example: separate CPU-heavy report generation into a worker before splitting every CRUD module.

## Service boundaries

A service boundary should follow cohesive business capability and ownership of invariants, not one service per table. Domain-driven design uses bounded contexts with distinct models. Example: Order owns order state, Inventory owns reservations, Payment owns payment attempts; each exposes contracts rather than sharing unrestricted database tables. Avoid cyclic dependencies and chatty synchronous calls. Define data ownership, failure semantics, versioning and team responsibility. A service split without independent ownership/deployment benefits can become a distributed monolith.

## API gateway

An API gateway is an entry point that routes external requests, may terminate TLS, authenticate, rate-limit and compose APIs. It can centralize cross-cutting controls but must not be the only authorization layer: internal services should enforce their own permissions. Example: `/orders` routes to OrderService and `/products` to CatalogueService. Avoid putting all business logic in the gateway. Plan high availability, timeouts, limits and observability; gateway failure can affect many services. Distinguish gateway from a simple reverse proxy by the capabilities actually used.

## Service discovery

Services need to find endpoints whose addresses can change. DNS-based discovery, registries and orchestrator service abstractions publish stable names and healthy endpoints. Example: Docker Compose resolves `inventory` to the service address; Kubernetes Service DNS hides changing pods. Client-side discovery selects an endpoint; server-side discovery routes through a load balancer/proxy. Handle stale entries, health checks and DNS caching. Do not hardcode container IPs or assume discovery solves authentication and network policy.

## Synchronous vs asynchronous communication

Synchronous calls wait for a response (HTTP/gRPC), convenient when immediate results are required but vulnerable to cascading latency/failure. Asynchronous messages decouple producers and consumers, absorb bursts and support later processing, but introduce eventual consistency and queue management. Example: checkout may need synchronous inventory confirmation, while email is asynchronous. Define acknowledgments and status queries; avoid claiming an accepted job is completed. Use timeouts, backpressure, bounded queues and clear contracts. Async is not automatically faster end-to-end.

## RabbitMQ

RabbitMQ is a message broker commonly using exchanges, queues and bindings. Direct exchanges route exact keys; topic exchanges match patterns; fanout broadcasts to bound queues. Producers publish, consumers acknowledge after processing. Durable queues/messages, publisher confirms and appropriate replication improve reliability; exact guarantees depend on configuration. Prefetch limits unacknowledged deliveries per consumer. Example: order.created routes to a notification queue; a failed consumer can receive the message again. Use dead-letter routing and idempotent consumers, not infinite requeue loops.

## Apache Kafka fundamentals

Kafka stores ordered records in partitioned topic logs. Producers append records; consumers read by offset, and consumer groups distribute partitions among members. Ordering is guaranteed within a partition, not across the entire topic. A key such as order ID helps related events reach the same partition under stable partitioning. Retention permits replay independent of immediate consumption. Configure replication, acknowledgments and consumer offset commits; monitor lag and disk. Kafka is often useful for high-throughput event streams and replay, but a simple job queue may be easier for small workloads.

## Publish-subscribe pattern

A publisher emits an event without knowing every subscriber. Each interested subscriber receives it through its own subscription or consumer group. Example: order.created feeds email, fraud analysis and analytics independently. A work queue distributes one job among workers; pub-sub broadcasts logically to multiple subscriptions. Define event schemas, ownership and compatibility, and avoid leaking sensitive fields. Slow subscribers need backpressure/lag management. In-process event emitters are not durable; choose a broker when replay or reliability is required.

## Message delivery guarantees

At-most-once can lose messages but avoids broker-level redelivery; at-least-once can redeliver, so duplicates are expected; exactly-once semantics require a precisely defined boundary. Kafka transactions can support exactly-once processing in certain Kafka workflows, not arbitrary external email or payment side effects. Example: worker commits a DB update then crashes before ack, so the broker redelivers. Design idempotent effects, deduplication and reconciliation. Understand producer confirms, consumer acknowledgments, offset commits and failure windows separately.

## Dead-letter queues

A DLQ or dead-letter topic holds messages that cannot be processed after policy-defined attempts or routing conditions. Preserve original event ID, error classification, attempt history and timestamps without exposing secrets. Alert on growth, inspect root cause, fix code/data and replay carefully with the same idempotency key. Do not send temporary failures immediately to DLQ when retry is appropriate; distinguish permanent validation errors. A DLQ is not a disposal bin: define retention, ownership and recovery procedure.

## Idempotent consumers

An idempotent consumer can handle repeated event delivery without duplicating effects. For DB effects, create a processed_events table with a unique event ID; insert the ID and apply the domain update in the same transaction. If the insert conflicts, skip the effect. Ack only after commit. For external effects, pass stable idempotency keys to providers when supported and reconcile ambiguous outcomes. Do not mark an event processed before its effect commits. Deduplication retention must match replay guarantees and business needs.

## Saga pattern

A saga coordinates multiple local transactions when one global transaction is impractical. Each successful step may have a compensating action. Example: create order → reserve inventory → authorize payment; if payment fails, release reservation and cancel order. Orchestration uses a coordinator; choreography uses events among services. Compensations are business operations, not magical rollback; they can fail and need retry/reconciliation. Use explicit durable states, idempotency, timeouts and observability. A saga may expose intermediate states, so communicate them to users.

## Transactional outbox pattern

A service must not independently update its DB and publish an event without considering partial failure. Write the business change and outbox row in one DB transaction. A relay polls or uses change-data capture to publish outbox events; marks progress after confirmation. A relay crash after publish but before mark can duplicate events, so consumers remain idempotent. Example: insert order and order.created event atomically; a worker publishes the event later. Monitor outbox age, retention and ordering. The pattern guarantees durable intent, not universal exactly-once effects.

## gRPC and Protocol Buffers

gRPC defines RPC services with typed contracts, often using Protocol Buffers binary serialization over HTTP/2. A `.proto` file describes messages and services, and generated clients/servers implement calls. Example: `rpc Reserve(ReserveRequest) returns (ReserveReply);` with stable numbered fields. Support deadlines, cancellation, streaming and status codes. Do not reuse removed field numbers; reserve them and evolve schemas compatibly. Use TLS/authentication as appropriate. REST/JSON can be easier for public browsers and debugging; gRPC fits typed internal communication when infrastructure supports it.

## Kubernetes fundamentals

Kubernetes orchestrates containers across nodes. Pods are scheduling units; Deployments manage replicas/rollouts; Services provide stable discovery; ConfigMaps/Secrets provide config; Ingress or Gateway resources route traffic with supporting controllers. Readiness/liveness probes, resource requests/limits and rolling updates manage lifecycle. Example: a three-replica Deployment behind a Service replaces failed pods. Secrets require access control and appropriate encryption configuration; base64 alone is not encryption. Persistent volumes and databases require separate care. Learn with a local cluster before production; Kubernetes is not required for every backend.

## Further reading

[RabbitMQ](https://www.rabbitmq.com/docs) · [Kafka](https://kafka.apache.org/documentation/) · [gRPC](https://grpc.io/docs/) · [Kubernetes](https://kubernetes.io/docs/)

## Finish the week

Complete [the assignments and acceptance criteria](ASSIGNMENTS.md). Update [your progress](../../PROGRESS.md).
