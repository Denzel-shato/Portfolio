# Phase 2 — Technical foundation
Visual direction approved by the owner in chat, 2026-12-03. Starting point: Phase 1 `9295a6d`. Other copy, service commitments and infrastructure decisions still require confirmation.

- Keep the original static site untouched on master; this branch introduces a separate Next.js App Router implementation.
- Server components for content and image plates. Small client islands for the reply trace and optional motion. Native details navigation; no external runtime font or image service.
- Static export to `out/`, compatible with static hosting. Cloudflare account/project, email, booking, contact form, sitemap, public indexing, actual deployment and final launch checks are not included.
- Use Node 22 and npm; `npm ci`, `npm run dev`, `npm run typecheck`, `npm run build`. Generated local fonts and verified images are prepared from pinned npm packages and the approved capture manifest. Do not commit generated binary copies.
- CSS is carried forward from the approved mockups, with Tailwind utilities available but not used to reinvent the design. Keep semantic components and type/spacing consistent.
- Phase 2 routes: homepage, approved AI Support Desk case study and 404. Work index, remaining case studies, standalone services/about/contact/privacy, final SEO and production contact behavior are Phase 3–5.
- Preview is noindex and robots-disallowed by design; remove both restrictions only after launch approval. No production credentials, analytics or live service calls.
