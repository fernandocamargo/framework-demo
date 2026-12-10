# Brief: a new hero for the authorship essay

## Task

Replace the hero figure of the authorship essay. The new hero is a static illustration: a browser window that shows an email client, with one email open. The reader must be able to read the essay's title in it. Move the ship of Theseus to a place later in the essay.

## State

An earlier run started this task and was stopped. Its partial changes are in the files, for example `src/figures/email.mjs`. Continue from them, or replace them. The author now wants the browser at an angle (see the hero, item 1).

## Read first

1. `~/_dev/new-architecture/research/article-harness-2026-12-08/site/BUILD-REPORT.md`, all passes.
2. The build sources in `~/_dev/new-architecture/research/article-harness-2026-12-08/site/`: `build.mjs`, `src/figures/ship.mjs`, `src/diagrams.mjs`, `src/style.css`, `src/authorship.css`.
3. The motion-grammar skill: `~/.claude/skills/motion-grammar/`.

## Where to work

- The build sources: `site/`.
- The output: the worktree `~/_dev/framework-demo-authorship/`. Set `WORKTREE` to this path for every build.
- Node 24: put `~/.nvm/versions/node/v24.21.0/bin` first in `PATH`.

## The new hero

1. Draw the browser at an angle, in isometric, like the other figures of the page. Make it a thin solid slab, as a laptop screen or a monitor, with the browser on its front face. Use `src/iso.mjs` and the anatomy kit, so that the figure passes `audit.mjs`. Use black hairlines, the page's paper colours and IBM Plex Mono. Do not use shadows or gradients.
2. The browser shows a simple email client: a narrow list of messages on the left, and one open message on the right.
3. The open message:
   - The subject line is the essay's title: Hi Fernando. "Please do not email me Claude-slop."
   - The body is two short lines: "Hi Fernando -" and "Please do not email me Claude-slop."
   - The sender is hidden. Draw the sender's name and address as solid black redaction bars. Do not write any name, address, domain or date.
   - Do not draw any real brand: no Gmail, no Apple Mail, no browser logo, no real URL. The address bar can show "mail" and a blank path.
4. The subject and the body must be readable at 1440 px and at 390 px. Use real SVG text on the angled face, with the same projection as the face. Then the text is sharp and lies flat on the screen. Give the figure a text alternative that says what the image shows, and that the sender is hidden.
5. The hero is static. It has no controls, no tour, no motion and no readout.
6. The other messages in the list are grey placeholder bars. Do not write text in them.

## The ship

1. Remove the ship from the hero position.
2. Place the ship at the end of the section "The law and the ship", after its last paragraph, as a numbered figure with its controls. The figures after it get the next numbers.
3. Do not change the ship's drawing or its runtime.

## Share image

Make the share image of the essay again with `og.mjs`. It can show the new hero.

## Checks

Do each check. Report each result.

1. The manifesto pages and the explainer must not change. Run this command. It must show no change:
   `git -C ~/_dev/framework-demo-authorship diff --stat -- public/manifesto public/manifesto-tldr public/explainer`
2. `node audit.mjs` passes for every isometric figure.
3. `node shots.mjs` passes for all four pages. It runs in Chromium, WebKit and Firefox. It runs at 1440 px and 390 px, with motion on and off. Layout shift must stay 0.
4. In the worktree, `npm run check:static` passes.
5. Look at the hero at 1440 px and 390 px, in close-up. The title must be readable, and no sender detail may be visible.

## Rules

1. Do not commit. Do not push. Do not deploy. Do not contact anyone.
2. Change only the build sources in `site/` and the files under `public/authorship/` in the worktree.
3. Do not change `article.md` or `experiment-report.md`.
4. The sandbox can block browsers and servers. If it blocks them, request escalation for that command.

## Report

Add a section "Eighth pass: the email hero" to `BUILD-REPORT.md`. Then reply with these items:

- the paths of two close-ups of the hero, at 1440 px and 390 px
- the new figure numbers
- the result of each check
