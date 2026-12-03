# Design tokens

## Colour (light only)
| Token | Value | Use | Contrast on paper / white |
|---|---|---|---|
| `--paper` | #F4F5F3 | Page | — |
| `--white` | #FFFFFF | Evidence plates | — |
| `--ink` | #121415 | Text, strong rules | 16.89 / 18.48 |
| `--secondary` | #4F5557 | Supporting text | 6.93 / 7.58 |
| `--blue` | #1F35B8 | Links, actions, decisions, focus | 8.50 / 9.29 |
| `--rule` | #D5D8D5 | Dividers (decorative only: 1.31 / 1.44) | — |

Control boundaries use `--secondary` or `--ink`, not `--rule`. Status is always written in words, never colour alone. No additional status colours.

## Type
| Family | Role | Weights |
|---|---|---|
| Schibsted Grotesk | Display, interface, body on homepage | 400, 500, 600 |
| Newsreader | Case-study reading, About, heading accents, numerals | 400, 400 italic |
| IBM Plex Mono | Identifiers only (`escalationStatus`, model IDs) | 400 |

Fallbacks: `system-ui, sans-serif` · `Georgia, serif` · `ui-monospace, monospace`. Self-host in production (all SIL OFL).

| Style | Desktop size/line, tracking | Mobile |
|---|---|---|
| Display | fluid 54–85px, 1.06, -0.035em, 500 | 46/48, -0.03em |
| H2 | 52/56, -0.025em, 500 | 34/38 |
| H3 | 26/32, -0.01em, 600 | 22/28 |
| Lead | 22/32, 400 | 19/29 |
| Body | 17/27 | 17/27 |
| Reading (serif) | 21/33 | 19/30 |
| Label | 13/18, 600, sentence case | 13/18 |
| Identifier (mono) | 13/20 | 12.5/19 |

## Spacing
4px base: `4 8 12 16 24 32 48 64 96 128 160`.
Section padding 128 desktop / 72 mobile. Heading to body 24 / 16. Row padding 24 / 20.

## Grid
| | Desktop 1440 | Mobile 390 |
|---|---|---|
| Columns | 12 | 4 |
| Margin | 80 | 20 |
| Gutter | 24 | 12 |
| Max content | 1280 | 350 |
| Label column | 3 columns | stacked |
| Reading measure | ≤ 68ch | full |

Intermediate: below 900px adopt the mobile structure with 32px margins.

## Lines, shape, motion, focus
- Rules 1px; section openers 1px `--ink`.
- Radius: 2px controls and plates. No shadows.
- Motion: durations and mobile values in `art-direction.md`; easing `cubic-bezier(.2,.7,.2,1)`; removed under `prefers-reduced-motion`.
- Accent: Newsreader italic 400 in `--blue` (white on the contact field). Project numerals 128px desktop / 80px mobile.
- Focus: 2px solid `--blue`, 3px offset.
- Targets: minimum 44×44px.
- Buttons: primary `--ink` fill, white text; secondary is an underlined text link.
