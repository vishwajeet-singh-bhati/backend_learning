# Setup (macOS, Linux, Windows/WSL)

Install Git, a supported Node.js LTS release (the dependency-free examples use Node 22-compatible features), npm, a code editor, curl or Postman, and later Docker with Compose. Use official installers or a trusted package manager. Verify `git --version`, `node --version`, `npm --version`, `docker --version`, and `docker compose version` as appropriate. On Windows, use WSL2 or adapt shell syntax. On macOS a version manager such as nvm or fnm can manage Node versions. PostgreSQL, Redis and MongoDB may run in disposable local containers. Never use a production database for labs.

```sh
cd backend-engineering-zero-to-advanced
node examples/02-node/event-loop.mjs
node --test examples/10-testing/*.test.mjs
```

Each example README gives commands. Install third-party dependencies only in its own example or your project directory; review and commit your own lockfile, use `npm ci` thereafter. Official docs linked in each lesson cover version-specific setup. No cloud account is necessary for the core course. If using AWS, check current costs, set budgets, and clean up unused resources. Do not paste real tokens into code or reports. Use `.env.example` placeholders and ignore actual `.env` files.

## Recommended Git workflow

```sh
git init -b main
git add .
git commit -m "Add backend engineering curriculum"
# Create an empty repository on GitHub first, or use GitHub CLI:
# gh auth login
# gh repo create backend-engineering-zero-to-advanced --private --source=. --remote=origin --push
```

If you already created a remote, add its actual URL with `git remote add origin YOUR_REPOSITORY_URL` then `git push -u origin main`. Use a private repository unless you intentionally want public learning notes. Do not commit credentials or private datasets. Create a branch per lab, e.g. `git switch -c labs/week-01`.
