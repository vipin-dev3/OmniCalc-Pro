# OmniCalc Pro

[![CI](https://github.com/vipin-dev3/OmniCalc-Pro/actions/workflows/ci.yml/badge.svg)](https://github.com/vipin-dev3/OmniCalc-Pro/actions/workflows/ci.yml)
[![Hugging Face Space](https://img.shields.io/badge/🤗%20Space-OmniCalc%20Pro-f59e0b)](https://huggingface.co/spaces/vipin-dev7/OmniCalc-Pro)
[![License: MIT](https://img.shields.io/github/license/vipin-dev3/OmniCalc-Pro)](./LICENSE)

**A multi-mode precision web computational workbench combining Scientific, 64-bit Programmer, Metrology & Live FX, Financial/EMI, and 2D Canvas Graphing calculators in one tactile interface.**

Engineers, developers, and students routinely bounce between a desktop scientific calculator, a programmer bit-mask tool, a unit/currency converter, a loan amortizer, and a function plotter. **OmniCalc Pro** unifies all five workflows into a keyboard-first, zero-backend browser instrument with physical keycap ergonomics, a persistent paper tape, and live market exchange rates.

> **Live Demo:** [Hugging Face Spaces (`vipin-dev7/OmniCalc-Pro`)](https://huggingface.co/spaces/vipin-dev7/OmniCalc-Pro)

---

## Visual Overview

| Scientific Mode (*Obsidian Titanium*) | Programmer Mode (*Braun ET66 / Bauhaus*) |
| :---: | :---: |
| ![Scientific Mode in Obsidian Titanium theme](docs/screenshots/scientific-obsidian.png) | ![Programmer Mode in Braun ET66 theme](docs/screenshots/programmer-braun.png) |

| Metrology & Live FX Converter | Financial & Loan EMI | 2D Function Plotter |
| :---: | :---: | :---: |
| ![Metrology and Currency Converter](docs/screenshots/converter-fx.png) | ![Financial EMI Calculator](docs/screenshots/financial-emi.png) | ![2D Canvas Function Plotter](docs/screenshots/graphing-plotter.png) |

*(All screenshots are generated deterministically from the production build via [`docs/capture-screenshots.mjs`](docs/capture-screenshots.mjs).)*

---

## How It Works

```mermaid
flowchart TB
  User["User Input (Keyboard, Mouse, Touch)"] --> Nav["ModeNavigation (01-05)"]
  Nav --> Sci["ScientificMode"]
  Nav --> Prog["ProgrammerMode"]
  Nav --> Conv["ConverterMode"]
  Nav --> Fin["FinancialMode"]
  Nav --> Graph["GraphingMode"]

  Sci --> Math["mathParser.ts (Math.js v15 + DEG/RAD scope)"]
  Graph --> Math
  Prog --> Bit["bitwiseHelper.ts (BigInt 8/16/32/64-bit)"]
  Conv --> FX["currencyService.ts (open.er-api.com + fallback)"]
  Fin --> Fmt["formatters.ts (Intl.NumberFormat + EMI/Growth)"]

  Math --> Ctx["React Contexts (Theme, History, Sound, Toast)"]
  Bit --> Ctx
  FX --> Ctx
  Fmt --> Ctx

  Ctx --> Store["Browser localStorage (History Tape, Theme, FX Cache)"]
  Ctx --> Audio["Web Audio API (sound.ts mechanical click)"]
```

1. **Pure Computational Engines (`src/utils/`)**: Expression parsing, DEG/RAD trigonometry, `BigInt` bitwise arithmetic, currency cross-rate math, and amortization formulas live in pure, unit-tested TypeScript modules decoupled from React components.
2. **State & Persistence (`src/context/`)**: `ThemeContext`, `HistoryContext`, `SoundContext`, and `ToastContext` coordinate theme CSS tokens, a 200-entry calculation paper tape, synthesized mechanical click audio, and clipboard notifications—persisted automatically to `localStorage`.
3. **Live FX Resilience**: Currency mode fetches real-time USD-anchored rates from `open.er-api.com` (falling back to `api.exchangerate-api.com`), caches them locally, and lets you override or reset custom rates anytime.

---

## Quick Start (< 60 Seconds)

**Prerequisites:** Node.js `>= 22.12` and `npm`.

```bash
git clone https://github.com/vipin-dev3/OmniCalc-Pro.git
cd OmniCalc-Pro
npm ci
npm run dev
```

Open **`http://localhost:3000`** in your browser. No `.env` file or API keys are required for local development (see [`.env.example`](.env.example) for optional CI/CD deployment variables).

### Verify Locally (Lint, Type-Check, Tests, Build)

```bash
npm run lint           # ESLint static analysis
npm run typecheck      # TypeScript strict check
npm run test:coverage  # Vitest unit & component suite + v8 coverage
npm run build          # TypeScript + Vite production bundle -> dist/
npm run preview        # Serve production build locally on port 4173
```

---

## Command, Shortcut & Configuration Reference

### npm Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite dev server on `http://localhost:3000` |
| `npm run build` | Run `tsc` and build production bundle to `dist/` |
| `npm run preview` | Preview built `dist/` bundle locally |
| `npm run lint` | Run ESLint across all TypeScript/TSX files |
| `npm run typecheck` | Run TypeScript compiler without emitting files |
| `npm test` | Run Vitest suite once (`vitest run`) |
| `npm run test:coverage` | Run Vitest with `@vitest/coverage-v8` report |
| `npm run docs:screenshots` | Regenerate UI screenshots in `docs/screenshots/` |

### Global Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Alt + 1` … `Alt + 5` | Switch between Scientific, Programmer, Metrology & FX, Financial, and 2D Plotter |
| `Alt + H` | Toggle Calculation Paper Tape drawer |
| `?` or `Shift + /` | Open Hardware Hotkey Reference modal |
| `Enter` / `=` | Evaluate current expression or bitwise operation |
| `Escape` / `Backspace` | Clear All (`AC`) / Delete before cursor |
| `←` / `→` | Move expression input cursor |

### Browser Storage & Environment Config

| Key / Variable | Location | Purpose |
| :--- | :--- | :--- |
| `omni_calc_theme` | `localStorage` | Active theme (`modern-dark`, `clean-light`, `cyberpunk-neon`, `oled-black`) |
| `omni_calc_history` | `localStorage` | Up to 200 persisted paper-tape calculation entries |
| `omni_calc_sound` | `localStorage` | Mechanical keypad audio toggle (`true` / `false`) |
| `omni_calc_currencies` | `localStorage` | Cached or custom USD-anchored FX rates |
| `omni_calc_currency` | `localStorage` | Preferred Financial mode currency (`USD`, `INR`, `EUR`, etc.) |
| `HF_TOKEN` | GitHub Secret (CI only) | Hugging Face write token used by [`.github/workflows/deploy-hf.yml`](.github/workflows/deploy-hf.yml) |

---

## Sample Usage & Verified Outputs

Below are real inputs and outputs verified in the test suite (`src/utils/__tests__/`):

| Mode | Input / Operation | Output | Tested In |
| :--- | :--- | :--- | :--- |
| **Scientific (`DEG`)** | `sin(90) + log10(1000)` | `4` | [`mathParser.test.ts`](src/utils/__tests__/mathParser.test.ts) |
| **Scientific (`Complex`)** | `sqrt(-4)` | `2i` | [`mathParser.test.ts`](src/utils/__tests__/mathParser.test.ts) |
| **Programmer (`BYTE`)** | `HEX FF` (Unsigned / Signed 2's-C) | `DEC 255` / `-1`, `OCT 377`, `BIN 11111111` | [`bitwiseHelper.test.ts`](src/utils/__tests__/bitwiseHelper.test.ts) |
| **Programmer (`Bitwise`)** | `0b10000001 ROL 1` (`BYTE`) | `0b00000011` (`3`) | [`bitwiseHelper.test.ts`](src/utils/__tests__/bitwiseHelper.test.ts) |
| **Financial (`USD` / `INR`)** | `formatCurrency(100000, 'INR')` | `₹1,00,000.00` | [`formatters.test.ts`](src/utils/__tests__/formatters.test.ts) |
| **2D Plotter** | `compileGraphFunction('x^2 - 4')(2)` | `0` (`1/x` at `0` returns `null`) | [`mathParser.test.ts`](src/utils/__tests__/mathParser.test.ts) |

---

## Tech Stack & Dependencies

All direct dependencies are pinned in [`package.json`](package.json):

| Package | Version | Justification |
| :--- | :--- | :--- |
| `react` / `react-dom` | `18.3.1` | Component model and concurrent rendering for the 5 calculator workspaces |
| `mathjs` | `15.3.0` | Safe expression evaluation, arbitrary-scope trig/log functions, complex numbers, and graph compilation |
| `recharts` | `2.15.4` | Responsive SVG Donut and Area charts in Financial & Loan EMI mode |
| `framer-motion` | `11.18.2` | Hardware spring transitions for mode tabs, paper-tape drawer, and keycap feedback |
| `lucide-react` | `0.475.0` | Crisp, tree-shakeable vector iconography |
| `clsx` / `tailwind-merge` | `2.1.1` / `2.6.1` | Deterministic class composition alongside Tailwind CSS design tokens |
| `vite` + `typescript` | `6.4.6` / `5.9.3` | Fast HMR, strict static typing, and manual vendor chunk splitting (`dist/`) |
| `vitest` + `@testing-library/react` | `5.1.2` / `16.3.3` | Fast unit and DOM component testing with `@vitest/coverage-v8` |
| `eslint` + `typescript-eslint` | `10.17.0` / `8.75.0` | Flat-config linting with React Hooks and unused-symbol enforcement |

---

## Project Structure

```text
OmniCalc-Pro/
├── .github/
│   ├── ISSUE_TEMPLATE/         # Bug report and feature request templates
│   ├── workflows/
│   │   ├── ci.yml              # Multi-OS (Ubuntu/macOS/Windows) × Node 22/24 CI + npm audit
│   │   ├── deploy-hf.yml       # Automated dist/ upload to Hugging Face Spaces
│   │   └── release.yml         # Tag-triggered GitHub Release archive builder
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── dependabot.yml          # Weekly npm & GitHub Actions dependency updates
├── docs/
│   ├── capture-screenshots.mjs # Reproducible Playwright screenshot generator
│   ├── screenshots/            # Generated PNG screenshots for all 5 modes
│   └── README.md               # Instructions to regenerate documentation assets
├── public/
│   └── _redirects              # SPA fallback rule for Netlify
├── src/
│   ├── components/
│   │   ├── common/             # DisplayScreen, KeypadButton, ShortcutsModal
│   │   ├── history/            # HistoryDrawer (paper tape) & HistoryItem
│   │   ├── layout/             # Header (theme/audio/tape) & ModeNavigation
│   │   ├── modes/              # Scientific, Programmer, Converter, Financial, Graphing
│   │   └── __tests__/          # React Testing Library integration tests
│   ├── context/                # Theme, History, Sound, and Toast React contexts
│   ├── test/                   # Vitest jsdom setup & Canvas/ResizeObserver mocks
│   ├── types/                  # TypeScript interfaces for modes, converter, finance, graphing
│   ├── utils/                  # mathParser, bitwiseHelper, currencyService, formatters, exportHelper, sound
│   ├── App.tsx                 # Root shell, mode transitions, and global hotkeys
│   ├── index.css               # Theme CSS custom properties & tactile keycap utilities
│   └── main.tsx                # Application entrypoint
├── .editorconfig
├── .env.example
├── .pre-commit-config.yaml
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE                     # MIT License
├── SECURITY.md
├── eslint.config.js
├── netlify.toml
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

---

## Features & Themes

- **4 Industrial Design Themes**:
  1. **Obsidian Titanium** — Anodized dark chassis with aerospace amber (`#f59e0b`) accents.
  2. **Braun ET66 / Bauhaus** — Warm bone casing, charcoal keys, vintage LCD reflector, and Dieter Rams orange (`#ea580c`) action key.
  3. **Tokyo VFD 1984** — Vacuum-fluorescent emerald phosphor (`#10b981`) terminal aesthetic.
  4. **Nordic Monolith** — Pure `#000000` OLED contrast with arctic ice (`#38bdf8`) accents.
- **Paper Tape History**: Filterable log with one-click recall and CSV/JSON export.
- **Zero-Asset Mechanical Audio**: Real-time Web Audio API switch click synthesis.

---

## Roadmap

- [ ] Expand component test coverage across Programmer bit-toggling and Graphing pan/zoom interactions
- [ ] Add CSV amortization schedule export in Financial mode
- [ ] Add PWA offline manifest & service worker support

---

## Contributing & Security

- Read [CONTRIBUTING.md](CONTRIBUTING.md) for development setup, commit conventions, and PR guidelines.
- See [CHANGELOG.md](CHANGELOG.md) for release history and [SECURITY.md](SECURITY.md) for vulnerability reporting.

## License

Licensed under the [MIT License](LICENSE).
