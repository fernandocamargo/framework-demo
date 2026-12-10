# Brief: audit the claims of the manifesto

## Task

The author will publish two texts. Check every factual claim in them before they go public. A wrong claim damages the author's credibility. Do the check against primary sources.

## Input

- The full text: `~/_dev/new-architecture/research/article-harness-2026-12-08/draft-3.md`
- The short text: `~/_dev/new-architecture/research/article-harness-2026-12-08/tldr.md`
- The sources that the drafting agents used: `~/_dev/new-architecture/research/article-harness-2026-12-08/sources.md`
- The demo repository, for claims about the demo: `~/_dev/framework-demo-manifesto` (read only). Its `README.md` has a section "Smaller models". The git tag `2026-11-17` holds the November version.

## What to check

1. Every number, date, name, quote and attribution.
2. Every link. Open it. Make sure that it works and that it supports the sentence that links to it.
3. Every `[verify]` mark. For each mark, give the true fact and its source. If you cannot find it, say so.
4. Each quote: compare the words with the source, word for word.
5. Statements about companies or persons. A statement of fact needs a source. An opinion must read as an opinion. Report each sentence that could cause a legal problem for the author.
6. Words that are sexist, racist or ableist, or that rank people.
7. Any mention of the author's job, employer or colleagues.
8. The model results: the 84.7% figure, and the open-weight models that "reported success even when the check failed". Check them a second time, against the README and the tag.

## Rules

- Do not edit the texts or any other file, except your output file.
- Do not commit.
- Keep what you found separate from what you infer.
- When you cannot open a source, say so. Do not guess.

## Output

Write one file: `~/_dev/new-architecture/research/article-harness-2026-12-08/audit.md`.

It must have:

- A table with one row for each claim. The columns are: the text (full or short), the quoted claim, the verdict, the evidence, and the change that you propose. The evidence is a link, or a file path with a line number.
- Use only these verdicts: true, wrong, not found, rewording needed.
- A section for the `[verify]` marks, one entry for each mark.
- A section for legal risk, language and job mentions.
- A short summary at the start: the number of claims, and the number of each verdict.

In your final message, give the summary and the list of wrong claims.
