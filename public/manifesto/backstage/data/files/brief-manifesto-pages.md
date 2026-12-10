# Brief: design and build the two manifesto pages

## Task

Design and build two static pages for the public demo site:

- `/framework-demo/manifesto/` holds the full manifesto.
- `/framework-demo/manifesto-tldr/` holds the short version.

The text is long and heavy. Your design must make it a pleasure to read. Use diagrams and many illustrations. Some illustrations can be interactive, and some can move.

## The identity to match

The pages must look like members of the same family as the project's explainer.

- The live explainer: https://fernandocamargo.github.io/framework-demo/explainer/
- Its source: `public/explainer/index.html` in the worktree below.
- Its build files: `~/_dev/new-architecture/research/explainer-final-2026-12-06/pastel/`. Read `README.md`, `style.css` and `build.mjs` there.
- The main features of that identity:
  - pastel paper sheets, with one OKLCH lightness for all hues.
  - black hairlines.
  - code on dark plates, coloured by Shiki.
  - green and red only for diffs and errors.
- Keep the same fonts, header, footer and links as the explainer. Add a link between the two manifesto pages and the explainer.

## Text sources

- Full page: `~/_dev/new-architecture/research/article-harness-2026-12-08/draft-3.md`.
- Short page: `~/_dev/new-architecture/research/article-harness-2026-12-08/tldr.md`. Another agent writes this file now. If it does not exist yet, build the short page from a stub, and continue. The curator will tell you when it exists.
- The text will change after your work. So write a build script that reads the Markdown files and writes the pages. One command must rebuild both pages.
- Copy the text exactly. Do not change a word.
- In draft 3, the first line under the title is a note for reviewers ("Draft 3, …"). Do not show it.
- Show each `[verify]` mark as a small, highlighted tag. The author must see them before release.

## Diagrams

Draft 3 has three diagram markers: subsidy, funnel and inversion. Their current versions are in `~/_dev/new-architecture/research/article-harness-2026-12-08/diagrams/` (JSX for another renderer). Draw each one again as inline SVG in the explainer's identity. Keep the meaning and the labels. Each diagram must have a text alternative.

## Illustrations

- Use the anatomy skill. A copy is at `[a temporary folder]`. Read its `SKILL.md` and the references that it names.
- The main rule of that skill: the object is the explanation. Invent a real physical object whose working shows the idea.
- The explainer's identity has priority over the skill's default look. A research note gives one way to join them: `~/_dev/new-architecture/research/isometric-references-2026-12-06.md`. You decide the final look.
- Find the ideas in the text that a figure explains best. Make a hero figure first. Then make as many more as the quality bar allows.
- Interactive figures must work with a keyboard and must have a text readout for screen readers.
- When the reader asks for reduced motion, figures must not move.

## Where to work

- The demo worktree: `~/_dev/framework-demo-manifesto` (branch `manifesto`). Write only in `public/manifesto/` and `public/manifesto-tldr/` there.
- The build sources: write them in `~/_dev/new-architecture/research/article-harness-2026-12-08/site/`.
- Do not change other files in either repository.
- Do not commit. Do not push.
- Use Node 24: put `~/.nvm/versions/node/v24.21.0/bin` first in `PATH`.

## Things you must not do

- Do not run the anatomy skill's `scripts/publish.mjs`. Do not post, upload or publish anything.
- Do not load fonts, scripts or images from other sites. The pages must work with no third-party server.
- In the page text, do not write employer names, commit hashes, or the words "curator", "owner", "claude" or "suggested". Do not write IDs such as `[an internal item]`, `#123` or `[an internal item]`.

## Checks

1. Look at both pages in Chromium, WebKit and Firefox. The worktree has Playwright with all three browsers.
2. Look at widths of 1440 and 390 pixels.
3. Look with reduced motion on and off.
4. Make sure that the console shows no errors.
5. Make sure that the keyboard focus is visible on each control.
6. Save the screenshots in `~/_dev/new-architecture/research/article-harness-2026-12-08/site/shots/`.
7. In the worktree, run `npm run check:references` and `npm run format:check`. Both must pass.

## Report

Give:

- the paths of the pages, the build script and the command that rebuilds them.
- each figure: what it shows, and which idea of the text it explains.
- the size of each page and of its assets.
- the screenshots, by path.
- the design decisions that the author must approve.
- the problems that you did not solve.
