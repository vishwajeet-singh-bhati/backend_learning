# Week 06 practical assignments: ORM and document databases

[Lessons](README.md) · [Course home](../../README.md) · [Reference examples](../../examples/06-mongodb/README.md)

Work on your own local or explicitly authorized test systems with synthetic data. Commit your implementation and a short `lab-report.md` containing commands, results, failures, design decisions and limitations. Try the assignment before reading the hints. Never commit credentials.

### Lab A — Extend the e-commerce backend with Prisma
Initialize Prisma for PostgreSQL following the version-specific official quickstart. Model users/profiles (1:1), users/orders (1:N), products/categories (N:M with join metadata). Commit migrations, create a reproducible seed, implement order retrieval with selected fields. Enable query logging in development (redact data) and compare N+1 vs batching/include. Add transactional checkout using a guarded stock decrement.
### Lab B — MongoDB and recovery
Use a disposable local MongoDB instance; run `catalogue.js` through mongosh. Model varied product attributes as embedded data and customers as references. Add a schema validator and indexes, aggregate order totals by user, explain when SQL is preferable. Dump your disposable PostgreSQL database with pg_dump, restore into a new DB using pg_restore or psql matching the dump format; compare counts and run smoke queries. Measure restore time and explain what a logical backup does not guarantee.
### Acceptance criteria
- [ ] All three relationship types, migration and repeatable seed, N+1 comparison, transaction tests, Mongo CRUD and aggregation results, backup/restore evidence.
- [ ] A short architecture decision record justifies PostgreSQL vs MongoDB for each data set.
### Hints and solution approach
Start with week 5 schema and use Prisma transaction APIs and database constraints. A sample MongoDB script is included; no specific Prisma major is pinned because initialization conventions differ. Follow current Prisma docs for your installed version.

### Self-review
Explain the problem each implemented component solves, one alternative, one failure case and how your tests demonstrate correctness. Mark unfinished or simulated steps explicitly.
