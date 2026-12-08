# Week 13: Scalability and distributed systems

[Course home](../../README.md) · [Weekly assignments](ASSIGNMENTS.md) · [Example code](../../examples/13-distributed/README.md)

**Study plan:** Read the concepts in order; reproduce examples; complete the labs; then explain trade-offs and failure cases without notes. The later paragraphs of each topic move from fundamentals to operational considerations.

## Learning objectives

- Vertical vs horizontal scaling
- Stateless vs stateful services
- Load balancing algorithms
- Database replication
- Database partitioning and sharding
- CAP theorem
- Consistency models
- Eventual consistency
- Consistent hashing
- Content delivery networks (CDN)
- Fault tolerance and redundancy
- Circuit breakers
- Retries, timeouts and exponential backoff
- Distributed locks and their limitations

## Mental model

```mermaid
flowchart TD
 A[Clients] --> B[Load balancer]
 B --> C[Replica 1]
 B --> D[Replica 2]
 C --> E[Shared database]
 D --> E
```

## Vertical vs horizontal scaling

Vertical scaling increases one machine's CPU/RAM; horizontal scaling adds instances. Vertical is often simpler but has hardware ceilings and a large failure domain. Horizontal increases capacity and redundancy for partitionable work, but requires coordination and shared/partitioned state. Example: if one replica serves 200 req/s under an SLO, three may approach 600 only if DB, network and locks are not bottlenecks. Benchmark rather than assume linear scaling. Autoscaling reacts with delay; plan headroom and safe overload behavior.

## Stateless vs stateful services

A stateless service does not depend on local per-client state surviving between requests; it reads durable/shared state from appropriate stores. Any healthy replica can handle a request. A stateful service maintains important local state or session affinity and requires careful recovery/placement. Example: keeping a login session only in one server's RAM breaks when a load balancer sends the next request elsewhere. Move sessions to a shared store or use suitable verified tokens. WebSocket connections are inherently live state, so plan reconnect and cross-instance delivery. Stateless compute does not mean no database state.

## Load balancing algorithms

Round robin cycles through instances; least connections favors instances with fewer active connections; weighted routing reflects capacity; hashing maps a key to a destination for affinity. Health checks remove unhealthy instances. Example: long-lived WebSockets may make connection count a better signal than request rotation. Latency-based policies require reliable measurements. Avoid sticky sessions unless required; affinity complicates failover and balance. Set timeouts, max connections and overload protection, and understand whether balancing is at transport (L4) or HTTP (L7) level.

## Database replication

Replication copies data from a primary/leader to replicas or across peers. Synchronous replication waits for configured acknowledgments, increasing write latency but potentially reducing data loss; asynchronous replication can lag. Read replicas improve suitable read capacity but may return stale data. Example: after creating an order, a read from a lagging replica may not see it; route read-after-write traffic to the primary or use consistency mechanisms. Failover needs fencing and recovery to prevent split brain. Replication does not protect against accidental deletion; take backups.

## Database partitioning and sharding

Partitioning splits a table into segments, often by time/range/hash, within a database system. Sharding distributes subsets across independent nodes. Example: monthly event partitions make retention deletion efficient; user-ID hash sharding distributes traffic but complicates cross-shard queries. Choose keys to avoid hot partitions, support access patterns and allow rebalancing. Global unique constraints and multi-shard transactions become harder. Shard only when simpler optimization, larger instances and replication cannot satisfy requirements. Plan routing, resharding and failure recovery.

## CAP theorem

During a network partition, a distributed system cannot simultaneously guarantee both linearizable consistency and availability as defined by CAP. Consistency here means a single up-to-date logical view; availability means every request to a non-failing node eventually receives a non-error response under the theorem's definition. Example: two disconnected inventory replicas can reject some writes to preserve consistency or accept writes and reconcile conflicts later, risking divergent stock. Partition tolerance is not an optional luxury when networks can fail. CAP is not a blanket choose-any-two rule in normal operation; latency and consistency trade-offs exist without partitions too.

## Consistency models

