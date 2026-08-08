# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

Onboard Sign-Up Form — a frontend-only, portfolio-quality sign-up page for a
fictional product ("Onboard"). Vanilla HTML/CSS/JS, no framework, no build
step, no backend. See `README.md` for the full feature list and credits.

## Stack

- Plain HTML5, CSS3, vanilla JS (ES modules) — no bundler, no package.json
- No dependencies, no server-side code

## Structure

```
index.html         markup
styles.css          all styles
script.js           entry point, imports js/form.js
js/
  validators.js     pure functions: field error messages, password scoring — no DOM, unit-testable
  form.js           DOM wiring: blur/input listeners, submit flow, focus management
images/             logo.svg + background photo
```

## Running locally

ES modules are blocked from `file://`, so always serve the folder:

```bash
python3 -m http.server 8000
```

## Working conventions

- Keep `js/validators.js` free of DOM access — it stays pure and testable.
  DOM reads/writes belong in `js/form.js`.
- This form intentionally does not submit anywhere or talk to a backend.
  Don't add fetch/XHR calls or wire the `action` attribute to a real
  endpoint unless explicitly asked to turn this into a full-stack project.
- Validation errors must stay in plain language, tied to their field via
  `aria-describedby`, and announced via `role="alert"` — don't rely on
  color alone.
- Preserve the CSS-only `:user-invalid` fallback so the form still marks
  invalid fields if JS fails to load.
- Respect `prefers-reduced-motion` in any new animation/transition.
- No dark mode by design (fixed background photo) — don't add a toggle
  without discussing it first.

## Out of scope (don't add unless asked)

- Backend/API, real account creation, password hashing, email verification
- Build tooling (bundlers, TypeScript, frameworks) — this repo is
  deliberately dependency-free
