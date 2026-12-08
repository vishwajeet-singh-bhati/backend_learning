# Week 03 practical assignments: Layered Express API

[Lessons](README.md) · [Course home](../../README.md) · [Reference examples](../../examples/03-04-api/README.md)

Work on your own local or explicitly authorized test systems with synthetic data. Commit your implementation and a short `lab-report.md` containing commands, results, failures, design decisions and limitations. Try the assignment before reading the hints. Never commit credentials.

### Lab A — Build the application skeleton
Install Express and Zod using the provided instructions. Create a feature folder for tasks with router, controller, service and repository. Start with an in-memory Map. Use an app factory and a separate server file. Add request IDs, duration logging and body size limits. Make an invalid config fail startup.
### Lab B — Runtime validation and error flow
Implement POST `/api/v1/tasks` and GET `/api/v1/tasks/:id`. Validate title (1–120 trimmed characters), reject unknown fields and malformed IDs, return 404 for absent records. Route async errors through centralized error middleware. Create a test-only failing dependency by injection; ensure it returns a safe 500 without a stack trace.
### Acceptance criteria
- [ ] Controller contains HTTP logic, service owns rules, repository owns persistence; Zod parsed values are used; invalid input returns 400 and safe errors contain request ID.
- [ ] Log sample shows status/duration but no request bodies or credentials. Tests cover valid create, invalid title, missing task and unexpected dependency failure.
### Hints and solution approach
Use router middleware to validate; create service with a repository parameter, use an async wrapper, and register error handler last. Reference API illustrates layering, although it remains a small in-memory teaching implementation.

### Self-review
Explain the problem each implemented component solves, one alternative, one failure case and how your tests demonstrate correctness. Mark unfinished or simulated steps explicitly.
