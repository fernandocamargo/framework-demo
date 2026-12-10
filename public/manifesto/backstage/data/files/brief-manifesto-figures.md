# Brief: more figures for the manifesto pages

## Task

Add more illustrations to the two manifesto pages. Make them excellent. Also make a share image for each page.

The author asked for "lots of nice illustrations, perhaps interactive, perhaps with motion". The pages have three isometric figures now. That is not enough.

## Read first

- The build, its figures and its open points: `~/_dev/new-architecture/research/article-harness-2026-12-08/site/BUILD-REPORT.md`.
- The build sources: `~/_dev/new-architecture/research/article-harness-2026-12-08/site/` (`build.mjs`, `src/`, `vendor/`).
- The texts: `draft-3.md` (full page) and `tldr.md` (short page), in `~/_dev/new-architecture/research/article-harness-2026-12-08/`.
- The anatomy skill: `[a temporary folder]`. Read `SKILL.md` and the references that it names. Follow its full method this time: the craft rules, the audit, the line check and the close-up review.
- The motion-grammar skill. Use it for every motion decision.

## What to make

1. New isometric figures for the full page. Choose the ideas that a figure explains best. Start from these candidates:
   - the castle that collects twice: once on the bill, and once on the lesson
   - the conductor and the orchestra: the author chose the structure and made room for solos
   - the centaur and the reverse centaur
   - the subsidy, as a machine
   - the blank page and the form
   - the screws and the poetry
   - the carpenter's jig

   Make as many as the quality bar allows. Make at least four. Each must explain its idea. A decoration is not enough.
2. Bring the hero figure up to the skill's quality bar.
3. Put a selection of the new figures on the short page.
4. Make a share image for each page: a PNG of 1200 × 630 pixels, in the pages' identity. Add the `og:` and `twitter:` meta tags. The explainer has an example: `public/explainer/og.png` in the worktree.

## Rules

- Keep the identity of the pages and of the explainer.
- Interactive figures must work with a keyboard. Each needs a readout and a live region for screen readers.
- When the reader asks for reduced motion, no figure moves.
- Keep the text of the pages word for word. You can write figure titles, captions and readouts.
- Put each figure next to the paragraph that it explains.
- Do not load anything from another site.
- Write only in `public/manifesto/` and `public/manifesto-tldr/` in `~/_dev/framework-demo-manifesto`, and in the `site/` folder named above.
- Do not commit, push or publish. Do not run the anatomy skill's `scripts/publish.mjs`.
- Use Node 24: put `~/.nvm/versions/node/v24.21.0/bin` first in `PATH`.

## The design review

Another agent reviews the current pages now. The curator will send you its report when it is ready. When you finish your figures, do each "Must" finding of that report. Do the "Should" findings when they do not conflict with your figures. List the findings that you did not do, and the reason.

## Checks

1. Rebuild with `site/build.mjs`.
2. Run `site/shots.mjs`. Add the new figures to it.
3. In the worktree, run `npm run check:references` and `npm run format:check`. Both must pass.

## Report

Give:

- each new figure: what it shows, which paragraph it explains, and its parts count
- what you changed in the hero
- the share images, by path
- the design review findings that you did, and the ones that you did not do, with the reason
- the sizes of the pages
- the problems that you did not solve
