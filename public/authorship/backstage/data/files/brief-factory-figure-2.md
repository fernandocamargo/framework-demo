# Brief: a much better gun in the figure beside the poem

## Task

Redraw the gun in Fig. 5 ("Whatever he assembles") on the authorship page. The author says the gun is weak. Now it is one flat black shape. Make it an excellent isometric drawing. Each vacuum-cleaner part must visibly become one part of the gun.

## Read first

1. The fifth pass in `~/_dev/new-architecture/research/article-harness-2026-12-08/site/BUILD-REPORT.md`.
2. The figure that you change: the file in `src/figures/` that draws Fig. 5, and its rules in `src/authorship.css`.
3. The other figures of the page (`ship.mjs`, `draft.mjs`) and `src/iso.mjs`. The new gun must match their craft: true isometric solids, the same hairlines, fills, hatching and shading.
4. The motion-grammar skill: `~/.claude/skills/motion-grammar/`.

## Where to work

- The build sources: `~/_dev/new-architecture/research/article-harness-2026-12-08/site/`.
- The output: the worktree `~/_dev/framework-demo-authorship/`. Set `WORKTREE` to this path for every build.
- Node 24: put `~/.nvm/versions/node/v24.21.0/bin` first in `PATH`.

## The new gun

1. Draw a submachine gun that a reader knows at a glance. Use the look of a mid-20th-century submachine gun. It has a receiver, a barrel with a perforated shroud, a pistol grip, a magazine, and a stock.
2. Build it from isometric solids, like the ship. Give it depth, light and shade. Do not draw one flat silhouette.
3. Map each vacuum-cleaner part to one gun part, so the reader sees the change:
   - the hose becomes the perforated barrel shroud
   - the motor housing becomes the receiver
   - the handle becomes the pistol grip
   - the dust bag becomes the magazine
   - the nozzle becomes the stock
4. "Assemble" moves each part to its place and changes its shape into the gun part. Use one clear motion per part, in sequence. Follow motion-grammar for timing and easing.
5. "Take it apart" reverses the motion. The parts become vacuum-cleaner parts again, on the table.
6. Draw the outside shape only. Do not draw internal mechanisms, dimensions or labels of real models. This is an illustration for an anti-war film, not a diagram.
7. Keep the controls, the readouts, the tour, the live region, the text alternative, the narrow drawing, the caption and the reduced-motion rules.

## Checks

Do each check. Report each result.

1. The manifesto pages and the explainer must not change. Run this command. It must show no change:
   `git -C ~/_dev/framework-demo-authorship diff --stat -- public/manifesto public/manifesto-tldr public/explainer`
2. `node audit.mjs` passes for the figure, in each pose.
3. `node shots.mjs` passes for all three pages. It runs in Chromium, WebKit and Firefox. It runs at 1440 px and 390 px, with motion on and off. Layout shift must stay 0.
4. In the worktree, `npm run check:static` and `npm run format:check` pass.
5. Look at close-ups of the assembled gun at 1440 px and 390 px. Use `closeups.mjs` at scale 4. The gun must be clear at a glance and as fine as the ship. Fix what looks wrong, and look again.

## Rules

1. Do not commit. Do not push. Do not deploy. Do not contact anyone.
2. Change only the build sources in `site/` and the files under `public/authorship/` in the worktree.
3. Do not change `article.md`.
4. The sandbox can block browsers and servers. If it blocks them, request escalation for that command.

## Report

Add a section "Sixth pass: the gun" to `BUILD-REPORT.md`. Then reply with these items:

- the parts and their mapping
- the audit result and the result of each check
- the paths of two close-ups: the parts on the table, and the assembled gun
