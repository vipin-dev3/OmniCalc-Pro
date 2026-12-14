# Contributing to OmniCalc Pro

Thank you for considering contributing to **OmniCalc Pro**!

## Development Setup

```bash
git clone https://github.com/vipin-dev3/OmniCalc-Pro.git
cd OmniCalc-Pro
npm ci
npm run dev
```

Visit `http://localhost:3000` to view the application with hot module replacement.

## Code Quality & Checks

Before opening a pull request, verify that all checks pass locally:

```bash
npm run lint           # ESLint static analysis
npm run typecheck      # TypeScript strict check
npm run test:coverage  # Vitest unit & component tests with coverage
npm run build          # Production build verification
```

Optional pre-commit hooks (requires Python `pre-commit`):

```bash
pip install pre-commit
pre-commit install
```

## Commit Style

This repository uses [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` — New user-facing feature or calculator capability
- `fix:` — Bug fix (calculation, UI contrast, accessibility, etc.)
- `docs:` — Documentation or screenshot regeneration updates
- `test:` — Adding or updating tests
- `ci:` — GitHub Actions or workflow updates
- `chore:` — Dependency updates, config, or housekeeping

Explain **why** a change was made in the commit body when non-obvious.

## Pull Request Checklist

- [ ] Tests added or updated for any changed math, bitwise, currency, or UI behavior
- [ ] `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` pass cleanly
- [ ] No secrets or `.env` files committed
- [ ] Screenshots regenerated (`node docs/capture-screenshots.mjs`) if UI changed visually
