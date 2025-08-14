# Acme Admin – Design Prototype

A polished, accessible admin panel prototype with design tokens, light/dark themes, tables, a right-side details drawer, and a command palette.

## Run

- Open `index.html` in a browser.

## Highlights

- Design tokens in `styles/tokens.css` (colors, spacing, radius, motion, typography)
- Light/Dark theme with OS detection + toggle; persists in localStorage
- Global search, filter chips, density control, sticky table header, sortable columns
- Right drawer for non-blocking details/edit
- Command palette (Ctrl/Cmd+K)
- Keyboard: `/` focuses global search, `Esc` closes overlays
- Toasts with optional action (e.g., Undo)

## Shortcuts

- `/` Focus global search
- `Ctrl/Cmd + K` Open command palette
- `Esc` Close command palette or details drawer

## Customize

- Change the brand accent by adjusting the `--accent-*` tokens in `styles/tokens.css`
- Adjust density default in `scripts/app.js` (state.density)
- Modify columns or data in `scripts/app.js` (generateOrders)

## Notes

This prototype is framework-free (vanilla HTML/CSS/JS) to keep it portable and easy to drop into any stack.