# Week 06: ORM, document databases and recovery

[Course home](../../README.md) · [Weekly assignments](ASSIGNMENTS.md) · [Example code](../../examples/06-mongodb/README.md)

**Study plan:** Read the concepts in order; reproduce examples; complete the labs; then explain trade-offs and failure cases without notes. The later paragraphs of each topic move from fundamentals to operational considerations.

## Learning objectives

- Prisma ORM
- Schema migrations and seeding
- One-to-one relationships
- One-to-many relationships
- Many-to-many relationships
- N+1 query problem
- MongoDB fundamentals
- Document-based data modelling
- MongoDB aggregation pipeline
- SQL vs NoSQL trade-offs
- Database backups and recovery

## Prisma ORM

An ORM maps application operations to database queries. Prisma defines models in a schema, generates a typed client, and can manage migrations. Example: `prisma.user.findUnique({where:{id}})` reads a user; `prisma.$transaction(async tx=>{...})` groups dependent operations. Learn generated SQL, connection handling and database constraints instead of assuming the ORM makes queries optimal. Select only fields needed; never return a password hash. Follow the official setup instructions for the installed Prisma major version, since generators and configuration evolve. Raw SQL must still be parameterized.

## Schema migrations and seeding

A migration changes the schema; a seed populates initial development/test data. Use `prisma migrate dev` in development and the supported deploy command for committed migrations in production; do not reset production. A seed should be reproducible, ideally using upserts or a clean test database. Example: insert test products and a demo user with synthetic values, not real user records. Keep schema, generated client and migration history compatible. Review SQL for destructive changes and use separate credentials for migrations and runtime where appropriate.

## One-to-one relationships

A user can have one profile; a profile has one user. Model `profiles.user_id UNIQUE REFERENCES users(id)` or use it as the profile primary key. Optionality matters: a user may exist without a profile. A unique foreign key prevents two profile rows for the same user. In Prisma this is expressed through a relation field and unique relation scalar. Do not assume a one-to-one relation needs a separate table: separation can be useful for optional or differently secured data.

## One-to-many relationships

One customer can have many orders; each order belongs to one customer. The order stores the customer's key and often indexes it. In Prisma the parent has a list relation and the child has a foreign-key scalar. Fetching a customer with every historical order can be expensive; query orders with pagination. Decide delete semantics explicitly, especially for financial or historical data. Enforce access on each child resource, not just on the parent UI.

## Many-to-many relationships

A student can join many clubs, and a club has many students. Use a membership table `(student_id, club_id)` as a composite key. If membership includes role, joined_at or approval status, model it explicitly instead of hiding it as a bare relation. In Prisma explicit join models make such metadata queryable. Avoid storing comma-separated IDs in a field; it weakens integrity and queryability. Enforce uniqueness under concurrent join requests.

## N+1 query problem

Fetching 100 orders and then querying each customer's name separately produces 101 queries. Use joins, ORM relation loading, batching with an IN query, or a DataLoader-like strategy. The right choice depends on cardinality, selected fields and payload size. A single huge join can also multiply rows, so count queries and inspect their plans. Example: fetch 20 orders and customer IDs, fetch the distinct customers once, map them by ID. Measure round trips and latency, not just code brevity.

## MongoDB fundamentals

MongoDB stores BSON documents in collections. Documents can contain nested objects and arrays; `_id` uniquely identifies a document. CRUD methods include `insertOne`, `find`, `updateOne` with operators such as `$set`, and `deleteOne`. A flexible schema does not mean no schema: define validation, indexes and consistent types. Single-document updates are atomic; multi-document transactions exist with appropriate deployment configurations but have trade-offs. Avoid passing untrusted JSON directly as a MongoDB filter because operators can change query meaning.

## Document-based data modelling

Embed data that is small, bounded, read together and owned by one document (e.g. product dimensions). Reference data that grows independently, is shared or has unbounded cardinality (e.g. millions of user events). An order document may embed purchased item snapshots but reference the customer. Consider document-size limits, write amplification and consistency of duplicated values. Design from access patterns, not simply by translating relational tables into collections. Use schema validators and migrate document shapes over time.

## MongoDB aggregation pipeline

Aggregation transforms documents through stages: `$match` filters, `$project` selects/computes fields, `$group` aggregates, `$sort` orders, `$limit` caps, and `$lookup` joins collections. Example: `db.orders.aggregate([{$match:{status:'paid'}},{$group:{_id:'$userId',total:{$sum:'$amount'}}},{$sort:{total:-1}}])`. Match early where possible to reduce work and use indexes. Aggregation may require substantial memory or disk; measure execution plans and restrict input size. Keep money representation consistent.

## SQL vs NoSQL trade-offs

Relational databases excel at relationships, constraints and flexible SQL queries. Document databases often fit aggregate-oriented access patterns and flexible nested schemas. Neither choice is inherently faster or more scalable. Example: inventory checkout with strong cross-row invariants is a good PostgreSQL default; a document catalogue with varied product attributes might use JSONB or MongoDB. Evaluate read/write patterns, consistency, query needs, operational expertise, cost and backup requirements. Do not introduce another database without a clear benefit.

## Database backups and recovery

A backup is useful only if it can be restored. PostgreSQL `pg_dump` makes a logical backup; physical backups plus WAL archiving can support point-in-time recovery. MongoDB has deployment-specific snapshot and logical backup approaches. Define RPO (acceptable data loss) and RTO (acceptable recovery duration), encrypt backups, restrict access, and test restore to an isolated environment. Replication is not a backup: accidental deletion may replicate. Example: restore a dump to a new database, compare row counts and run application smoke tests. Document the recovery procedure and measure it.

## Further reading

[Prisma docs](https://www.prisma.io/docs) · [MongoDB manual](https://www.mongodb.com/docs/manual/)

## Finish the week

Complete [the assignments and acceptance criteria](ASSIGNMENTS.md). Update [your progress](../../PROGRESS.md).
