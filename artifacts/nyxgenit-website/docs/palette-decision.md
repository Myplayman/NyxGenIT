# NyxGen IT — Palette Decision

**Chosen direction:** Variant C — Warm Coral on warm-paper.

The forest green from the wordmark is **demoted** out of the primary slot and
kept only as a supporting decorative tone (footer, dark CTA bands, ivy art,
selected wordmark accents). The new accent is a saturated warm coral that
reads "growth / momentum" without slipping into wellness or finance.

This file is the single source of truth for Task #15 (Visual Foundation
Rebuild). Every token below should be wired into `src/index.css`.

---

## Light mode tokens

| Token (CSS var) | Role | Hex | HSL |
| --- | --- | --- | --- |
| `--background` | Page surface (warm paper) | `#F5F0E9` | `36 32% 94%` |
| `--card` | Card / panel surface | `#F5F0E9` | `36 32% 94%` |
| `--popover` | Popover surface | `#F5F0E9` | `36 32% 94%` |
| `--muted` | Muted surface (alt paper) | `#EEE6D8` | `38 33% 89%` |
| `--secondary` | Secondary surface | `#EEE6D8` | `38 33% 89%` |
| `--foreground` | Primary ink (near-black) | `#1A1614` | `20 11% 9%` |
| `--card-foreground` | Card ink | `#1A1614` | `20 11% 9%` |
| `--popover-foreground` | Popover ink | `#1A1614` | `20 11% 9%` |
| `--secondary-foreground` | Secondary ink | `#1A1614` | `20 11% 9%` |
| `--muted-foreground` | Body / supporting ink | `#7A6F68` | `25 8% 44%` |
| `--ink-soft` *(new)* | Headline secondary ink | `#5A4F4A` | `25 9% 32%` |
| `--border` | Hairline border | `#E2D7C5` | `36 30% 83%` |
| `--input` | Input border | `#E2D7C5` | `36 30% 83%` |
| `--card-border` | Card border | `#E2D7C5` | `36 30% 83%` |
| `--primary` | Primary action / accent (coral) | `#E4533A` | `9 75% 56%` |
| `--primary-foreground` | Ink on primary | `#FFFFFF` | `0 0% 100%` |
| `--accent` | Hover / soft accent surface | `#F6BFB1` | `11 80% 83%` |
| `--accent-foreground` | Ink on accent surface | `#1A1614` | `20 11% 9%` |
| `--ring` | Focus ring | `#E4533A` | `9 75% 56%` |
| `--success` *(new)* | Success state | `#3A8A5A` | `144 41% 38%` |
| `--success-foreground` *(new)* | Ink on success | `#FFFFFF` | `0 0% 100%` |
| `--warning` *(new)* | Warning state (warm gold) | `#D29A2C` | `40 65% 50%` |
| `--warning-foreground` *(new)* | Ink on warning | `#1A1614` | `20 11% 9%` |
| `--destructive` | Error / destructive | `#B23A2A` | `6 62% 43%` |
| `--destructive-foreground` | Ink on destructive | `#FFFFFF` | `0 0% 100%` |

### Demoted brand greens (decoration only, not theme tokens)

These are no longer in the primary/accent slots. Use as raw color values for
ivy artwork, footer marks, dark-band radial overlays, and the wordmark
animation — never as button or link colors.

| Token | Role | Hex | HSL |
| --- | --- | --- | --- |
| `--brand-forest` | Wordmark / dark-band glow | `#1C4F36` | `150 48% 21%` |
| `--brand-sage` | Ivy leaf decoration | `#7A9A88` | `143 13% 54%` |

---

## Dark mode tokens

Dark mode swaps the warm-paper surface for a near-black panel that is still
warm (slight red-brown tint), keeping the same coral accent.

| Token (CSS var) | Role | Hex | HSL |
| --- | --- | --- | --- |
| `--background` | Page surface | `#171311` | `20 17% 8%` |
| `--card` | Card surface | `#221A17` | `20 19% 11%` |
| `--popover` | Popover surface | `#221A17` | `20 19% 11%` |
| `--muted` | Muted surface | `#2A211D` | `19 18% 14%` |
| `--secondary` | Secondary surface | `#2A211D` | `19 18% 14%` |
| `--foreground` | Primary ink (warm white) | `#F5F0E9` | `36 32% 94%` |
| `--card-foreground` | Card ink | `#F5F0E9` | `36 32% 94%` |
| `--muted-foreground` | Body / supporting ink | `#A89E94` | `28 11% 62%` |
| `--ink-soft` *(new)* | Headline secondary ink | `#C9BEB1` | `33 17% 74%` |
| `--border` | Hairline border | `#3A2F2A` | `19 16% 20%` |
| `--input` | Input border | `#3A2F2A` | `19 16% 20%` |
| `--card-border` | Card border | `#3A2F2A` | `19 16% 20%` |
| `--primary` | Primary action / accent (coral) | `#F26A52` | `9 84% 64%` |
| `--primary-foreground` | Ink on primary | `#1A1614` | `20 11% 9%` |
| `--accent` | Hover / soft accent surface | `#3A2521` | `8 28% 18%` |
| `--accent-foreground` | Ink on accent surface | `#F5F0E9` | `36 32% 94%` |
| `--ring` | Focus ring | `#F26A52` | `9 84% 64%` |
| `--success` *(new)* | Success state | `#5BB07F` | `143 36% 53%` |
| `--success-foreground` *(new)* | Ink on success | `#0E1A12` | `144 30% 8%` |
| `--warning` *(new)* | Warning state | `#E5B450` | `40 75% 60%` |
| `--warning-foreground` *(new)* | Ink on warning | `#1A1614` | `20 11% 9%` |
| `--destructive` | Error / destructive | `#D44A3E` | `5 65% 54%` |
| `--destructive-foreground` | Ink on destructive | `#FFFFFF` | `0 0% 100%` |

---

## Usage rules

1. **Coral is the only call-to-action color.** Buttons, links, badges,
   focus rings, eyebrow underlines, and hero word-highlights all use
   `--primary`. Never use forest green for CTAs.
2. **Forest green only in the dark CTA band** as a radial overlay
   (`radial-gradient(... #1C4F3655 ...)`) and inside ivy SVG artwork.
3. **Sage green** is reserved for decorative ivy leaves and supporting
   icon glyphs at low opacity. Not for text.
4. **Ink hierarchy:** headlines use `--foreground` (or `--ink-soft` for the
   secondary line), body copy uses `--muted-foreground`. Do not use pure
   `#000` anywhere.
5. **Surfaces:** sections alternate between `--background` (paper) and
   `--muted` (paper-alt). Cards sit on either, separated by 1px
   `--border` hairlines.
6. **Dark bands** (CTA, footer) flip to the dark-mode token set even when
   the document is in light mode — they get the warm near-black background
   plus the coral accent.

## Decoration utility tokens (kept from current `index.css`)

The mesh-gradient and shimmer utilities are reused with the new accent. The
current shimmer brand-text gradient must be retuned:

```css
/* old */
background: linear-gradient(90deg, #1c4f36 0%, #2a6b54 35%, #538f84 70%, #c39a3f 100%);
/* new — paper to coral with a sage waypoint */
background: linear-gradient(90deg, #1A1614 0%, #5A4F4A 30%, #7A9A88 60%, #E4533A 100%);
```

## Reference mockup

Live source for this palette: `artifacts/mockup-sandbox/src/components/mockups/palette-explore/Coral.tsx`.
