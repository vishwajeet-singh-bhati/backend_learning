# Week 11: Linux, containers and delivery pipelines

[Course home](../../README.md) · [Weekly assignments](ASSIGNMENTS.md) · [Example code](../../examples/11-docker/README.md)

**Study plan:** Read the concepts in order; reproduce examples; complete the labs; then explain trade-offs and failure cases without notes. The later paragraphs of each topic move from fundamentals to operational considerations.

## Learning objectives

- Linux commands and permissions
- Processes, services and signals
- SSH and remote servers
- Docker images and containers
- Writing Dockerfiles
- Multi-stage builds
- Docker volumes and networking
- Docker Compose
- Git branching strategies
- GitHub Actions
- CI/CD pipelines
- Environment and secret management
- Graceful shutdown and health checks

## Mental model

```mermaid
flowchart LR
 A[Commit] --> B[CI tests]
 B --> C[Build image]
 C --> D[Staging smoke test]
 D --> E[Release and monitor]
```

## Linux commands and permissions

Learn `pwd`, `ls -la`, `cd`, `cat`, `grep`, `find`, `tail -f`, `df -h`, `du -sh`, `ss -lntp` and file permissions. Read/write/execute apply to owner, group and others; directory execute allows traversal. `chmod 600 key` gives owner read/write only. `chown` changes ownership. Run applications as dedicated non-root users and avoid `chmod 777`. Use `sudo` only when needed. On macOS, use `lsof` where Linux tools differ; a Linux VM/container helps practise server commands.

## Processes, services and signals

A process is a running program with PID, memory and open descriptors. `ps`, `top` and `kill -TERM PID` inspect and request termination. SIGTERM is typically a graceful stop request; SIGKILL cannot be caught and should be a last resort. A service manager such as systemd supervises long-running services, restarts on configured failures and collects logs (`journalctl -u service`). Use a dedicated user, working directory, restart limits and environment configuration. Containers often use a different supervisor; ensure signals reach the app process.

## SSH and remote servers

SSH provides encrypted remote terminal access and server authentication via host keys. Generate an Ed25519 key with `ssh-keygen -t ed25519`, protect the private key with permissions/passphrase, and install only the public key on the authorized server. Verify the host fingerprint through a trusted channel before accepting it. `ssh user@host` opens a session; `scp` or SFTP transfers files. Disable unnecessary access, restrict firewall rules and avoid root login where practical. Never expose private keys or blindly disable host key checking.

## Docker images and containers

An image packages application filesystem layers and metadata; a container is a running instance with isolated processes, networking and a writable layer. Containers share a kernel, unlike typical virtual machines. `docker build -t app .`, `docker run --rm -p 127.0.0.1:3000:3000 app` builds and runs locally. The application must bind to the container interface, commonly 0.0.0.0. Use trusted base images, scan dependencies and avoid root. A container is not a perfect security boundary. Data in its writable layer can disappear when replaced.

## Writing Dockerfiles

A Dockerfile declares build steps: FROM base image, WORKDIR, COPY dependency manifests, RUN install, COPY source, USER non-root, EXPOSE documentation, CMD startup. Copy lockfiles before source to reuse dependency layers. `.dockerignore` excludes `.git`, node_modules and secrets. Use `npm ci` with committed lockfiles. Prefer exec-form CMD so signals reach the process. EXPOSE does not publish a port; runtime configuration does. Pin tested image versions/digests for reproducible deployments, and update them deliberately.

## Multi-stage builds

Multi-stage Dockerfiles use separate build and runtime stages. Build stage installs dev dependencies and compiles TypeScript; runtime stage copies compiled output and installs production-only dependencies. This reduces runtime image size and exposure to build tools. Example: `FROM node:22 AS build` then `FROM node:22-slim AS runtime` with `COPY --from=build ...`. The example versions are illustrative; select a supported version and ensure native dependencies match the runtime platform. Never use build args to pass secrets that may be stored in image history; use supported build secret mounts.

## Docker volumes and networking

Named volumes persist data across container replacement; bind mounts expose host paths. Container networks let services resolve each other by names (e.g. `db:5432`), not localhost. Inside a container, localhost refers to that container. Publish only necessary ports; databases used by app containers can remain internal. Back up volume data and test restores. Deleting a volume destroys its data; avoid `docker compose down -v` against valuable state. Use network separation and credentials rather than assuming network isolation alone is enough.

## Docker Compose

Compose defines multi-container local environments in YAML: services, environment, networks, volumes, health checks and dependencies. Example: app, PostgreSQL and Redis on one internal network with only app published. `docker compose up -d`, `docker compose logs -f`, `docker compose ps`, `docker compose down` manage the stack. Startup order does not guarantee readiness; use health checks and app-side bounded retries. Compose is excellent for development and small deployments but not automatically a multi-host orchestrator. Keep secrets out of committed YAML.

## Git branching strategies

Git records commits; branches point to commit histories. A short-lived feature branch plus pull request, code review and CI works well for many teams. Trunk-based development integrates small changes frequently; GitFlow has longer-lived release/develop branches and more coordination. Use meaningful commits, avoid rewriting shared history and protect main. Resolve conflicts by understanding both changes; test after merges. Tag releases and avoid committing secrets or generated binaries. Choose strategy according to team/release needs rather than treating one as universally best.

## GitHub Actions

A workflow under `.github/workflows/` runs jobs on events such as push and pull_request. Jobs have runners and steps. Typical CI checks out code, sets Node, installs from lockfile, lints, tests and builds. Use minimal token permissions, pin trusted action versions/commit SHAs, and do not expose deployment secrets to untrusted PR code. Cache dependencies to accelerate, not replace installation. Use environments/approvals for deployments. A passing workflow is evidence of its checks only, not proof of complete reliability.

## CI/CD pipelines

Continuous integration validates small changes automatically; continuous delivery keeps releasable artifacts; continuous deployment automatically releases approved successful changes. Typical pipeline: lint → test → build immutable image → scan → deploy staging → smoke test → deploy production → observe. Promote the same image digest rather than rebuilding per environment. Coordinate migrations with rolling releases; use canary or blue-green strategies when warranted. Roll back on agreed metrics, and account for irreversible data changes. Keep credentials scoped and logs free of secrets.

## Environment and secret management

Use identical application artifacts across environments and inject environment-specific values at runtime. `.env.example` documents variables, not actual values. Use secret storage, short-lived identity, rotation and separate credentials. Validate configuration before traffic. Avoid exposing secrets through command-line args, debugging output or build layers. Example: staging and production use distinct database URLs and cloud IAM roles; test uses a disposable local database. Document owner and rotation procedure. Revoke leaked credentials rather than just removing their Git commit.

## Graceful shutdown and health checks

Liveness indicates a process should be restarted if unhealthy; readiness indicates whether it should receive traffic. A startup probe handles slow initialization in orchestrators. On SIGTERM, mark unready, stop accepting new work, drain in-flight requests/jobs with a deadline, close DB pools and exit. Return 503 from readiness if critical dependencies are unavailable; avoid making transient DB failure trigger endless liveness restarts. For WebSockets and long jobs, define drain/retry behavior. Test rolling restart while traffic is flowing.

## Further reading

[Docker](https://docs.docker.com/) · [GitHub Actions](https://docs.github.com/actions)

## Finish the week

Complete [the assignments and acceptance criteria](ASSIGNMENTS.md). Update [your progress](../../PROGRESS.md).