Linearizability makes operations appear atomic in a real-time-respecting order. Sequential consistency preserves each client's operation order but not necessarily global real-time order. Causal consistency preserves cause-and-effect relationships; eventual consistency promises convergence when updates stop, subject to assumptions. Example: read-your-writes ensures you see your own newly posted message, even if other clients see it later. Database transaction isolation and distributed consistency are related but distinct. Choose guarantees per operation: an inventory reservation may require stronger coordination than a public view counter.

## Eventual consistency

Replicas or derived views may temporarily disagree but converge after updates propagate and conflicts are resolved. Example: order history is committed in the primary, then an analytics consumer updates a dashboard seconds later. Make pending states visible and define conflict resolution (version, application merge, or other domain-specific rules). Do not promise immediate read-after-write unless implemented. Events can be lost, duplicated or reordered; retries, durable logs and reconciliation jobs support convergence. Some business invariants cannot tolerate unconstrained eventual consistency.

## Consistent hashing

Consistent hashing maps keys and nodes to positions on a logical ring; a key goes to the next node clockwise. Adding/removing a node remaps a subset of keys rather than nearly all keys as simple modulo hashing can. Virtual nodes improve distribution and weighting. Example: cache keys spread among three cache servers; when adding a fourth, only some keys move. This is a routing technique, not a replication or durability guarantee. Hot keys can still overload a node; use replication, local caching or better workload partitioning as appropriate.

## Content delivery networks (CDN)

A CDN caches eligible content at geographically distributed edge locations, reducing origin latency and bandwidth. Cache keys depend on host/path/query and selected headers; TTL and Cache-Control govern freshness. Example: serve versioned JS assets and public images with long cache lifetimes. Private user responses must be uncached or properly partitioned and authorized; a bad cache key can leak data. Purge/invalidations may take time. CDNs can also proxy dynamic requests and provide traffic protection, but they do not fix broken origin authorization.

## Fault tolerance and redundancy

Fault tolerance keeps essential behavior working despite component failures. Redundancy duplicates capacity across independent failure domains; replicas in one zone still share zone risk. Example: two app instances behind a balancer survive one process failure, but a single DB remains a dependency. Identify single points of failure and correlated risks, use health checks, failover, backups and bounded degradation. Test failures in controlled environments; avoid assuming a diagram proves resilience. Define how correctness changes, if at all, during degraded service.

## Circuit breakers

A circuit breaker tracks dependency failures and stops calls temporarily when failures cross a threshold (open). After a cooldown, limited trial calls test recovery (half-open), then return to closed on success. This reduces repeated expensive failures and cascading overload. Example: if a notification provider is down, queue notifications rather than blocking every order request. Combine with timeouts and bounded retries; a breaker does not replace a fallback policy. Scope breakers by dependency/operation, measure state changes and avoid synchronized recovery bursts.

## Retries, timeouts and exponential backoff

A timeout bounds how long a caller waits; cancellation may not undo server-side work. Retry only transient errors and operations that are safe to repeat or have idempotency. Exponential backoff increases delays, e.g. base 100 ms then 200, 400, with jitter to spread load; cap attempts, delay and total deadline. Respect Retry-After. Multiple layers retrying can multiply traffic, so assign responsibility and use retry budgets. A timeout after checkout commit is ambiguous: use a stable idempotency key and status lookup rather than create another order.

## Distributed locks and their limitations

A distributed lock coordinates clients through shared infrastructure, often with a lease that expires. A process paused past its lease may resume and write even after another acquired the lock. A unique owner token prevents deleting someone else's lock, but does not stop stale owners from writing. Fencing tokens (monotonically increasing values checked by the resource) address stale writers when supported. Prefer DB transactions, uniqueness constraints or atomic updates for DB invariants. Lock correctness depends on failure assumptions; do not claim a simple Redis lock guarantees exclusivity through every partition.

## Further reading

[MIT distributed systems](https://pdos.csail.mit.edu/6.824/) · [AWS Builders Library](https://aws.amazon.com/builders-library/)

## Finish the week

Complete [the assignments and acceptance criteria](ASSIGNMENTS.md). Update [your progress](../../PROGRESS.md).
