# Week 09: Caching, jobs and real-time communication

[Course home](../../README.md) · [Weekly assignments](ASSIGNMENTS.md) · [Example code](../../examples/09-redis-realtime/README.md)

**Study plan:** Read the concepts in order; reproduce examples; complete the labs; then explain trade-offs and failure cases without notes. The later paragraphs of each topic move from fundamentals to operational considerations.

## Learning objectives

- Redis data structures
- Cache-aside and write-through caching
- Cache invalidation
- TTL and eviction policies
- Cache stampede prevention
- Redis-based rate limiting
- Background jobs using BullMQ
- Scheduled jobs and cron
- WebSockets
- Socket.IO
- Server-Sent Events (SSE)
- Webhooks

## Mental model

```mermaid
flowchart TD
 A[API] --> B{Cache hit?}
 B -->|Yes| C[Return cached result]
 B -->|No| D[Read database]
 D --> E[Populate cache]
 E --> C
```

## Redis data structures

Redis is an in-memory data store with optional persistence. Strings suit counters and cached JSON; hashes store fields; lists model ordered sequences; sets hold unique members; sorted sets maintain scores; streams store event entries with consumer groups. Example: `SET task:42 '{"done":false}' EX 60` caches a task for 60 seconds; `INCR requests:user:1` increments a counter atomically. Choose data structures by access pattern; use SCAN rather than blocking KEYS on large production keyspaces. Redis memory is finite and persistence/replication settings determine durability; do not assume a cache is a reliable source of truth.

## Cache-aside and write-through caching

In cache-aside, application reads Redis first; on miss it reads the database and stores the result with TTL. On writes, update the database and invalidate the cached key after commit. In write-through, writes pass through a cache layer which synchronously updates backing storage according to its contract. Example: product 42 is cached for frequent reads, reducing DB traffic. Cache keys must include relevant tenant/user and representation dimensions; never share private cached data across users. Decide what happens if Redis fails; for ordinary read caching, falling back to DB may be appropriate with load protection.

## Cache invalidation

Cached values become stale after source updates. TTL limits how long values ordinarily persist, explicit deletion on mutation reduces staleness, and versioned keys can isolate old representations. Race example: reader fetches old DB data, writer commits and deletes cache, reader then repopulates old data. Short TTL may be acceptable for a catalogue but not for authorization or bank balances. Stronger strategies include version checks, ordered change events and avoiding cache for critical reads. Document acceptable staleness and test concurrent invalidation.

## TTL and eviction policies

TTL expires a key after time; eviction removes keys under memory pressure according to policy (e.g. allkeys-lru or volatile-ttl). A key may disappear before its TTL, so code must handle misses. Add jitter to TTLs to avoid synchronized expirations. `TTL key` returns remaining seconds or sentinel values for no expiry/missing key. Monitor memory, evictions and hit rate; choose policies according to data purpose. Isolate important queue/session storage from evictable cache data where possible. A cache hit ratio alone is not evidence of improved user experience.

## Cache stampede prevention

When a hot key expires, many concurrent requests may all query the database. This is a stampede. Single-flight coalesces requests per key within a process; cross-process coordination can use carefully designed short-lived locks or stale-while-revalidate. A lock must have a unique owner value and safe release; expiration can allow overlap. Use jitter and backpressure, not infinite waiting. Example: 100 requests for the same product share one refresh instead of 100 identical DB queries. Monitor database load during mass expiry or Redis outages.

## Redis-based rate limiting

A distributed limiter stores counters or tokens in Redis. A fixed-window implementation can use an atomic script to increment a per-window key and set its TTL on first use. Separate increment and expiration calls can fail between operations, leaving counters without expiry. A token bucket refills at a configured rate and spends tokens atomically. Example: 10 writes per minute per user, plus a separate endpoint/IP guard. Set Retry-After based on policy, bound key cardinality and decide failure behavior. Test concurrent requests against multiple app replicas.

## Background jobs using BullMQ

A job queue decouples slow work from HTTP response time. BullMQ uses Redis to store job state; a producer adds a job and workers process jobs independently. Example: POST `/reports` returns 202 and a job ID, then a worker generates a report and marks it complete. Configure attempts, backoff, timeouts at the operation level, concurrency and failed-job retention. Jobs can be retried or stalled; workers must be idempotent. Never acknowledge success before durable effects are committed. A queue is not an excuse for unbounded workload; monitor depth and age.

## Scheduled jobs and cron

Cron schedules recurring jobs with minute, hour, day-of-month, month and day-of-week fields in its classic form. `0 2 * * *` means daily at 02:00 in the scheduler's configured timezone. Libraries may use additional fields or different semantics. Decide UTC vs local time and account for daylight saving where relevant. Multiple app replicas running the same schedule can duplicate work; use a central scheduler, lease or idempotent job key. Design for missed executions and overlapping runs. Example: daily summary job uses date + account ID as a deduplication key.

## WebSockets

WebSocket provides a persistent, bidirectional message connection after an HTTP upgrade (or equivalent mechanism). Clients can send and receive events without polling. Example: a chat client sends a message, the server verifies membership, stores it, then broadcasts an event. Authenticate connections and authorize each operation; handle heartbeats, idle timeouts, reconnects, message size and backpressure. A disconnected client may miss events, so use durable message IDs and a catch-up API. Scaling across replicas needs shared distribution and correct proxy configuration.

## Socket.IO

Socket.IO is a higher-level real-time library with its own protocol, event names, rooms, reconnect behavior and transport fallback. A plain WebSocket client is not automatically compatible with a Socket.IO server. Example: after checking membership, join room `chat:42` and emit `message:new` only to authorized members. A Redis adapter can distribute events across server replicas; sticky sessions may be needed if HTTP long-polling is enabled. Reconnection alone does not guarantee all messages are delivered; persist durable messages and implement catch-up. Validate payloads and limit message rate.

## Server-Sent Events (SSE)

SSE streams text events from server to client over HTTP using `Content-Type: text/event-stream`; the browser's EventSource can reconnect automatically. It is one-way, suited to notifications or progress updates. Event frames include `data: ...` and optional `id:` followed by a blank line. Use Last-Event-ID or an application cursor to replay missed events when supported. Avoid buffering by proxies, send heartbeats, close resources on disconnect and limit clients. For bidirectional chat, WebSockets may fit better; SSE plus ordinary POST can also work.

## Webhooks

A webhook is an HTTP callback sent to another service when an event occurs. A receiver should verify signatures using the exact raw body when required, validate timestamp/replay limits, store event IDs and process duplicates safely. Return success only after accepting work durably; heavy processing can run in a queue. The sender should retry transient failures with backoff and respect limits. Example: payment simulation sends `payment.completed`; receiver records the event ID once and updates the order transactionally. Do not trust a webhook simply because the URL is secret.

## Further reading

[Redis](https://redis.io/docs/latest/) · [BullMQ](https://docs.bullmq.io/) · [Socket.IO](https://socket.io/docs/v4/)

## Finish the week

Complete [the assignments and acceptance criteria](ASSIGNMENTS.md). Update [your progress](../../PROGRESS.md).
