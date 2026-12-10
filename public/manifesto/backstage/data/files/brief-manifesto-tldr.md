# Brief: the short version of the manifesto

## Task

Write the shortest version of the manifesto that keeps its full message. The author will publish it as a second page, next to the full text.

## Input

- The full text: `~/_dev/new-architecture/research/article-harness-2026-12-08/draft-3.md`. This is the source of truth.
- The author's decisions: `~/_dev/new-architecture/research/article-harness-2026-12-08/owner-questions.md`. Read the sections "Short list for draft 3" and "Answers so far".
- The author's own words: `~/_dev/new-architecture/fundamentals/appendix/c-owner-log.md`, entries #949 to #972. Use them for voice and intent only.

## The message to keep

Each point below must stay in the short version:

1. The author never felt so empowered by AI. The text is not against modernity.
2. Today we use AI in a goofy way. Engineers became nannies and reverse centaurs.
3. The price is a subsidy, and a class conflict sits under it. The castle collects twice.
4. Humans must be at the centre. Memory, sensitivity and taste stay human. The machine gets the screws, and the humans keep the poetry.
5. The idea: the codebase is the harness. An instruction is a request. A contract is a wall.
6. The math: generation scaled and review did not. So make the thing that a human must read small enough to read.
7. A hope: spend your scars on machinery, not on reviews.

## Rules

- Keep the title, the subtitle and the authorship line of the full text, word for word.
- Keep the author's voice: first person, short sentences, dry irony, some profanity.
- Write for two audiences at the same time: expert engineers and people who never wrote a framework.
- Add no new fact, quote, number or source. Use only what the full text has.
- When you keep a fact from the full text, keep its link.
- When the full text marks a fact with `[verify]`, keep that mark.
- Make it as short as possible. Count the words and report the count. If a cut removes one of the seven points, do not make it.
- You can use one diagram marker from the full text if it helps. Use the same marker syntax.
- Do not write sexist, racist or ableist words. Do not rank people.
- Do not mention the author's job, employer or colleagues.
- State opinions as opinions. Do not accuse a person of a crime.

## Output

- Write one file: `~/_dev/new-architecture/research/article-harness-2026-12-08/tldr.md`.
- Do not change any other file. Do not commit.
- In your report, give:
  - the word count.
  - the seven points, each with the sentence in your text that carries it.
  - the parts of the full text that you cut, in one line each.
