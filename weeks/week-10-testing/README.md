# Week 10: Testing, performance and code quality

[Course home](../../README.md) · [Weekly assignments](ASSIGNMENTS.md) · [Example code](../../examples/10-testing/README.md)

**Study plan:** Read the concepts in order; reproduce examples; complete the labs; then explain trade-offs and failure cases without notes. The later paragraphs of each topic move from fundamentals to operational considerations.

## Learning objectives

- Unit testing
- Integration testing
- End-to-end testing
- Jest and Supertest
- Mocking and test fixtures
- Test databases
- Load testing using k6
- Latency, throughput and percentiles
- Code coverage
- ESLint and Prettier
- SOLID principles
- Dependency injection
- Clean architecture
- Design patterns: Factory, Strategy, Repository, Observer

## Unit testing

A unit test checks a small function or domain behavior in isolation. Example: test that a cart containing two items at 150 paise totals 300 and rejects negative quantity. Arrange inputs, act by calling the function, assert the result. Test boundary values, error cases and invariants; do not couple tests to private implementation details. Fast tests provide useful feedback, but a passing unit test cannot prove the database or HTTP wiring works.

## Integration testing

Integration tests verify components working together, such as a repository against real PostgreSQL or an API with authentication middleware and a test database. Use isolated, disposable dependencies and run migrations. Example: two concurrent stock-decrement requests for one unit should yield exactly one successful checkout. Test transaction rollback and constraints. Avoid mocking the database when database semantics are the behavior under test. Clean up state and make tests deterministic enough to run repeatedly.

## End-to-end testing

E2E tests exercise an externally visible workflow across the running system: register → login → create order → receive status. Test through public APIs or a real UI, using test dependencies and synthetic data. E2E tests catch wiring/config issues but are slower and more fragile than unit tests. Keep a small set of critical journeys, supplement with integration and unit tests, and capture useful diagnostics. Avoid real external charges or emails in tests; use a sandbox or controlled fake.

## Jest and Supertest

Jest provides test execution, assertions, setup/teardown and mocking. Supertest sends HTTP requests to an Express application or server. Example: `await request(app).post('/tasks').send({title:'Read'}).expect(201)` checks status; assert response fields as well. Export `app` without binding a fixed port. Configure Jest for the selected ESM/TypeScript setup according to current docs, or use Node's built-in test runner for simple examples. Test error statuses and authentication, not only 200s.

## Mocking and test fixtures

Mocks replace dependencies with controlled behavior; stubs return predetermined results; fixtures supply repeatable test data. Example: inject a fake email service and assert a verification message is queued without sending mail. Simulate a timeout to test retry behavior. Over-mocking internals makes tests fragile and may hide real integration problems. Use factories for synthetic users and deterministic clocks/IDs where useful; never use real private user data in tests. Reset mock state and avoid order-dependent tests.

## Test databases

Use a separate test database/container and dedicated credentials. Fail fast if the connection URL points to a non-test environment before running destructive cleanup. Apply the same migrations as production and reset data between cases (transactions, truncation or isolated schemas depending on concurrency). Test containers improve reproducibility but need resources. Parallel workers may need separate databases or schemas. Do not assume rolling back a test transaction cleans up writes made by other pooled connections.

## Load testing using k6

A load test sends controlled traffic to evaluate behavior. In k6, virtual users or arrival-rate executors model workloads; checks validate responses and thresholds define pass/fail conditions. Start small on a local or authorized test service, ramp up, and record configuration, hardware and data size. Example: test 20 virtual users listing tasks and check error rate and p95 response time. A closed workload can hide queuing by sending fewer requests when responses slow; arrival-rate tests expose different behavior. Never load-test an unauthorized service.

## Latency, throughput and percentiles

Latency is time per operation, throughput is completed operations per time, and concurrency is simultaneous in-flight work. p95 latency means 95% of measured requests complete at or below that value. Example: 95 requests at 10 ms and 5 at 2 s can yield a deceptively modest average while the tail hurts users. Measure p50/p95/p99, error rate and throughput together. Little's Law relates long-run averages: L = λW in a stable system (100 req/s × 0.2 s ≈ 20 in flight). Compare tests under matching conditions, including cold/warm caches.

## Code coverage

Coverage measures code exercised by tests (lines, branches, statements, functions), not correctness. A test can execute a branch without asserting anything meaningful. Prioritize important behaviors: authorization, payment/stock invariants, error handling and boundary cases. Use reports to find untested paths; set reasonable thresholds and review critical gaps. Mutation testing can reveal weak assertions. Do not chase 100% coverage with trivial tests while missing concurrency failures.

## ESLint and Prettier

ESLint catches rule violations and suspicious code; Prettier formats code consistently. Configure TypeScript-aware rules as needed, keep lint and formatting checks in CI, and avoid conflicting formatting rules. Example: lint can detect unused variables or unhandled promise patterns with appropriate rules; formatter controls indentation and wrapping. These tools do not replace tests or code review. Adopt configuration matching the versions you install, since ESLint config formats differ across versions.

## SOLID principles

S: single responsibility, one coherent reason to change. O: open for extension, closed for modification where stable abstractions make sense. L: subtypes should honor their contract. I: prefer focused interfaces. D: high-level policy should depend on abstractions rather than concrete infrastructure. Example: OrderService depends on a PaymentGateway contract; a fake and real provider implement the same behavior. Do not turn SOLID into a requirement for dozens of classes; simple functions and modules can satisfy these principles.

## Dependency injection

Pass required dependencies into a function/class instead of constructing global dependencies inside it. Example: `createOrderService({repo,payment,clock})` can receive a real DB repository or a test fake. Explicit injection makes ownership, testing and lifetime clear. DI containers automate wiring in larger applications but are optional. Avoid passing an entire service locator everywhere, which hides actual dependencies. Validate configuration at the composition root and manage shared resources such as pools there.

## Clean architecture

Keep business rules independent of frameworks, persistence and delivery mechanisms. Domain entities/rules sit inward; use cases coordinate them; adapters translate HTTP, DB and message events; infrastructure provides concrete implementations. Example: a checkout use case knows an InventoryRepository interface but not Express request objects. The dependency rule points inward. Use architecture to protect meaningful business logic; a simple CRUD module does not require ceremony. Test domain rules separately from adapters.

## Design patterns: Factory, Strategy, Repository, Observer

Factory centralizes construction (choose a storage adapter from config). Strategy swaps behavior (percentage vs fixed discount calculation). Repository exposes domain-oriented persistence operations (findOrder, saveOrder) instead of spreading database access across controllers. Observer notifies subscribers when an event occurs (local event emitter), but in-process events are not durable; use a broker/outbox if delivery matters. Patterns are reusable design ideas, not mandatory wrappers. Explain the problem each solves and prefer the simplest implementation that preserves correctness.

## Further reading

[Jest](https://jestjs.io/docs/getting-started) · [Supertest](https://github.com/ladjs/supertest) · [k6](https://grafana.com/docs/k6/latest/)

## Finish the week

Complete [the assignments and acceptance criteria](ASSIGNMENTS.md). Update [your progress](../../PROGRESS.md).
