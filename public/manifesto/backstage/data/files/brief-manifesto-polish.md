# Brief: last polish of the manifesto figures

## Task

Fix four findings of the second design review in the figures of the two manifesto pages. Then rebuild and check. The pages go public after your work, so keep every change small and safe.

## Read first

- The findings: `~/_dev/new-architecture/research/article-harness-2026-12-08/design-review-2.md`, the "Should" list.
- The build and the figures: `~/_dev/new-architecture/research/article-harness-2026-12-08/site/` (`build.mjs`, `BUILD-REPORT.md`, `src/iso.mjs`, `src/figures/*.mjs`).

## The four fixes

1. **The readouts.** Today each readout is one sentence, and figure spaces (U+2007) pad its numbers. The padding shows as holes, for example "At  25%". Remove all the padding. Give each readout a fixed structure instead:
   - Write one clause on each line. Separate the lines with a line break (`\n`). The readout already uses `white-space: pre-wrap`.
   - Put each number at the end of its line, so that a change of the number moves no other word. Example for the easing figure: `Time: 25%` / `Far sled, steady: 25%` / `Near sled, eased: 6%`.
   - Keep the meaning of each message. Keep the words simple.
   - Each line must fit on one line at 390 pixels wide. Check it.
   - Update the hidden "longest" copies, so that the readout keeps its room.
   - Do this for all seven figures, in the server text and in the client text.
2. **The screws readout.** It counts 15 → 0 as a blur, and for 83 ms it says "writes 1 lines". Change the text only when the count settles, or at most every 150 ms. With fix 1, no plural problem stays.
3. **The easing figure, snap back.** The sleds jump from 100 % to 0 % in one frame, twice in each tour. Remove the jump. For example, let the sleds return slowly while the readout says that they return, or let them travel back the other way.
4. **The easing figure, reduced motion.** "Play" stops at 50 %, where both sleds are at the same place, so the picture shows no difference. Stop at the time where the difference is the largest.

## Rules

- Do not change the text of the pages or `meta.json`. Do not change `src/style.css` lines 1 to 10: the curator changes the fonts.
- Write only in `site/src/figures/`, `site/src/iso.mjs` and `site/shots.mjs`, and in the built pages through `node build.mjs`.
- Do not commit, push or publish.
- Use Node 24: put `~/.nvm/versions/node/v24.21.0/bin` first in `PATH`.

## Checks

1. `node build.mjs` from `site/`.
2. `node audit.mjs` must pass.
3. `node shots.mjs` must pass all 24 runs, with 0 layout shift.
4. In `~/_dev/framework-demo-manifesto`, run `npm run check:references` and `npm run format:check`. Both must pass.

## Report

Give each new readout text, the changes for fixes 2 to 4, and the results of the checks.
