# Umba Labs: project rules

Premium minimal agency site for Umba Labs (web design and development, Nairobi). Mobile first. Target 95+ Lighthouse in every category.

## Stack
Next.js App Router, TypeScript strict, CSS Modules plus CSS variables. No Tailwind, no UI kits.
Animation: `motion` package. Icons: Hugeicons free package only.

## Rules
- Server Components by default. Add "use client" only for interactivity or animation.
- All colours, spacing and type sizes come from CSS variables in src/styles/tokens.css. No hard coded hex in components.
- Animate only transform and opacity. Respect prefers-reduced-motion.
- Images via next/image, always with width, height and alt.
- One h1 per page, headings in order, semantic landmarks.
- No border radius anywhere. No shadows. Flat blocks, 1px borders.
- Layout: 3 column grid, 60px outer margin on desktop, 20px on mobile.
- No placeholder claims, fake stats or fake testimonials. Use clearly marked TODO placeholders.
- Contact placeholder: info@umbalabs.co.ke
- Run `npm run lint` and `npm run build` before saying a task is done.

## Tokens
Cream #F3F2EE, Ink #000000, Orange #FF5A44 (update when final), Stone #BABABA, Graphite #333333
Headings: Barlow Condensed. Body: Google Sans (fallback Figtree). Both via next/font.

## Button (src/components/Button)
Props: variant ("icon-before" | "icon-after" | "plain"), theme ("white" | "black" | "orange"), fill ("outline" | "filled"), href or onClick, icon.
Radius 0, border 1px, 12px, uppercase, weight 400, letter spacing 0.06em.
Height 44px and 20px side padding by default, 48px and 28px from 1024px. Font size never changes.
Outline orange only on dark backgrounds. Visible focus ring. Renders <a> for links, <button> otherwise.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
