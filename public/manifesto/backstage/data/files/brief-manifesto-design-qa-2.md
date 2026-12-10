# Brief: second design check of the two manifesto pages

## Task

A first review found 9 "Must" problems. Another agent then changed the pages and added four figures. Check the new version with the same strictness. Find only what still blocks publication, and the problems that the changes added.

## Read first

- The first review: `~/_dev/new-architecture/research/article-harness-2026-12-08/design-review.md`
- What changed: the section "Build report, second pass" in `~/_dev/new-architecture/research/article-harness-2026-12-08/site/BUILD-REPORT.md`
- The motion-grammar skill and the anatomy skill (`[a temporary folder]`).

## The pages

Review this frozen copy: `[a temporary folder]`. Serve it on port 5422: `python3 -m http.server 5422 --bind 127.0.0.1 --directory [a temporary folder]`. Stop the server when you finish.

- Full page: http://127.0.0.1:5422/manifesto/
- Short page: http://127.0.0.1:5422/manifesto-tldr/

The worktree `~/_dev/framework-demo-manifesto` has Playwright with Chromium, WebKit and Firefox.

## What to check

1. Each "Must" finding of the first review: is it fixed? Say yes or no, with the evidence.
2. Each new or rebuilt figure: does it explain its idea at first sight? Is its motion calm, and does it show the idea? Is it clean at 4×?
3. The tours: they run at most two rounds, the first interaction stops them, Pause works, and nothing moves with reduced motion.
4. Layout: no layout shift, and no line that changes its count when a readout changes.
5. The Credits section at the end of the full page.
6. Regressions: anything that the changes broke, in any engine, at 1440 or 390 pixels.

## Rules

- Do not change any file except your report and screenshots.
- Do not commit, push or publish.
- Keep what you saw separate from what you infer.

## Output

Write one file: `~/_dev/new-architecture/research/article-harness-2026-12-08/design-review-2.md`. Save screenshots in `~/_dev/new-architecture/research/article-harness-2026-12-08/site/review-2/`.

Start with a verdict: ready to publish, or not. Then list:

- **Must:** blocks publication.
- **Should:** a clear improvement, short list.

In your final message, give the verdict and the "Must" list.
