# Changelog

All notable changes to **OmniCalc Pro** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Removed
- Removed `.github/workflows/deploy-hf.yml` and Hugging Face Space references after decommissioning the Space.

## [1.0.0] - 2026-12-14

### Added
- Five integrated computational modes: Scientific, Programmer (64-bit/32-bit/16-bit/8-bit bitwise + interactive bit grid), Metrology & Live FX Converter, Financial & Growth (Loan EMI, Compound Growth, Bill & Tip Splitter), and 2D Canvas Function Plotter.
- Four hardware-inspired aesthetic themes: **Obsidian Titanium**, **Braun ET66 / Bauhaus**, **Tokyo VFD 1984**, and **Nordic Monolith**.
- Live foreign exchange rate syncing via `open.er-api.com` (with fallback to `api.exchangerate-api.com`) and local caching.
- Persistent calculation paper tape drawer with search, mode filters, click-to-recall, and CSV/JSON export.
- Synthesized Web Audio API mechanical keyclick feedback and full physical keyboard shortcuts.
- Automated Vitest unit & component test suite with `@vitest/coverage-v8` reporting.
- Cross-platform GitHub Actions CI matrix (Ubuntu, macOS, Windows × Node 22/24), `npm audit` vulnerability scan, Dependabot, release workflow, and Hugging Face Spaces deployment workflow.
- Reproducible Playwright screenshot generator script in `docs/capture-screenshots.mjs`.

### Fixed
- Fixed `sanitizeExpression` in `src/utils/mathParser.ts` so `log10(...)` and `log2(...)` are not rewritten with implicit multiplication.
- Fixed light-theme text contrast in form inputs, mode dock, and Programmer mode register readouts.
- Upgraded `mathjs` and resolved all `npm audit` dependency vulnerabilities.
