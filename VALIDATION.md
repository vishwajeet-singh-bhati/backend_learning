# Validation and limitations

Curriculum review: 16 weekly lessons and 16 assignment files. Coverage index lists 180 original topics and six capstone sections. This is a learning curriculum, not a complete production implementation of every assignment.

The included reference examples are intended for local synthetic-data experiments. Node standard-library examples have been checked locally; see results below. Express/Zod/CORS, BullMQ, SQL/MongoDB, Docker/Prometheus/Grafana, Kafka/RabbitMQ, Kubernetes, AWS, OAuth and other external integrations require separately installed dependencies or provider configuration and have not been end-to-end tested here. The API, SQL, manifest and cloud references are teaching examples or scaffolds, not verified production deployments. Official reference links are supplied for further study and version-specific configuration, not individually live-verified. A sample CI workflow is included but has not run on GitHub yet.

## Checks performed

- All relative Markdown links resolve to existing files.
- All 22 `.mjs` files pass `node --check` with Node v22.16.0; JSON files parse successfully.
- Nine dependency-free tests passed: token verification, cart arithmetic and error cases, retry behavior, and the duplicate-delivery simulation.
- Raw HTTP smoke test: 200 health, 404 unknown route, 200 valid JSON, 400 malformed JSON, 413 oversized body.
- Task CLI smoke test: add, persist, mark complete, remove.
- Event-loop example printed A, B, C.
- Consistent hashing simulation: for 10,000 deterministic keys, adding a fourth node remapped 7,514 keys under modulo hashing versus 2,363 under the provided virtual-node ring. This is a simulation, not a live distributed benchmark.

Not executed: third-party dependency installs, external service integration tests, cloud deployment, GitHub Actions on a remote repository, or the learner's capstone implementation.
