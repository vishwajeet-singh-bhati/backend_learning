# Week 12 practical assignments: Deploy and observe

[Lessons](README.md) · [Course home](../../README.md) · [Reference examples](../../examples/12-observability/README.md)

Work on your own local or explicitly authorized test systems with synthetic data. Commit your implementation and a short `lab-report.md` containing commands, results, failures, design decisions and limitations. Try the assignment before reading the hints. Never commit credentials.

### Lab A — Local production-like deployment (required)
Put Nginx in front of the app with PostgreSQL and Redis on an internal network. Configure proxy headers and timeouts; test WebSocket/SSE behavior if enabled. Expose a metrics endpoint with bounded labels, configure Prometheus scrape and Grafana dashboard, produce synthetic traffic. Add structured logs and a request ID. Instrument one HTTP request and worker with OpenTelemetry; show context propagation and inspect a trace in a local collector/backend.
### Lab B — Optional AWS deployment
Before provisioning, create a cost estimate and billing alert; choose region, EC2, IAM role, private S3 bucket and RDS network plan. Deploy only if authorized and budget permits. Restrict ingress, use least-privilege permissions, set DNS/HTTPS with a trusted certificate if you own a domain. Test health, smoke tests, backups, logs and rollback; destroy unused resources. If no budget, submit VPC/security group diagram, policy example and deployment runbook instead; label this design-only.
### Acceptance criteria
- [ ] Local reverse proxy works; metrics/dashboard show request rate, errors and latency; logs and trace correlate a request; one actionable alert and recovery runbook.
- [ ] AWS either tested with documented resources/cleanup or explicitly design-only; no public DB or broad credentials; certificate renewal and rollback documented.
### Hints and solution approach
Use the supplied Nginx, Prometheus and metrics example as a local starting point. Keep dashboards/metrics endpoints private, use official OTel SDK examples for the installed runtime. Cloud services are not assumed free; verify current prices before provisioning.

### Self-review
Explain the problem each implemented component solves, one alternative, one failure case and how your tests demonstrate correctness. Mark unfinished or simulated steps explicitly.
