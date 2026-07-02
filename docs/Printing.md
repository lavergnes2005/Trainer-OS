# Trainer OS — Print Engine

## Philosophy
Printing is document generation, not responsive web design.
The print card is treated like a PDF — designed with absolute physical dimensions,
independent of the screen layout entirely.

## Rules
- Physical units only: `in`, `pt`, `mm`
- Never use: `zoom`, `transform:scale`, `vw`, `vh`, `window.innerHeight`, pixel math
- Page: US Letter 8.5 × 11 in, 0.4 in margins → 7.7 × 10.2 in printable area
- Print CSS lives exclusively in `print.css`
- Print HTML uses `pc-` prefixed class names (print card), separate from screen classes

## Adaptive Row Heights
Row height adjusts based on exercise count so the card always fills the page:

| Exercises | Tier    | Approx Row Height |
|-----------|---------|-------------------|
| 1–4       | Large   | ~1.4 in           |
| 5–7       | Medium  | ~0.9 in           |
| 8–10      | Compact | ~0.6 in           |
| >10       | Overflow| Second page       |

Row height is calculated in `calcRowHeight()` in `print.js` using physical inch values.

## Column Widths (must sum to 7.7 in)
- Exercise: 1.9 in
- Current prescription: 1.7 in
- 6 × week cells: 0.683 in each = 4.1 in
- Total: 7.7 in ✓

## Render Functions
- `renderPrintHeader(client)` → client name, date, version
- `renderExerciseRow(row, rowHeight)` → single exercise row
- `renderExerciseTable(rows)` → full table with colgroup and adaptive heights
- `buildPrintCardHtml(client)` → complete card HTML
