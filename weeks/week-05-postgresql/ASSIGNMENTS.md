# Week 05 practical assignments: Transactional PostgreSQL checkout

[Lessons](README.md) · [Course home](../../README.md) · [Reference examples](../../examples/05-sql/README.md)

Work on your own local or explicitly authorized test systems with synthetic data. Commit your implementation and a short `lab-report.md` containing commands, results, failures, design decisions and limitations. Try the assignment before reading the hints. Never commit credentials.

### Lab A — Schema and performance
Start a disposable PostgreSQL database; run `schema.sql`. Draw an ER diagram for users, products, orders and items. Insert synthetic records; write INNER/LEFT JOIN, GROUP BY and EXISTS queries; show one constraint failure. Generate at least 10,000 orders or equivalent test rows, measure EXPLAIN (ANALYZE, BUFFERS) before and after an index, record actual plans and explain planner choice.
### Lab B — Concurrency and migrations
Open two psql sessions. Set product stock to 1; execute the guarded update in an explicit transaction in session A without committing. In B, attempt the same operation and observe waiting; commit A, verify B changes zero rows. Roll back B. Implement checkout: price from DB, stock update, order + item in the same transaction, rollback if unavailable. Deliberately create a deadlock in the disposable DB by locking two rows in opposite order; record the aborted transaction and fix order. Try READ COMMITTED vs REPEATABLE READ with a concurrent update. Add a nullable column, backfill and enforce NOT NULL with a migration.
### Acceptance criteria
- [ ] Stock never negative; two attempts for one unit yield only one committed order; failed checkout leaves no partial order. SQL is parameterized from app code.
- [ ] Query plans, isolation/deadlock notes, migration script, and pool sizing calculation (replicas × max pool connections) included.
### Hints and solution approach
The supplied SQL has table constraints, indexes and an atomic stock decrement. Use a single checked-out pool client for BEGIN through COMMIT/ROLLBACK. Lock multiple products in sorted ID order. Do not run destructive examples on production.

### Self-review
Explain the problem each implemented component solves, one alternative, one failure case and how your tests demonstrate correctness. Mark unfinished or simulated steps explicitly.
