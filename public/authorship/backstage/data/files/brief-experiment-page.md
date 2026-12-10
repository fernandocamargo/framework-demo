# Brief: build the experiment page

## Task

Add a fourth page to the manifesto site build: `/framework-demo/authorship/experiment/`. It is the companion page of the authorship essay. It holds the experiment behind the essay, in full. Make it a member of the same family as the essay page.

## Read first

1. The build report: `~/_dev/new-architecture/research/article-harness-2026-12-08/site/BUILD-REPORT.md`. Read all passes.
2. The build sources: `~/_dev/new-architecture/research/article-harness-2026-12-08/site/`. Study the configuration of the `authorship` page in `build.mjs`.
3. The page text: `~/_dev/new-architecture/research/article-2-authorship/experiment-report.md`.
4. The public data: `~/_dev/new-architecture/research/article-2-authorship/experiment-public/`.

## Where to work

- The build sources stay in `site/`.
- The output: the worktree `~/_dev/framework-demo-authorship/`. Set `WORKTREE` to this path for every build.
- Node 24: put `~/.nvm/versions/node/v24.21.0/bin` first in `PATH`.

## The page

1. Add an entry to `PAGES`: the output folder `authorship/experiment`, the source `../../article-2-authorship/experiment-report.md`, and the kind "The experiment". Use the essay's identity, fonts, running title and credits.
2. The running title is the subtitle of the source, "Intellectual Dysmorphia", as on the essay.
3. Reuse two figures of the essay. Put each one at the end of its section, after the last paragraph of that section. Do not put a figure between two paragraphs.
   - The experiment grid: after the paragraph that starts with "With the thesis, the generic themes dropped."
   - The trace: after the paragraph that starts with "Eight of the thirteen start in the author's own messages."
4. Copy every file of `experiment-public/` to `public/authorship/experiment/data/`, with the same folder structure. Do not change the files.
5. The links in the section "The data" point to `data/…` (relative) and to the repository folder on GitHub. Keep them. The links to GitHub will work after the release.
6. Links between the pages:
   - On the experiment page, link to the essay (`../`), the manifesto and the explainer, as the essay page does.
   - The essay's source now ends its section "So I tested it" with a line that links to `experiment/`. Rebuild the essay, so that the line is on the page.
7. Make a share image for the page with `og.mjs`.
8. Keep `published` empty. The page shows the "set at release" tag.

## Checks

Do each check. Report each result.

1. The manifesto pages and the explainer must not change. Run this command. It must show no change:
   `git -C ~/_dev/framework-demo-authorship diff --stat -- public/manifesto public/manifesto-tldr public/explainer`
2. The files in `public/authorship/experiment/data/` are byte for byte the same as in `experiment-public/`.
3. `node shots.mjs` passes for all four pages. It runs in Chromium, WebKit and Firefox. It runs at 1440 px and 390 px, with motion on and off. Add the new page to its checks:
   - no console error and no third-party request
   - no horizontal overflow
   - a focus outline on every control
   - layout shift 0
4. In the worktree, `npm run check:static` and `npm run format:check` pass. If a data file fails a check, report the file and the rule. Do not change the file.
5. Look at the screenshots yourself. Fix what looks wrong.

## Rules

1. Do not commit. Do not push. Do not deploy. Do not contact anyone.
2. Change only the build sources in `site/` and the files under `public/authorship/` in the worktree.
3. Do not change `experiment-report.md`, `article.md` or any file in `experiment-public/`.
4. The sandbox can block browsers and servers. If it blocks them, request escalation for that command.

## Report

Add a section "Seventh pass: the experiment page" to `BUILD-REPORT.md`. Then reply with these items:

- the paths of the page and its share image
- the result of each check
- each design choice that the author should review
