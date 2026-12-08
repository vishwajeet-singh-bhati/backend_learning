# Week 09 practical assignments: Cache, jobs and real-time messaging

[Lessons](README.md) · [Course home](../../README.md) · [Reference examples](../../examples/09-redis-realtime/README.md)

Work on your own local or explicitly authorized test systems with synthetic data. Commit your implementation and a short `lab-report.md` containing commands, results, failures, design decisions and limitations. Try the assignment before reading the hints. Never commit credentials.

### Lab A — Redis and queues
Run Redis locally; try STRING/HASH/LIST/SET/ZSET/STREAM commands. Add cache-aside to product reads, TTL with jitter and invalidation after DB commit. Compare DB query count for 100 repeated reads before/after cache; simulate Redis down and a hot-key expiry. Implement a shared atomic rate limiter using the supplied Lua script. Use BullMQ producer and worker to generate fake reports; implement stable job IDs, bounded retry, idempotent effects and failed-job reporting. Add a cron or scheduler job with a date-based deduplication key.
### Lab B — Real-time chat
Implement authorized chat rooms and persisted messages. Add a WebSocket or Socket.IO server, enforce membership per action, support reconnect catch-up via cursor and test two clients. Build a separate SSE progress endpoint and compare with bidirectional communication. Implement signed webhook receiver using raw body, timestamp and event ID deduplication, with a local sender. Test duplicate delivery.
### Acceptance criteria
- [ ] Cache hit/miss, expiration, invalidation and degraded behavior measured; concurrent rate limiting bounded; jobs survive worker restart under chosen configuration and duplicate effects are prevented.
- [ ] Two authorized clients receive new messages; disconnected client catches up; nonmember denied; SSE disconnect cleaned up; invalid/replayed webhook handled as designed.
### Hints and solution approach
Redis example includes atomic limiter, queue and SSE demonstrations. For cache stampede coalesce concurrent reads and use bounded fallback. Persist chat messages before broadcasting; events alone are not durable. Webhooks must authenticate raw bytes before parsing.

### Self-review
Explain the problem each implemented component solves, one alternative, one failure case and how your tests demonstrate correctness. Mark unfinished or simulated steps explicitly.
