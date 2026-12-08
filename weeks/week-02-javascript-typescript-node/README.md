# Week 02: JavaScript, TypeScript and Node.js

[Course home](../../README.md) · [Weekly assignments](ASSIGNMENTS.md) · [Example code](../../examples/02-node/README.md)

**Study plan:** Read the concepts in order; reproduce examples; complete the labs; then explain trade-offs and failure cases without notes. The later paragraphs of each topic move from fundamentals to operational considerations.

## Learning objectives

- JavaScript ES6+ syntax
- Objects, arrays and destructuring
- Modules and package management (npm)
- Callbacks, promises and async/await
- Event loop and call stack
- Blocking vs non-blocking I/O
- Error handling
- TypeScript types, interfaces and generics
- Node.js file system and streams
- Environment variables

## JavaScript ES6+ syntax

Use `const` for bindings that are not reassigned and `let` for changing bindings. `const` does not make an object immutable. Arrow functions are convenient but have lexical `this`; ordinary functions can have their own call-dependent `this`. Template literals interpolate values (`` `${name}` ``), default parameters fill omitted or undefined arguments, and optional chaining safely handles nullish values. Use strict equality `===` rather than automatic coercion: `0 === '0'` is false. Example: `const total = (price, count = 1) => price * count;` computes a line total. Learn primitives, truthiness, scope, closures and exceptions before frameworks.

## Objects, arrays and destructuring

Objects map keys to values; arrays are ordered collections. `map` transforms items, `filter` selects items, `find` returns the first match, and `reduce` accumulates a result. `const {id, name} = user` extracts fields; `const copy = {...user, name: 'New'}` makes a shallow copy. Nested objects still share references. Example: `items.filter(x => x.inStock).map(x => x.id)` returns available IDs. Validate external data before assuming it has the expected shape. Arrays are not ideal for constant-time lookup by arbitrary ID: use a Map when appropriate.

## Modules and package management (npm)

Modules isolate and expose code. ES modules use `import` and `export`; CommonJS uses `require` and `module.exports`. For `.js` files set `"type":"module"` in package.json when using ESM, or use `.mjs`. `npm init -y` creates a package; `npm install express` adds a runtime dependency; `npm install -D typescript` adds a development dependency. Commit the lockfile and use `npm ci` in CI for reproducible installs. `npm run test` invokes a script. Avoid mixing module systems without understanding interoperability; review dependencies and avoid executing packages from unknown sources.

## Callbacks, promises and async/await

A callback is a function passed to another function to execute later. A Promise settles fulfilled or rejected, once; `await` suspends the current async function without blocking the entire process while asynchronous work completes. `await readFile(path, 'utf8')` resolves to text; surround with try/catch when you can handle failures. Independent requests can run together with `Promise.all`, but one rejection rejects the aggregate, without cancelling remaining tasks. `Promise.allSettled` collects every outcome. Do not use an unbounded `Promise.all` for thousands of DB queries: limit concurrency. Returning or awaiting promises also matters for correct error propagation.

## Event loop and call stack

Synchronous JS executes on the call stack. Node schedules asynchronous I/O through the operating system or libuv worker pool, then invokes ready callbacks in the event loop; promise reactions run as microtasks. Example: `console.log('A'); setTimeout(()=>console.log('C'),0); Promise.resolve().then(()=>console.log('B'));` prints A, B, C in ordinary execution. A zero timer is a minimum scheduling delay, not an exact time. A long CPU-bound loop blocks callbacks for all clients on that JS thread. Node also supports worker threads and multiple processes; it is not true that the entire runtime uses only one thread.

## Blocking vs non-blocking I/O

`readFileSync` waits on the calling thread; `await readFile` permits other requests to progress while waiting. Asynchronous APIs improve concurrency for I/O-bound workloads but do not magically accelerate CPU-bound hashing or image processing. Use worker threads or background workers for expensive CPU tasks, with bounded queues. Example: 100 requests waiting on a database can overlap; a synchronous 100 ms CPU loop blocks the event loop and raises other requests' latency. Measure event-loop delay and connection-pool saturation instead of assuming more concurrency is always better.

## Error handling

Throw an Error with useful context and preserve its cause where possible. `try/catch` handles thrown exceptions and rejected promises that are actually awaited. Distinguish expected failures (invalid input, missing row) from unexpected failures (broken dependency). At the request boundary, map expected failures to suitable statuses, log unexpected errors with request IDs, and return a generic message rather than a stack trace. Do not silently swallow errors. In a process-level unrecoverable failure, stop accepting traffic and let a supervisor restart after cleanup; do not blindly continue with potentially corrupted state.

## TypeScript types, interfaces and generics

TypeScript adds compile-time checking to JavaScript. `type User = {id: number; email: string}` describes a shape; interfaces can describe and extend object contracts. Union types express alternatives (`'pending' | 'done'`); narrowing uses runtime checks to distinguish them. A generic such as `function first<T>(xs:T[]):T|undefined {return xs[0]}` preserves the element type. Enable `strict` in tsconfig and prefer `unknown` to `any` for external values. Types are erased during compilation; a client can still send invalid JSON, so perform runtime validation. Compile with `tsc` or use a development runner and test output.

## Node.js file system and streams

`node:fs/promises` handles asynchronous reads and writes. Loading a 2 GB file into memory can exhaust RAM; a readable stream delivers chunks, a writable stream consumes them. `pipeline` from `node:stream/promises` handles backpressure and propagates failures. Example: `await pipeline(createReadStream('in.txt'),createGzip(),createWriteStream('out.gz'))`. Backpressure slows a fast producer when a consumer cannot keep up. Avoid resolving arbitrary user-supplied file paths outside a trusted directory. A JSON file is convenient for labs but concurrent updates can lose data; production uses a suitable database.

## Environment variables

Environment variables inject deployment-specific configuration without changing source code. `process.env.PORT` is a string or undefined; parse and validate it before startup. Set `PORT=3000 node server.mjs` on a Unix-like shell. Keep `.env` out of Git, commit `.env.example` with placeholders, and use a secret store or deployment injection for credentials. Do not log all environment variables or expose them in frontend bundles. Fail fast when required configuration is missing. Environment variables are not a complete secret-management solution, especially for rotation and access auditing.

## Further reading

[JavaScript.info](https://javascript.info/) · [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) · [Node learn](https://nodejs.org/en/learn)

## Finish the week

Complete [the assignments and acceptance criteria](ASSIGNMENTS.md). Update [your progress](../../PROGRESS.md).
