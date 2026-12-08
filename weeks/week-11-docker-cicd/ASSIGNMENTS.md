# Week 11 practical assignments: Containerize and automate

[Lessons](README.md) · [Course home](../../README.md) · [Reference examples](../../examples/11-docker/README.md)

Work on your own local or explicitly authorized test systems with synthetic data. Commit your implementation and a short `lab-report.md` containing commands, results, failures, design decisions and limitations. Try the assignment before reading the hints. Never commit credentials.

### Lab A — Linux and container stack
Practise file permission commands in a disposable folder, inspect processes and send SIGTERM to your own app. Generate a dedicated SSH key only if you have an authorized server; verify the host key and test login. Build a Docker image as a non-root user, run it on localhost, and inspect logs. Add multi-stage TypeScript build to your project with a locked dependency tree. Add PostgreSQL/Redis Compose services and named volumes, test restart persistence and service DNS.
### Lab B — Continuous integration and shutdown
Create a feature branch and PR, add GitHub Actions workflow running tests/build/lint, and protect main when repository settings allow. Add liveness/readiness, graceful shutdown and a bounded drain. Test stop during an in-flight request. Store deployment credentials in an approved secret mechanism, not in YAML. Write a staging deployment plan with immutable image, smoke test and rollback.
### Acceptance criteria
- [ ] Container runs without root, only intended port exposed, DB/Redis on internal network, data persists; Docker build reproducible for locked app dependencies.
- [ ] CI passes for your actual application; deliberately failing test fails CI; signal handling and readiness behavior demonstrated. Explain delivery vs deployment.
### Hints and solution approach
Start with the supplied standard-library service and Compose file. Adapt the multi-stage Dockerfile template to your app with npm lockfile. A sample CI workflow at repository root runs the dependency-free examples; extend it with your app-specific tests.

### Self-review
Explain the problem each implemented component solves, one alternative, one failure case and how your tests demonstrate correctness. Mark unfinished or simulated steps explicitly.
