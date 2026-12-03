# Phase 1 handoff

Branch: `phase-1/content-and-art-direction` (from `phase-0/truth-and-fixes`). Nothing merged or deployed; production files unchanged.

## Review
- Open `mockups/homepage.html` and `mockups/case-study.html` in a browser (download or clone first; fonts are embedded). Below 900px they switch to the mobile composition.
- Full-page renders: `mockups/previews/` (1440 and 390).
- Approvals: `decisions.md`.

## Revision 2 (2026-12-03)
Broader headline; commercial homepage copy with detailed caveats moved to the case study and project notes; "self-taught" removed; italic accents, numerals, ink-blue contact field and safeguarded motion; trace outcomes labeled simulated; Cloudflare, Zoho (`hello@denzelshato.com`), Cal.com and hidden pricing recorded as approved; WhatsApp secondary.

## Status against acceptance criteria
| Criterion | Status |
|---|---|
| Copy complete, no placeholders | Revised; awaiting approval (`decisions.md`) |
| Designs at both viewports | Ready for review, with labeled capture plates in place of product screenshots |
| Product screenshots, free of personal data | **Not done.** See `assets.md` |
| Reply trace matches workflow | Routing unchanged; labeled as simulation |
| Type, color, spacing, motion documented | Done |
| Hosting, email, booking | Approved; none set up yet |

**Phase 1 is not complete until the required captures are in the designs and the remaining approvals are given.**

## Verification, revision 2
- Mockups: no horizontal overflow or script errors at 1440 and 390; no external requests on load; no link or button under 44px high.
- Motion: animations run with no preference, none run with reduced motion, content ends fully visible; all three trace panels show without JavaScript. Preview PNGs are captured with reduced motion; open the HTML to see motion. Not tested on a physical phone.
- Routing evidence from the first pass (`ai-support-desk` @ `b38ae7c`) was not re-run.

## Next steps
1. Dee answers the open items in `decisions.md`; set up the Zoho mailbox and Cal.com, and add the booking link once its URL exists.
2. Capture the Required items in `assets.md` with synthetic data; save to `docs/phase-1/captures/`.
3. Replace the `cap(...)` plates in `mockups/build.py` with those images, with separate mobile crops.
4. Rebuild: `npm pack @fontsource-variable/schibsted-grotesk@5.3.0 @fontsource-variable/newsreader@5.3.0 @fontsource/ibm-plex-mono@5.3.0` in a temp folder, unpack each into a folder named after its tarball (versions are in the paths in `build.py`; Plex was fetched as 5.3.0), then `FONTS_DIR=<that folder> python3 docs/phase-1/mockups/build.py`. The tarballs are not project dependencies.
5. Edit copy in both `copy.md` and `build.py`.
6. Do not start Phase 2 before approval.
