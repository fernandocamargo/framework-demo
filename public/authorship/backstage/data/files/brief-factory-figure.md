# Brief: the figure beside Farocki's poem

## Task

Add one isometric figure to the authorship page. It stands beside Farocki's poem, in the same block. It shows the poem's image: parts of a vacuum cleaner that the worker takes home end up as a submachine gun.

## Read first

1. The build report: `~/_dev/new-architecture/research/article-harness-2026-12-08/site/BUILD-REPORT.md`. Read the fourth pass.
2. The figures of the page: `src/figures/ship.mjs`, `src/figures/draft.mjs`, and `src/iso.mjs`. Use them as the examples of the craft, the runtime and the audit.
3. The poem block: the `poem` branch in `build.mjs`, the poem rules in `src/markdown.mjs`, and `.poem` in `src/authorship.css`.
4. The motion-grammar skill: `~/.claude/skills/motion-grammar/`.
5. The text: `~/_dev/new-architecture/research/article-2-authorship/article.md`, the section "The factory and the limit".

## Where to work

- The build sources: `~/_dev/new-architecture/research/article-harness-2026-12-08/site/`.
- The output: the worktree `~/_dev/framework-demo-authorship/`. Set `WORKTREE` to this path for every build.
- Node 24: put `~/.nvm/versions/node/v24.21.0/bin` first in `PATH`.

## The figure

1. A table at home. On it are the parts of a vacuum cleaner that the worker took home, one each day. Use parts such as a hose, a motor housing, a nozzle, a handle and a dust bag.
2. A range input "Days", from 0 to the number of parts. Each day adds one part to the table.
3. A button "Assemble". The parts move together. They make a submachine gun, not a vacuum cleaner. Draw the gun as a simple, stylized shape, in the same line style as the other figures. Do not draw technical detail.
4. A second button "Take it apart" puts the parts back on the table.
5. Readouts, for example: "Day 3: three parts on the table." and "Assembled: a submachine gun. Again."
6. Use the existing runtime. The figure has these parts:
   - a prompt, a tour, and Pause and Play
   - a readout and a live region
   - a hidden text alternative and a second drawing for narrow screens
   - no motion when the reader asks for reduced motion
7. The figure has a number and a title, like the other figures, for example "Fig. 3 · Whatever he assembles". The figures after it get the next numbers.
8. Its caption says: "Drawn by the agent, after Harun Farocki's scene."

## The layout

1. At 1101 px and wider, the poem block has two columns. The verse is in the first column. The figure is in the second column.
2. Below 1101 px, the figure is below the verse and above the credit line.
3. The verse lines must not wrap at 1440 px. At 390 px they can wrap.
4. Do not change the words of the poem or its line breaks.

## Checks

Do each check. Report each result.

1. The manifesto pages and the explainer must not change. Run this command. It must show no change:
   `git -C ~/_dev/framework-demo-authorship diff --stat -- public/manifesto public/manifesto-tldr public/explainer`
2. `node audit.mjs` passes for the new figure, in each pose.
3. `node shots.mjs` passes for all three pages. It runs in Chromium, WebKit and Firefox. It runs at 1440 px and 390 px, with motion on and off. Add the new figure to its checks:
   - no console error and no third-party request
   - no horizontal overflow
   - a focus outline on every control
   - layout shift 0
4. In the worktree, `npm run check:static` and `npm run format:check` pass.
5. Look at the screenshots yourself. The gun must be clear at a glance. The figure must look like a member of the same family as the ship and the draft figures. Fix what looks wrong.

## Rules

1. Do not commit. Do not push. Do not deploy. Do not contact anyone.
2. Change only the build sources in `site/` and the files under `public/authorship/` in the worktree.
3. Do not change `article.md`.
4. The sandbox can block browsers and servers. If it blocks them, request escalation for that command.

## Report

Add a section "Fifth pass: the figure beside the poem" to `BUILD-REPORT.md`. Then reply with the figure's parts and controls, its audit result, the result of each check, and each design choice that the author should review.
