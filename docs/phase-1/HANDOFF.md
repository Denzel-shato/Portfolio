# Phase 1 handoff

Branch: `phase-1/content-and-art-direction` (from `phase-0/truth-and-fixes`). Nothing merged or deployed; production files unchanged.

## Review
- Open `mockups/homepage.html` and `mockups/case-study.html` in a browser (download or clone first; fonts are embedded). Below 900px they switch to the mobile composition.
- Full-page renders: `mockups/previews/` (1440 and 390).
- Approvals: `decisions.md`.

## Status against acceptance criteria
| Criterion | Status |
|---|---|
| Copy complete, no placeholders | Drafted in full; awaiting approval (`decisions.md` §4) |
| Designs at both viewports | Ready for review, with labeled capture plates in place of product screenshots |
| Product screenshots, free of personal data | **Not done.** None exist in the repositories; see `assets.md` |
| Reply trace matches workflow | Three scenarios run through `build-ticket.js` and `prepare-email.js` @ `b38ae7c` with stubbed model output |
| Type, color, spacing documented | Done (`tokens.md`) |
| Hosting, email, booking recommendations | Documented; awaiting approval |

**Phase 1 is not complete until the required captures are in the designs and the decisions are approved.**

## Verification, 2026-12-03
- Mockups: no horizontal overflow at 1440 or 390, no script errors, no external requests, trace tabs switch, no link or button under 44px high.
- `ai-support-desk` tests without installing dependencies: 241 of 255 reported tests passed; the 14 failures include missing `next` / `firebase-admin` packages. This is not a full run; the earlier 371/371 report was not reproduced.
- No live Gemini, Firestore, Gmail, or deployment check. Taskly and ChatFlow claims come from their READMEs, rules, and the Phase 0 register.
- No separate redesign strategy document was found on the Phase 0 branch; `docs/flagship-evidence.md` and this brief were used.

## Next steps
1. Dee answers `decisions.md`.
2. Capture the Required items in `assets.md` with synthetic data; save to `docs/phase-1/captures/`.
3. Replace the `cap(...)` plates in `mockups/build.py` with those images, with separate mobile crops.
4. Rebuild: `npm pack @fontsource-variable/schibsted-grotesk@5.3.0 @fontsource-variable/newsreader@5.3.0 @fontsource/ibm-plex-mono@5.3.0` in a temp folder, unpack each into a folder named after its tarball (versions are in the paths in `build.py`; Plex was fetched as 5.3.0), then `FONTS_DIR=<that folder> python3 docs/phase-1/mockups/build.py`. The tarballs are not project dependencies.
5. Edit copy in both `copy.md` and `build.py`.
6. Do not start Phase 2 before approval.
