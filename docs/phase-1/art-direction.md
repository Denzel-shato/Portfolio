# Art direction: "Shown working"

## Idea
An engineering studio monograph. Each project is a plate: a claim, the evidence, and the limit. The signature element is the reply trace — the one place the page behaves like the product.

## Principles
1. **Evidence over adjectives.** Real screens, real rules, stated limits.
2. **Rules, not boxes.** Hairlines and white space separate content. White panels are reserved for product evidence and the trace.
3. **One accent.** Ink blue marks actions, links, and the code's decision. It is never decoration.
4. **Asymmetry with a spine.** Desktop uses a narrow label column against a wide content column; headings and body share one left edge.
5. **Motion with a job.** It orders reading or shows a decision. No parallax, typing, looping, or autoplay.

## Personality
Newsreader italic in ink blue carries one phrase per major heading. Oversized italic numerals mark the three projects. A Build / Automate / Connect index closes the opening. Process steps carry node marks. Contact is a solid ink-blue closing field with white text (9.29:1).

## Motion
| Moment | Desktop | Mobile (<900px) |
|---|---|---|
| Headline entry | Two lines rise 24px, 700ms, staggered; accent underline draws | Single 400ms fade |
| Trace, first view and tab change | Checks, then outcome, step in 90ms apart | Fade, 45ms apart |
| Section rules | Draw left to right once, 800ms | 400ms |
| Services and index | Hover shift and underline | No row shift |

Safeguards: motion is defined only under `prefers-reduced-motion: no-preference`; reduced motion removes all animation and transitions; without JavaScript all content and all three trace panels show; only decorative rules start hidden.

## Composition: desktop (1440)
| Section | Composition |
|---|---|
| Opening | Kicker; two-line headline across the full grid; standfirst and actions offset to column 4; three-part index. No hero image. |
| Reply trace | Full-width white plate. Tabs above; four ruled rows with a fixed label column; outcome row set larger, in ink blue. |
| AI Support Desk | Section number and status in label column; headline and story; full-bleed screenshot plate (12 columns); three decisions in a ruled three-column row. |
| Taskly | Screenshot left (7 columns), text right (5). |
| ChatFlow | Mirrored: text left, paired phone captures right. Shorter than Taskly. |
| Services | Four ruled rows: name left, description right. A list, not cards. |
| Process | Four columns under one rule, numbered because order matters. |
| About and contact | About in the reading serif; contact as a large closing line with the address set as text. |

## Composition: mobile (390)
- Single column, 20px margins; label column becomes a line above each heading.
- Headline set to break into short deliberate lines; actions become full-width.
- Trace tabs become a three-part control; rows stack with labels above values.
- Screenshots are **separate mobile crops** (one meaningful region), never a shrunk desktop dashboard.
- Taskly and ChatFlow both lead with text, then capture; the desktop mirroring is dropped.
- Services remain a ruled list; process becomes a vertical numbered list.
- Navigation: wordmark and a "Menu" disclosure.

## Case study
A reading document: Newsreader body at a 68-character measure, Schibsted headings, label column holding the section number. Decisions each carry "Rejected" and "Cost" as run-in labels. Failure handling is a two-column table that becomes stacked pairs on mobile.

## Discipline borrowed, layouts not copied
Precision of hairlines and type scale (Linear); case studies led by the work (Work & Co, Instrument); calm editorial pacing (Bakken & Bæck). No layout, asset, or component is reproduced.

## Excluded
Visible gradients, glows, glass, bento grids, card grids, skill bars, logo strips, stock imagery, testimonials, typewriter effects, decorative motion, pricing.
