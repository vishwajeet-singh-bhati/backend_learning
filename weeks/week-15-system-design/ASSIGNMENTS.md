# Week 15 practical assignments: System design case studies

[Lessons](README.md) · [Course home](../../README.md) · [Reference examples](../../examples/15-design/README.md)

Work on your own local or explicitly authorized test systems with synthetic data. Commit your implementation and a short `lab-report.md` containing commands, results, failures, design decisions and limitations. Try the assignment before reading the hints. Never commit credentials.

### Lab A — Six designs
For each of URL shortener, messaging app, video platform, ride-booking, payment system and distributed task scheduler, write: functional requirements; latency/availability/durability targets; assumptions and capacity estimates; API contract; schema and indexes; HLD and one sequence diagram; bottlenecks; failure matrix and cost trade-offs. Start simple and explain exactly when to scale. Payment design uses mock transactions only.
### Lab B — Detailed URL shortener design and prototype
Use a random or sequence-based short-code generator with unique constraint, URL validation, owner authorization, expiry and abuse policy. Build redirect + create endpoints; optionally cache public redirects and record analytics asynchronously. Test collision handling, expired links, missing links, concurrent creation and maliciously malformed input. Compute a capacity plan and error budget; define RPO/RTO and run a recovery drill on disposable data.
### Acceptance criteria
- [ ] Six distinct design documents plus LLD for URL creation, working minimal prototype, API/DB designs, capacity calculations with units, stated SLO/SLI/SLA distinction and recovery evidence.
- [ ] Explain correctness and user impact for at least five failures, defend technology choices and cost assumptions; report performance only if measured.
### Hints and solution approach
Use the included design template and worked sketches; fill in concrete requirements, alternatives and numbers yourself. Design interviews assess trade-offs and reasoning, not memorized diagrams.

### Self-review
Explain the problem each implemented component solves, one alternative, one failure case and how your tests demonstrate correctness. Mark unfinished or simulated steps explicitly.
