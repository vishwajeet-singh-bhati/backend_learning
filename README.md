# Backend Engineering: Zero to Advanced

A 16-week self-paced curriculum in simple English, starting from internet fundamentals and progressing to backend architecture, database correctness, security, distributed systems and system design. Primary stack: JavaScript/TypeScript, Node.js, Express, PostgreSQL; additional technologies are introduced for specific problems. This course is a strong foundation and a path toward expert-level reasoning, not a guarantee of mastery in 16 weeks.

## Start here

1. Read [setup instructions](SETUP.md).
2. Follow the weeks in order. Read the lesson, run or adapt the examples, and finish practical assignments before moving on.
3. Use [PROGRESS.md](PROGRESS.md) to track every lesson and submit evidence in your own commits. [COVERAGE.md](COVERAGE.md) maps every lesson to its week.
4. Use [the project guide](PROJECTS.md) for portfolio deliverables and [the design template](examples/15-design/README.md) for architectural thinking.

**Pace:** 2–3 hours/day, six days/week; roughly 192–288 hours. Use one day for review/catch-up. A typical session: 25% concepts, 50% coding, 15% tests/debugging, 10% documentation. Extend the schedule for advanced labs, especially cloud and distributed systems. Optional paid cloud exercises may be replaced with local or explicitly design-only exercises.

## Curriculum

| Week | Lessons | Sections | Practice |
| --- | --- | ---: | --- |
| 01 | [Internet and backend fundamentals](weeks/week-01-internet-fundamentals/README.md) | 10 | [Assignments](weeks/week-01-internet-fundamentals/ASSIGNMENTS.md) |
| 02 | [JavaScript, TypeScript and Node.js](weeks/week-02-javascript-typescript-node/README.md) | 10 | [Assignments](weeks/week-02-javascript-typescript-node/ASSIGNMENTS.md) |
| 03 | [Express and application architecture](weeks/week-03-express/README.md) | 10 | [Assignments](weeks/week-03-express/ASSIGNMENTS.md) |
| 04 | [Professional REST API development](weeks/week-04-rest-apis/README.md) | 11 | [Assignments](weeks/week-04-rest-apis/ASSIGNMENTS.md) |
| 05 | [PostgreSQL and relational database engineering](weeks/week-05-postgresql/README.md) | 12 | [Assignments](weeks/week-05-postgresql/ASSIGNMENTS.md) |
| 06 | [ORM, document databases and recovery](weeks/week-06-orm-nosql/README.md) | 11 | [Assignments](weeks/week-06-orm-nosql/ASSIGNMENTS.md) |
| 07 | [Authentication and authorization](weeks/week-07-authentication/README.md) | 12 | [Assignments](weeks/week-07-authentication/ASSIGNMENTS.md) |
| 08 | [Backend and API security](weeks/week-08-security/README.md) | 12 | [Assignments](weeks/week-08-security/ASSIGNMENTS.md) |
| 09 | [Caching, jobs and real-time communication](weeks/week-09-redis-realtime/README.md) | 12 | [Assignments](weeks/week-09-redis-realtime/ASSIGNMENTS.md) |
| 10 | [Testing, performance and code quality](weeks/week-10-testing/README.md) | 14 | [Assignments](weeks/week-10-testing/ASSIGNMENTS.md) |
| 11 | [Linux, containers and delivery pipelines](weeks/week-11-docker-cicd/README.md) | 13 | [Assignments](weeks/week-11-docker-cicd/ASSIGNMENTS.md) |
| 12 | [Cloud infrastructure and observability](weeks/week-12-aws-observability/README.md) | 12 | [Assignments](weeks/week-12-aws-observability/ASSIGNMENTS.md) |
| 13 | [Scalability and distributed systems](weeks/week-13-distributed-systems/README.md) | 14 | [Assignments](weeks/week-13-distributed-systems/ASSIGNMENTS.md) |
| 14 | [Microservices and event-driven architecture](weeks/week-14-microservices/README.md) | 15 | [Assignments](weeks/week-14-microservices/ASSIGNMENTS.md) |
| 15 | [System design and reliability](weeks/week-15-system-design/README.md) | 12 | [Assignments](weeks/week-15-system-design/ASSIGNMENTS.md) |
| 16 | [Sentinel: distributed AI security monitoring platform](weeks/week-16-capstone/README.md) | 6 | [Assignments](weeks/week-16-capstone/ASSIGNMENTS.md) |

## How to study

- Days 1–2: concepts and small experiments. Days 3–4: implement a feature. Day 5: test failure cases and review. Day 6: finish assignment and commit a lab report; day 7: rest/catch up.
- Read every topic and reproduce at least one concrete example. Use official documentation for version-specific commands and configuration. Reference examples are deliberately small, some are scaffolds, and are not production-ready systems.
- A topic is complete when you can explain it, implement an applicable part, identify failure modes and justify trade-offs. Do not mark a lab complete based on reading alone.
- Start with a modular monolith. Add Redis, brokers and additional services only when you can explain the benefit.

## Validation and scope

The curriculum contains all 180 topics from the original weeks 1–15 plus six capstone sections. Every week has practical assignments and acceptance criteria. Reference examples support the work; full solutions to all projects are intentionally not included, and external service exercises need local dependencies, provider configuration or optional cloud access. Use `node --test examples/10-testing/*.test.mjs` and `node examples/13-distributed/hashing.mjs` for dependency-free checks. See [validation notes](VALIDATION.md) for checks actually performed.

## Resources for further depth

[Backend roadmap](https://roadmap.sh/backend), [Full Stack Open](https://fullstackopen.com/en/), [System Design Primer](https://github.com/donnemartin/system-design-primer), [MIT Distributed Systems](https://pdos.csail.mit.edu/6.824/). Suggested books: *Designing Data-Intensive Applications* (Martin Kleppmann), *System Design Interview* (Alex Xu), and *Computer Networking: A Top-Down Approach* (Kurose & Ross). Reading these is complementary, not required before starting.
