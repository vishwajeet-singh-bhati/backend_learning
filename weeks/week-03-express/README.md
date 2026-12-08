# Week 03: Express and application architecture

[Course home](../../README.md) · [Weekly assignments](ASSIGNMENTS.md) · [Example code](../../examples/03-04-api/README.md)

**Study plan:** Read the concepts in order; reproduce examples; complete the labs; then explain trade-offs and failure cases without notes. The later paragraphs of each topic move from fundamentals to operational considerations.

## Learning objectives

- Creating an Express server
- Routing and route parameters
- Query parameters and request body
- Middleware
- Controllers and services
- Centralized error handling
- Input validation using Zod
- Environment configuration
- Logging
- MVC and layered architecture

## Mental model

```mermaid
flowchart TD
 A[Request] --> B[Middleware]
 B --> C[Controller]
 C --> D[Service]
 D --> E[Repository]
 E --> F[Database]
```

## Creating an Express server

Express is a Node HTTP framework. It wraps HTTP requests and responses and supplies routing and middleware. Install Express in an npm project; `const app=express(); app.use(express.json({limit:'32kb'})); app.get('/health', (req,res)=>res.json({status:'ok'})); app.listen(3000);` creates a small service. `express.json()` parses matching JSON bodies and can reject invalid JSON. Keep server startup separate from creating the app so tests can instantiate it without binding a fixed port. Listening on a port does not make the application secure or durable.

## Routing and route parameters

A route combines a method and path: `app.get('/tasks/:id', handler)` matches `/tasks/12`, with `req.params.id` typically a string. Mount a router under `/api/v1/tasks` to organize feature modules. Static routes such as `/tasks/stats` should be declared before overlapping dynamic routes or use unambiguous paths. Parse and validate identifiers, and return 404 for missing resources. Routes are entry points, not where all business logic should live. Keep authorization checks close to operations and test them.

## Query parameters and request body

Query parameters belong to the URL (`/tasks?status=done&limit=20`); path parameters identify resources; the body carries submitted data. Express exposes `req.query`, `req.params` and `req.body`; each is untrusted. A query can have repeated keys or unexpected shapes; check type and bounds. Example: reject `limit=-4` or a huge limit, accept an integer between 1 and 100. Do not send secrets in URLs because access logs and browser history may record them. Use correct content types and size limits.

## Middleware

Middleware runs in registration order and may modify request context, terminate with a response, or call `next()` to continue. Typical pipeline: request ID → JSON parser → authentication → validation → controller → error middleware. Middleware that never responds or calls next leaves a request hanging. An error middleware has four arguments `(err,req,res,next)` and should be registered after routes. If headers were already sent, delegate to the next error handler. Prefer narrow feature-specific middleware when a rule does not apply globally.

## Controllers and services

A controller translates HTTP details into a service call and translates the result into an HTTP response. A service implements business rules without assuming HTTP exists. A repository handles data access. Example: the controller parses an order request; OrderService checks stock and computes price in a transaction; the repository writes order rows. A CLI or background worker can reuse the service. Avoid a giant controller or a repository that embeds unrelated HTTP concerns. Pass dependencies explicitly to support testing.

## Centralized error handling

Define an application error carrying an appropriate status and safe code; send a consistent response from centralized middleware. For compatibility with Express versions, wrap async handlers with `Promise.resolve(fn(req,res,next)).catch(next)`; Express 5 also forwards rejected async handlers. Log unexpected errors privately; respond with a generic 500. Return 400 for invalid JSON, 404 for missing routes, and 409 for known conflicts. Do not trust arbitrary thrown `status` values from dependencies. Error handling must not return secrets or internal stack traces.

## Input validation using Zod

Runtime schemas check input type, range and shape. Example: `z.object({title:z.string().trim().min(1).max(120),done:z.boolean().optional()}).strict()` accepts known task fields and rejects unexpected fields. `safeParse` returns either data or validation issues; use the parsed data, not the original request. Validate paths, queries and bodies. Validation prevents malformed data but does not replace authorization, database constraints or output encoding. Make API error messages useful without revealing unrelated internal data.

## Environment configuration

Load config once, validate types and ranges, and inject the config into modules. Keep development/test/production differences explicit. Example: `PORT`, `DATABASE_URL`, `LOG_LEVEL` and a permitted origin list. Do not silently default production secrets to `password` or `dev-secret`; refuse to boot if required credentials are missing. Separate application configuration from secret values. Config changes should be reviewed and tested like code changes.

## Logging

Logs explain individual events. Record structured JSON with timestamp, level, request ID, route, status and duration. Use levels such as debug/info/warn/error and redact credentials, tokens, raw private content and sensitive headers. A request ID links logs across middleware and services. Log failed business operations appropriately without logging passwords. High-volume logging can slow a service and cost money; sample noisy events while preserving meaningful security/audit events.

## MVC and layered architecture

MVC originally separates Model (data/domain), View (presentation) and Controller (input). JSON APIs often use routes/controllers, services and repositories instead of HTML views. Dependencies should point toward stable business rules. Example structure `src/tasks/{routes,controller,service,repository}.ts` groups a feature. Layering improves testability and reduces duplication, but an extra interface or class for every trivial function creates unnecessary complexity. Begin with a modular monolith rather than a separate network service for each layer.

## Further reading

[Express guide](https://expressjs.com/en/guide/routing.html) · [Zod](https://zod.dev/)

## Finish the week

Complete [the assignments and acceptance criteria](ASSIGNMENTS.md). Update [your progress](../../PROGRESS.md).
