# Carom

Carom is a self-contained neon paddle duel for the browser. Shape bank shots around fixed rails by moving your paddle at impact: paddle velocity adds spin, curving the ball after contact.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints. To create the deployable static site:

```bash
npm ci
npm run build
```

The production site is written to `dist/` and can be served from the root of any static web server.

## Controls

- Menus: `W`/`S` or arrow keys; `Enter`/`Space` confirms; `Esc` goes back.
- Solo: `W`/`S` or Up/Down moves player one.
- Versus: `W`/`S` moves player one; Up/Down moves player two.
- `P` or `Esc` pauses. `M` toggles sound.
- Backtick (`` ` ``) toggles the diagnostics overlay.

Matches are first to 11, win by two. Sound is synthesized locally with the Web Audio API. The game performs no runtime network requests and uses no external assets.

For deterministic testing and automation, the running game exposes the documented `window.__carom` API with manual 120 Hz stepping, state snapshots, input injection, and direct scenario setup.
