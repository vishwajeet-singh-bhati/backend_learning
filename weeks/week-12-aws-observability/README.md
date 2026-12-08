# Week 12: Cloud infrastructure and observability

[Course home](../../README.md) · [Weekly assignments](ASSIGNMENTS.md) · [Example code](../../examples/12-observability/README.md)

**Study plan:** Read the concepts in order; reproduce examples; complete the labs; then explain trade-offs and failure cases without notes. The later paragraphs of each topic move from fundamentals to operational considerations.

## Learning objectives

- AWS EC2
- AWS S3 and object storage
- AWS RDS
- IAM roles and permissions
- VPC and security groups
- Nginx reverse proxy
- Domain configuration and SSL certificates
- Structured application logging
- Prometheus metrics
- Grafana dashboards
- Distributed tracing using OpenTelemetry
- Monitoring, alerts and rollback strategies

## AWS EC2

EC2 provides virtual machines. Choose an instance, OS image, region, storage and network configuration; start with a small test environment. Connect with SSH or managed session access, install container tooling, run the app as non-root and restrict ingress. A public IP may change unless you configure a stable address; do not put secrets in instance user data. Set billing alerts before provisioning, watch storage and data transfer, and terminate unused resources. EC2 requires OS patching, monitoring and backups unless managed elsewhere.

## AWS S3 and object storage

Object storage keeps bytes and metadata under a bucket/key, not a traditional filesystem hierarchy. S3 suits uploaded files, backups and static assets. Keep buckets private by default, use IAM-scoped permissions, encryption and lifecycle policies. A presigned URL grants a limited time and operation; authorize its creation, bound uploads, and verify results. Object versioning can help recover overwritten/deleted objects but costs storage. Do not use public ACLs to bypass authorization. Use synthetic files in labs, not sensitive real data.

## AWS RDS

RDS manages relational database instances, including operational tasks such as backups and patching according to configuration. Place the DB in appropriate private subnets/security groups and let the app connect using scoped credentials and TLS. Configure backups, maintenance windows, capacity and monitoring. Multi-AZ deployments improve availability; read replicas serve suitable reads but may lag. Managed does not mean no responsibility: schema, query performance, access and recovery testing remain yours. Avoid exposing a database directly to the internet.

## IAM roles and permissions

IAM controls which principal can perform which action on which resource under which conditions. Policies can allow or deny; explicit denies override allows. A role provides temporary credentials to trusted workloads, avoiding embedded long-lived access keys. Example: an EC2 app role can read/write only `arn:aws:s3:::example-bucket/uploads/*` with the necessary operations, not all S3 buckets. Apply least privilege, separate deployment/runtime roles, enable MFA for human accounts and review access. Never commit access keys or use root credentials for application work.

## VPC and security groups

A VPC is a logically isolated network with subnets, routing and controls. Public subnets have routing that can enable internet access; private subnets do not directly route inbound internet traffic to instances. Security groups are stateful allow rules attached to network interfaces/resources; network ACLs are stateless subnet controls. Example: load balancer allows HTTPS from clients, app security group allows only load balancer traffic, DB allows only app group on 5432. Routing, addresses and firewalls all matter. Avoid broad SSH exposure; use tightly scoped access or managed sessions.

## Nginx reverse proxy

A reverse proxy accepts client requests and forwards them to backend services. Nginx can terminate TLS, serve static files, buffer traffic and distribute requests. Example: `location /api/ { proxy_pass http://app:3000; }` forwards to an internal service; URI rewriting depends on trailing slash semantics. Set forwarded host/protocol/client information and configure app trust appropriately. Use timeouts, body limits and WebSocket/SSE-specific settings. A load balancer can distribute traffic among multiple upstreams; health and failure behavior must be understood.

## Domain configuration and SSL certificates

Register or use a domain, set DNS records pointing to your load balancer/host, obtain a certificate from a trusted CA (e.g. via ACME or a cloud certificate manager), and configure HTTPS. TLS certificates bind public keys to names; they expire and must be renewed. Redirect HTTP to HTTPS once configured; confirm the hostname and certificate chain. Test with curl and browser tools, and monitor expiry. Do not expose private keys, and do not disable verification. Certificate management differs for direct Nginx vs managed load balancers.

## Structured application logging

Structured logs encode fields instead of relying on free-form sentences. Example: `{"level":"info","requestId":"r1","route":"/tasks/:id","status":200,"durationMs":12}`. Use standardized timestamps, levels, correlation IDs and redaction. Collect logs centrally, set retention and avoid high-volume sensitive payloads. A log describes a particular event; metrics aggregate and traces connect operations. Sample noisy requests where appropriate while retaining audit-critical events. Avoid using raw user IDs or URLs indiscriminately in shared logs.

## Prometheus metrics

Prometheus typically scrapes numeric time series exposed by applications. Counters increase (request count), gauges vary (queue depth), histograms track distributions (request duration buckets). Labels identify dimensions such as route template/status, but high-cardinality labels (user ID, raw URL) can overwhelm storage. Example PromQL: `rate(http_requests_total[5m])` estimates requests/sec; histogram_quantile can estimate latency percentiles from buckets. Monitor rate, errors and duration plus saturation. Secure metrics endpoints and choose sensible scrape intervals.

## Grafana dashboards

Grafana visualizes metrics/logs/traces from data sources. Build dashboards around questions: are requests failing, are they slow, is the DB pool saturated, and is the queue growing? Use time ranges, units and clear legends; correlate deployments with changes. Avoid dashboards containing hundreds of unrelated graphs. An alert should be actionable, with severity, owner and runbook. Dashboard screenshots are useful project evidence only if the workload, time window and measurement conditions are documented.

## Distributed tracing using OpenTelemetry

Tracing follows a request across processes. A trace contains spans with operation name, start/end time, attributes and parent/child or link relationships. Propagate trace context (such as W3C traceparent) through HTTP and messages; instrument database calls and workers. OpenTelemetry defines instrumentation and export conventions; a collector can receive/process/export telemetry to a backend. Sampling controls cost; consider retaining errors and slow traces. Never put credentials or sensitive payloads in span attributes. Example: a slow order trace reveals DB pool wait rather than application CPU.

## Monitoring, alerts and rollback strategies

Monitor user-visible reliability and dependencies. Set SLO-based alerts on sustained error or latency deterioration, plus resource saturation and queue age. Alerts need actionable thresholds, deduplication and runbooks. Deploy a known immutable artifact, run smoke tests, and roll back or disable a feature when agreed thresholds fail. Database migrations must be backward-compatible where possible; rolling back app code cannot undo an irreversible data loss. Test alert delivery, backup restore and incident response. Record incident timeline, impact, root causes and prevention actions.

## Further reading

[AWS docs](https://docs.aws.amazon.com/) · [Nginx](https://nginx.org/en/docs/) · [Prometheus](https://prometheus.io/docs/) · [OpenTelemetry](https://opentelemetry.io/docs/) · [Grafana](https://grafana.com/docs/grafana/latest/)

## Finish the week

Complete [the assignments and acceptance criteria](ASSIGNMENTS.md). Update [your progress](../../PROGRESS.md).
