# Onboard Sign-Up Form

A sign-up page for a fictional product ("Onboard"), built by me with
accessible client-side validation, a password strength meter, and a
responsive layout.

The layout started as The Odin Project's Sign-Up Form curriculum
exercise; the branding, copy, logo, and validation logic here are my
own, built out further into a portfolio-quality piece.

## Tech stack

Vanilla HTML5, CSS3, and JavaScript (ES modules) — no framework, no
bundler, no dependencies.

## What this is — and isn't

This is a **frontend-only** demo. Submitting the form validates
everything in the browser and shows a success message; it does not
create an account, store data, or talk to a server. There is no
backend here.

## Run it locally

ES modules are blocked when opened directly from `file://`, so serve
the folder instead of double-clicking `index.html`:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Features

- Two-column layout: photo sidebar with the logo mark over a dark,
  semi-transparent bar for readability, sign-up form on the right
- Responsive: sidebar collapses to a top banner at `≤1000px`, form
  fields stack to one column at `≤640px`
- Validation errors are written in plain language next to each field
  (`aria-describedby`, `role="alert"`) instead of relying on color alone
- Password fields: show/hide toggle and a strength meter (`<progress>`)
  that updates live
- Password-match checking, re-validated as either field changes
- On submit, focus moves to the first invalid field so keyboard and
  screen-reader users aren't stranded
- CSS-only fallback (`:user-invalid`) still marks invalid fields red if
  JavaScript fails to load — the form degrades, it doesn't break
- Respects `prefers-reduced-motion`

## Structure

```
index.html
styles.css
script.js          entry point
js/
  validators.js    pure validation/scoring functions, no DOM — unit-testable
  form.js          DOM wiring: blur/input handling, submit flow
images/            logo.svg (own mark) + background photo (see credits)
```

## Credits

- Background photo by [Chris Ried](https://unsplash.com/photos/ieic5Tq8YMk) on
  [Unsplash](https://unsplash.com/photos/ieic5Tq8YMk)

## Deliberately out of scope

- No backend: no real account creation, password hashing, or email
  verification
- No dark mode — would fight the fixed background photo

## Author

Designed & developed by [samiulAsumel](https://github.com/samiulAsumel) · Built with Claude Code
