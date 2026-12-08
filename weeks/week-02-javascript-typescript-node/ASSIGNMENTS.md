# Week 02 practical assignments: Persistent CLI and asynchronous Node

[Lessons](README.md) · [Course home](../../README.md) · [Reference examples](../../examples/02-node/README.md)

Work on your own local or explicitly authorized test systems with synthetic data. Commit your implementation and a short `lab-report.md` containing commands, results, failures, design decisions and limitations. Try the assignment before reading the hints. Never commit credentials.

### Lab A — Language and concurrency
Build an array of products, filter stocked products, calculate totals, destructure fields, and write a generic `first<T>` function in a strict TypeScript project. Predict then run the event-loop example. Compare `Promise.all` and sequential awaits using independent 100 ms delays; measure and explain why CPU-heavy loops differ.
### Lab B — CLI task manager
Implement `node tasks.mjs add "Read docs"`, `list`, `done ID`, and `remove ID`. Persist JSON asynchronously, use stable IDs, validate input, and handle missing/corrupt files without overwriting corrupted data. Write a streaming copy/compression script for a generated file and observe memory rather than reading it all at once. Add an npm script and `.env.example` for the data path.
### Acceptance criteria
- [ ] CLI persists across processes, reports invalid IDs, and uses async FS; TypeScript strict mode rejects an incorrect type; no secrets committed.
- [ ] Record output ordering and elapsed timings; explain why simultaneous writes to a JSON file can lose updates. Add a note that the CLI assumes one writer at a time.
### Hints and solution approach
Read and parse once per command, write to a temporary file then rename for safer single-writer updates. Atomic replacement does not solve competing writers. Use `pipeline` for streams and `node:assert/strict` for checks. See the reference CLI and event-loop scripts.

### Self-review
Explain the problem each implemented component solves, one alternative, one failure case and how your tests demonstrate correctness. Mark unfinished or simulated steps explicitly.
