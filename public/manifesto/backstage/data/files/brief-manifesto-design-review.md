# Brief: design review of the two manifesto pages

## Task

Review the design of two static pages before the author publishes them. Use the strictness of a top award jury. The author calls this "AAA designer strictness". Find what makes the pages less than excellent, and say how to make them excellent.

Do not change any file except your report. Another agent adds figures to the same pages now. The curator will send your report to that agent.

## The pages

The other agent changes the live pages while you work. So review a frozen copy:

- The copy: `[a temporary folder]`. It holds both pages and the explainer.
- Serve it with a static server on port 5421: `python3 -m http.server 5421 --bind 127.0.0.1 --directory [a temporary folder]`
- Full page: http://127.0.0.1:5421/manifesto/
- Short page: http://127.0.0.1:5421/manifesto-tldr/
- The page family to match: the explainer, at http://127.0.0.1:5421/explainer/.
- The build and its open points: `~/_dev/new-architecture/research/article-harness-2026-12-08/site/BUILD-REPORT.md`.
- The illustration method: the anatomy skill, at `[a temporary folder]`.
- A taste standard for motion and refinement: the motion-grammar skill. Use it.

## The goal of the pages

The text is a long manifesto. It must reach two audiences: expert engineers, and people who never wrote a framework. The design must make a long, heavy read a pleasure. The figures must explain ideas, not only decorate.

## What to review

1. The identity: does each page look like a member of the explainer's family?
2. Typography, hierarchy and rhythm over a long read.
3. Colour and contrast. Give the measured contrast ratios.
4. Each figure:
   - Does it explain its idea at first sight?
   - Does it meet the anatomy skill's quality bar?
   - Is its motion calm and correct?
5. The figure titles, captions, legends and readouts. The builder wrote them, so check their words too.
6. The sticky contents, at 1440 and 390 pixels wide.
7. Accessibility: keyboard, focus, screen reader text, reduced motion.
8. The phone layout.
9. The five design choices that the author must approve. Give your opinion on each. They are in `BUILD-REPORT.md`.

Look in Chromium, WebKit and Firefox. The worktree `~/_dev/framework-demo-manifesto` has Playwright with all three browsers. Save your screenshots in `~/_dev/new-architecture/research/article-harness-2026-12-08/site/review/`.

## Rules

- Do not edit the pages, the build or the text.
- Do not commit, push or publish.
- Keep what you saw separate from what you infer.
- Each finding needs a place (a selector, a figure or a section) and a specific change.

## Output

Write one file: `~/_dev/new-architecture/research/article-harness-2026-12-08/design-review.md`.

Sort the findings into three groups:

- **Must:** the page is not ready to publish until this changes.
- **Should:** a clear improvement.
- **Could:** polish.

Start the file with a short verdict. In your final message, give the verdict and the "Must" list.
