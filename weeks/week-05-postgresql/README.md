# Week 05: PostgreSQL and relational database engineering

[Course home](../../README.md) · [Weekly assignments](ASSIGNMENTS.md) · [Example code](../../examples/05-sql/README.md)

**Study plan:** Read the concepts in order; reproduce examples; complete the labs; then explain trade-offs and failure cases without notes. The later paragraphs of each topic move from fundamentals to operational considerations.

## Learning objectives

- Database schema design
- Primary and foreign keys
- SQL joins and subqueries
- Normalization and denormalization
- Constraints and relationships
- Indexes: B-tree and hash
- ACID properties
- Transactions and isolation levels
- Locks and deadlocks
- Query execution plans (EXPLAIN ANALYZE)
- Connection pooling
- Database migrations

## Mental model

```mermaid
erDiagram
 USERS ||--o{ ORDERS : places
 ORDERS ||--o{ ORDER_ITEMS : contains
 PRODUCTS ||--o{ ORDER_ITEMS : references
```

## Database schema design

Start with entities and invariants. For a store, users own orders; orders contain order_items referencing products. Give prices a precise representation (integer minor units such as paise, or NUMERIC), record the purchase price on each order item, and use timestamps with timezone for instants. Draw relationships before creating tables. A schema is a contract: constraints enforce facts even when multiple application processes write concurrently. Model lifecycle states and decide whether deletion should be restricted, cascaded or represented by a status. Avoid storing an entire order in a string when you need to query its items.

## Primary and foreign keys

A primary key uniquely identifies a row and cannot be null. A foreign key requires a referenced value to exist (unless null is allowed). Example: `orders.user_id REFERENCES users(id)` prevents orders for missing users. Foreign keys protect referential integrity; choose `ON DELETE RESTRICT`, `CASCADE` or `SET NULL` according to semantics. PostgreSQL indexes the primary/unique key automatically but does not automatically index the referencing foreign-key column. UUIDs offer distributed ID generation; sequences are compact and often convenient. IDs are not authorization credentials.

## SQL joins and subqueries

INNER JOIN returns matching rows; LEFT JOIN retains all left rows even if no match; FULL JOIN retains unmatched rows from both sides. `SELECT u.id, count(o.id) FROM users u LEFT JOIN orders o ON o.user_id=u.id GROUP BY u.id` includes users with zero orders. A subquery can compute a value or a set; `EXISTS` is useful for checking whether a related row exists. Joining two one-to-many relationships can multiply rows and inflate totals; aggregate before joining where necessary. Predicates in WHERE versus ON can change outer join results. Use aliases and parameterized input.

## Normalization and denormalization

Normalization separates facts to avoid redundant updates. First normal form uses atomic values; second removes partial dependency on a composite key; third removes transitive dependencies on non-key attributes. Instead of repeating a customer's address across every current customer record, keep a customer table. An immutable shipping address snapshot on an order is deliberate duplication because it records history. Denormalization duplicates derived facts to optimize reads, requiring an explicit consistency strategy. Do not denormalize until measurements or domain semantics justify it.

## Constraints and relationships

`NOT NULL`, `UNIQUE`, `CHECK` and foreign keys enforce invariants. One-to-one can use a unique foreign key; one-to-many uses a foreign key on the many side; many-to-many uses a junction table with a composite primary key. `CHECK(stock >= 0)` prevents negative inventory; `UNIQUE(user_id,product_id)` prevents duplicate cart rows. A CHECK constraint does not enforce arbitrary multi-row conditions; use transactions or suitable constraints. Validate in the app for friendly errors and in the database for correctness under concurrency.

## Indexes: B-tree and hash

An index is an auxiliary structure that speeds lookup at the cost of storage and write maintenance. B-trees support equality, ranges and ordering; hash indexes primarily support equality. `CREATE INDEX ON orders(user_id, created_at DESC)` helps queries for a user's newest orders. Composite index usefulness depends on leading columns, query predicates and planner decisions. An index is not always faster than a sequential scan, especially when reading much of a table. PostgreSQL also supports GIN/GiST and partial indexes for specific cases. Avoid indexing every field.

## ACID properties

Atomicity: all transaction changes commit or none do. Consistency: valid operations preserve database invariants. Isolation: concurrent transactions behave according to a specified isolation level. Durability: committed data survives failures under configured durability guarantees. Example: moving ₹100 between two balances must not debit without crediting; both statements run in one transaction. ACID consistency is not the same concept as distributed CAP consistency. A committed database transaction does not automatically atomically send an email or call an external payment service.

## Transactions and isolation levels

`BEGIN; ... COMMIT;` groups statements; `ROLLBACK` abandons changes. PostgreSQL READ COMMITTED uses a fresh snapshot per statement; REPEATABLE READ uses a transaction snapshot; SERIALIZABLE detects conflicts that could violate serial execution and may abort a transaction. PostgreSQL treats READ UNCOMMITTED as READ COMMITTED. Lost updates can occur when applications read, calculate, then overwrite stale values; use atomic updates, row locks or optimistic versions. Serializable failures must retry the whole transaction safely. Keep transactions short and do not hold locks while waiting on external calls.

## Locks and deadlocks

Locks coordinate conflicting operations. `SELECT ... FOR UPDATE` locks selected rows against conflicting writes until the transaction ends. A deadlock occurs when A holds row 1 and waits for row 2 while B holds row 2 and waits for row 1. PostgreSQL detects this and aborts one transaction. Acquire locks in a consistent order, keep transactions short and retry appropriate transient errors with backoff. An atomic `UPDATE products SET stock=stock-1 WHERE id=$1 AND stock>0 RETURNING stock` avoids overselling even under concurrent requests; zero returned rows means unavailable.

## Query execution plans (EXPLAIN ANALYZE)

`EXPLAIN` estimates the plan; `EXPLAIN (ANALYZE, BUFFERS)` actually executes the statement and reports actual timings, rows and buffer activity. Look for sequential/index scans, joins, sorts, estimated vs actual rows, loops and disk spills. Run ANALYZE to update statistics as appropriate. Example: compare a user-filtered orders query before and after a composite index. A query that takes 2 ms locally with 100 rows may be slow with millions. EXPLAIN ANALYZE on a mutation executes it: use a disposable database or rollback where appropriate, noting external side effects may not roll back.

## Connection pooling

A database connection consumes resources. A pool reuses a bounded number of connections instead of opening one per request. Example: with 5 backend replicas and pool size 10, up to 50 application connections may be opened, in addition to other clients. Size the pool against DB limits, measure queue wait and set acquisition/query timeouts. Always release checked-out connections in finally; all statements of a transaction must use the same connection. More connections can make performance worse due to contention. Consider a connection proxy when replica counts grow.

## Database migrations

Migrations are ordered, version-controlled changes to schema/data. Example: add a nullable column, deploy code that writes both old and new shapes if necessary, backfill in small batches, then enforce NOT NULL and remove the old column in a later release. This expand-contract approach avoids breaking old replicas during rolling deployment. Test migrations against realistic data and consider lock duration. A rollback of application code may be easier than reversing a destructive migration; take verified backups before destructive changes. Never edit an already-applied migration casually.

## Further reading

[PostgreSQL docs](https://www.postgresql.org/docs/current/)

## Finish the week

Complete [the assignments and acceptance criteria](ASSIGNMENTS.md). Update [your progress](../../PROGRESS.md).
