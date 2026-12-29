# NyxGen IT palette

Black, orange and paper. Nothing else. The variables live in `:root` in `src/index.css`; use them, never a new hex value.

| Variable | Hex | Use |
| --- | --- | --- |
| `--ink` | `#0b0b0f` | Main background; text on light or orange backgrounds |
| `--charcoal` | `#15151b` | Raised panels on black |
| `--paper` | `#faf7f2` | Text on black; light sections |
| `--orange-100` | `#ffe6d8` | Palest tint: warm light sections, first chart colour |
| `--orange-200` | `#ffc9aa` | Light cards and sections |
| `--orange-300` | `#ffa678` | Mid tint: cards, soft labels on black |
| `--orange-400` | `#ff8547` | Charts, hero rings |
| `--orange` | `#ff671e` | **The brand orange.** Buttons, links, focus, highlights |
| `--orange-600` | `#ed5410` | Deep orange, hero light only |
| `--orange-700` | `#b83c08` | Orange type on paper or a pale tint |

Greys are ink or paper at lower opacity (`text-white/70`, `text-black/70`).

## Rules

1. Text on any orange from 100 to 600 is ink, never white. Small text there is at least 80% ink.
2. Orange type on a light background is `--orange-700`; `--orange` is too pale there (2.7:1).
3. Charts run from `--orange-100` to `--orange`, and every mark also has a text label.
4. Errors are orange and "yes" is the text colour, always with words or an icon beside them.
5. Not recoloured, because they belong to someone else or show something real: country flags, the Google "G", the WhatsApp button (its own green, `#25d366`, with a white icon), client and review-site logos, photos, videos, screenshots, and the mascot's seasonal hat.
