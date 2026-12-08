# Week 01: Internet and backend fundamentals

[Course home](../../README.md) · [Weekly assignments](ASSIGNMENTS.md) · [Example code](../../examples/01-http/README.md)

**Study plan:** Read the concepts in order; reproduce examples; complete the labs; then explain trade-offs and failure cases without notes. The later paragraphs of each topic move from fundamentals to operational considerations.

## Learning objectives

- Client-server architecture
- IP addresses, ports and sockets
- DNS and domain names
- TCP, UDP and TCP handshake
- HTTP and HTTPS
- HTTP methods: GET, POST, PUT, PATCH, DELETE
- HTTP headers, status codes and request body
- JSON, cookies and sessions
- REST API fundamentals
- Web server vs application server

## Mental model

```mermaid
flowchart LR
 A[Client] --> B[DNS and network]
 B --> C[HTTP server]
 C --> D[Business logic]
 D --> E[Database]
 C --> A
```

## Client-server architecture

A client is a program that requests a service, such as a browser or mobile app. A server listens for requests, executes application logic and sends responses. A backend is the server-side software, including the code, database and related services. The client should never be trusted to enforce business rules: an attacker can bypass a UI and send an HTTP request directly. For example, a shopping app displays a price, but the server must calculate the price from its own product database before accepting an order. The client and server can run on the same machine during development.

## IP addresses, ports and sockets

An IP address identifies a network interface; a port identifies a transport endpoint on that host. IPv4 uses 32 bits (e.g. `127.0.0.1`, the loopback address); IPv6 uses 128 bits (`::1` is loopback). TCP and UDP have independent port spaces. A socket is the OS abstraction through which a program communicates. A TCP connection is identified by protocol plus source IP/port and destination IP/port. A server listening on `127.0.0.1:3000` accepts only local connections; listening on `0.0.0.0:3000` accepts on all IPv4 interfaces, subject to firewall rules. Try `lsof -iTCP:3000 -sTCP:LISTEN` on macOS. A NAT device can translate private addresses and ports; a private IP is not necessarily reachable from the internet.

## DNS and domain names

DNS translates names into records. A recursive resolver checks its cache, then may ask root, top-level-domain and authoritative servers to obtain an A (IPv4) or AAAA (IPv6) record. CNAME aliases a name to another name; MX locates mail servers. TTL controls how long a DNS record can be cached. `dig example.com A` shows an answer and TTL. Changing a DNS record does not instantly change cached records. DNS resolves the host, not the URL path. An application may connect to a CDN or load balancer rather than the origin server itself.

## TCP, UDP and TCP handshake

TCP supplies a reliable, ordered byte stream. A normal connection starts SYN → SYN-ACK → ACK; sequence numbers, acknowledgments and retransmissions deal with loss, and flow/congestion control regulate sending. TCP has no inherent message boundaries: one write may arrive in several reads. UDP sends individual datagrams without guaranteeing delivery, ordering or deduplication. DNS commonly uses UDP and can also use TCP; HTTP/3 uses QUIC over UDP to provide reliable streams. Example: transferring an invoice must preserve bytes, whereas some real-time audio can tolerate loss. A connection timeout and a request timeout are different; a healthy TCP connection does not guarantee a healthy application.

## HTTP and HTTPS

HTTP defines request/response semantics. A request contains a method, target, headers and optionally a body; the response contains a status, headers and optionally a body. HTTPS adds TLS, which encrypts traffic, detects tampering and authenticates the server using a trusted certificate for its hostname. TLS does not ensure that application logic is safe or that a client is authorized. HTTP/1.1 can reuse connections, HTTP/2 multiplexes streams, and HTTP/3 uses QUIC. Example: `curl -v https://example.com` displays connection and protocol details. Never turn off certificate validation as a permanent workaround.

## HTTP methods: GET, POST, PUT, PATCH, DELETE

GET retrieves a representation and must not be used to perform business mutations. POST submits data or starts an action (e.g. creating an order). PUT replaces the representation at a known URI according to the API contract. PATCH applies partial changes. DELETE requests removal. GET is safe and idempotent; PUT and DELETE are intended to be idempotent; POST and PATCH are not inherently idempotent. Idempotent means repeating the operation has the same intended effect, not necessarily the same response. For example, a second DELETE can return 404 without recreating the removed object.

## HTTP headers, status codes and request body

Headers carry metadata: `Content-Type: application/json` describes the body; `Accept` expresses a preferred response format; `Authorization: Bearer ...` carries a credential. Status classes are 1xx informational, 2xx success, 3xx redirection, 4xx client errors and 5xx server errors. Common statuses: 200 OK, 201 Created (often with Location), 204 No Content, 400 Bad Request, 401 missing/invalid authentication, 403 forbidden, 404 not found, 409 conflict, 429 too many requests, 500 unexpected failure and 503 unavailable. A request body contains data, not an implicit authorization claim. The server must enforce body limits and parse only expected formats.

## JSON, cookies and sessions

JSON represents objects, arrays, strings, numbers, booleans and null; keys and strings use double quotes. A cookie is a small value stored by the browser and automatically sent on matching requests. A session commonly stores user state on the server and gives the browser a random session identifier in a cookie. Example: the login response sets a cookie; a later `/profile` request uses it to find the session. `HttpOnly` limits script access, `Secure` restricts sending to HTTPS, and `SameSite` helps limit cross-site sending. Cookies are not encrypted just because they are cookies. Never place passwords in them; use expiry and session rotation.

## REST API fundamentals

REST is an architectural style built around resources, a uniform interface, stateless requests, cacheability and layered components. A typical HTTP API models resources with URIs (`/products/42`), representations such as JSON, and meaningful methods/status codes. Stateless means each request contains sufficient context; it does not prohibit storing durable resource state in a database. A JSON-over-HTTP API is not automatically fully RESTful. Example: `GET /orders/7` returns the order; `POST /orders` creates one. Prefer predictable resource URLs over action names when the operation naturally maps to a resource.

## Web server vs application server

A web server receives HTTP traffic and may serve static files, terminate TLS, compress responses or proxy traffic. An application server runs business logic. Nginx often acts as the public web server and forwards `/api` to an internal Node.js process; Node can also accept HTTP directly. Splitting these roles allows independent configuration and scaling. The reverse proxy must set trusted forwarding headers correctly, and the application must only trust known proxy hops. A database should generally not be exposed to the public internet.

## Further reading

[MDN HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) · [Node HTTP](https://nodejs.org/api/http.html)

## Finish the week

Complete [the assignments and acceptance criteria](ASSIGNMENTS.md). Update [your progress](../../PROGRESS.md).
