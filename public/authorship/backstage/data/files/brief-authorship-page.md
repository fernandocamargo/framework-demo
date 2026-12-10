# Brief: build the article page "authorship"

## Task

Add a third page to the manifesto site build: `/framework-demo/authorship/`. It holds a new article. Make it a member of the same family as the two manifesto pages. Draw new figures for it. Make them excellent.

## Read first

1. The build report: `~/_dev/new-architecture/research/article-harness-2026-12-08/site/BUILD-REPORT.md`. Read all four passes.
2. The build sources: `~/_dev/new-architecture/research/article-harness-2026-12-08/site/` (`build.mjs`, `shared.mjs`, `meta.json`, `src/`, `vendor/`, `audit.mjs`, `shots.mjs`, `og.mjs`).
3. The existing figures in `src/figures/` and `src/iso.mjs`. Use them as the examples of the craft, the runtime and the tour.
4. The motion-grammar skill: `~/.claude/skills/motion-grammar/`. Use it for every motion and design decision.
5. The article text: `~/_dev/new-architecture/research/article-2-authorship/article.md`.
6. The experiment data: `~/_dev/new-architecture/research/article-2-authorship/experiment/grid.json`.

## Where to work

- The build sources stay in `~/_dev/new-architecture/research/article-harness-2026-12-08/site/`.
- The output goes to the worktree `~/_dev/framework-demo-authorship/` (branch `authorship`, from public main `9b858641`). Set `WORKTREE` to this path for every build.
- Use Node 24: put `~/.nvm/versions/node/v24.21.0/bin` first in `PATH`.

## The page

1. Add an entry to `PAGES` in `build.mjs`: folder `authorship`, source `../../article-2-authorship/article.md`, kind "An essay", the skills anatomy and motion-grammar, the fonts of the manifesto page.
2. The running title of this page is its title. The running title of the manifesto pages stays the same.
3. The article has eight sections. They make the sticky contents.
4. Link the words "a manifesto" in the first paragraph to `../manifesto/`. Add the page to the links between the pages and the explainer, as the build does for the two manifesto pages.
5. Make a share image for the page with `og.mjs`.
6. Add this credit for the page, in the Credits section: "Illustrations and figures: drawn by the agent, as SVG. The data figure reads the experiment's own files." Keep the other credits of the manifesto pages: anatomy, motion-grammar and the libraries.
7. Keep `published` empty. The page shows the "set at release" tag.

## The figures

Make four figures. Use the existing runtime. Each figure has these parts:

- a prompt, a tour, and Pause and Play
- a readout and a live region
- a hidden text alternative and a second drawing for narrow screens
- no motion when the reader asks for reduced motion

1. **The ship of Theseus (the hero, isometric).** Show a galley on a slipway. A pile of new planks and a pile of old planks. A person holds the tiller at the stern. Controls: a range input "Planks replaced", from 0 to all the planks. Two buttons: "You hold the helm" and "The tool holds the helm". Planks change one at a time. When the tool holds the helm, the bow turns away from a course marker. Example readouts: "12 of 30 planks are new. Same ship, same course." and "Same planks. Another course." The idea: the planks do not decide whose ship it is. The hand on the helm decides.
2. **The loop of the draft (isometric).** Place it after the paragraph that starts with "Here is what actually happened."
   A voice note goes in. The agent drafts a sheet. The author reads it. Two buttons. "Not me" sends the sheet back round the loop. "Keep" puts the sheet on the article pile. The readout counts the rounds and the kept sheets.
3. **The experiment grid (a data figure).** Place it after the paragraph that starts with "Without my thesis, the models wrote the mood". Read `grid.json`.
   - 12 rows, in three groups, one group for each prompt. Label each row with its model.
   - 25 columns for the elements D1 to D25. Show the themes G1 to G5 apart, as a small second block.
   - A cell is full when both judges found the element, half when one judge found it, and empty when no judge found it.
   - Two buttons: "Both judges agree" and "One judge is enough". They change what counts as found.
   - Mark the 13 columns that stay empty in every row.
   - Focus, hover or a click on a cell shows the element, the prompt, the model and each judge's quote.
   - Make the grid usable with the keyboard: one tab stop, and the arrow keys move between cells. Give the grid the right roles for a screen reader.
   - At 390 px wide, the grid must fit with no horizontal overflow.
4. **The trace (a diagram).** Place it after the paragraph that starts with "Thirteen of the 25 elements appeared".
   Thirteen elements on one side. Four sources on the other side. Every element then reaches one box, "Approved by the author". Use the style of `src/diagrams.mjs`. The data:
   - My words (7): the grief. The class conflict over who owns the compute. The gold rush and the mirror. Eight years of prototypes. The conductor of an orchestra. Engineers as babysitters. Palantir.
   - My idea, the agent's phrase (1): "the human is the centre".
   - Research I asked for (2): Software Factories failed before. jMolecules.
   - The agent's proposals (3): the centaur. The public demo as proof. The 84.7 percent figure.

Write all figure text yourself. Use "the author" and "the agent". Do not use the words that the build forbids.

## Checks

Do each check. Report each result.

1. The manifesto pages must not change. After your work, build all pages. Then run this command. It must show no change:
   `git -C ~/_dev/framework-demo-authorship diff --stat -- public/manifesto public/manifesto-tldr public/explainer`
2. `node audit.mjs` passes for each new isometric figure, in each pose.
3. `node shots.mjs` passes for all three pages. It runs in Chromium, WebKit and Firefox, at 1440 px and 390 px, with motion on and off. Add the new page and the new figures to its checks:
   - no console error and no third-party request
   - no horizontal overflow
   - a focus outline on every control
   - layout shift 0
4. In the worktree, `npm run check:static` and `npm run format:check` pass.
5. Look at the screenshots yourself. Fix what looks wrong. A figure that passes the checks but looks bad is not done.

## Rules

1. Do not commit. Do not push. Do not deploy. Do not contact anyone.
2. Change only these files:
   - the build sources in `site/`
   - the files under `public/authorship/` in the worktree
   - the shared files under `public/manifesto/fonts/`, only if the build needs it
3. Do not change `article.md` or `grid.json`. If the text causes a problem, report it.
4. The sandbox can block browsers and servers. If it blocks them, request escalation for that command.
5. Do not use `useRef`, inline styles from a server, or files from another site.

## Report

Add a section "Fourth pass: the authorship page" to `BUILD-REPORT.md`. Then reply with:

1. The paths of the new page and its share image.
2. Each figure: what it shows, its controls, and its audit result.
3. The result of each check.
4. Each design choice that the author should review.
