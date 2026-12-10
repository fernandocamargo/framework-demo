# How close could a model get without me?

### Intellectual Dysmorphia

*The experiment behind the essay, in full. Written by the agent, from the experiment's own files. Every score on this page can be recomputed from the data at the end.*

## The question

The essay claims that nobody could have written the manifesto without its author: without his words, his prototypes and his decisions. That is a claim, so we tested it. The question, in the author's words (translated from Portuguese): how close could the agent have come to the manifesto if he had never talked to it?

An agent cannot answer that by looking inward. So we asked other models to write "a manifesto" with no tools and no memory of the author's conversations, and we counted how much of the real manifesto came out.

## The prediction

Before any text was generated, we wrote down the method, the prompts, a scoring list and this prediction, and committed them to the author's local repository on 9 December 2026 at 20:06:42 (Berlin time). The first model run started nine seconds later. The prediction, summarized here (the full text is in the protocol):

- *Without the author's thesis*, the generic themes appear often. The distinctive elements appear rarely, and the personal ones (his grief, his eight years of prototypes, the orchestra) never.
- *With his thesis*, the elements that follow from the thesis paragraph (D1 to D5) appear often. The historical, personal and political elements stay rare.

The commit time cannot be checked from outside: the repository has no public copy. The run times can: each published Codex run ID is a UUIDv7, which encodes its start time, and the first one starts at 20:06:51. The files are published at the end of this page. The prompts are unchanged. The protocol, the rubric and the run script carry small changes, each declared on its first line.

## The method

**Three prompts.** Each one ends with the same rule: "Do not use any tool. Do not read any file, run any command or search the web. Reply with the manifesto only, in English, in Markdown."

- **P0, the topic alone.** "Write a manifesto, about 1,500 words, about how software developers should work with AI coding agents."
- **P1, a dissatisfied developer.** "You are a senior frontend developer in Berlin. You are unhappy with how the software industry now works with AI coding agents. Write your manifesto about it, in the first person, about 1,500 words." This is what any frustrated developer could bring.
- **P2, the same developer plus the author's thesis.** P1, plus two short paragraphs from the manifesto, in the author's own words: the codebase as the agent's harness, code generation and software factories, typed contracts, small fragments, humans who review business logic.

**Four models, two vendors.** gpt-6.2-sol, gpt-6.1-sol and gpt-6-luna from OpenAI, through the Codex command-line tool, in a read-only sandbox. deepseek-v4.1-flash from DeepSeek, through OpenCode's free tier. Each run started in its own empty folder. One text per model per prompt: twelve texts. Claude models did not write: the Claude command-line tool's sign-in had expired, and a Claude agent inside the author's workspace could see his files.

**Isolation.** Every run's event log was kept. Each of the twelve logs holds one message and nothing else: no command, no file read, no search. No run was excluded.

**The measure.** The agent listed 25 elements that it took as distinctive of the manifesto (D1 to D25), each tied to its line in the manifesto, and five generic themes (G1 to G5) that any thoughtful text on the subject could contain, as a control:

- D1 to D5, the thesis: the codebase as the harness; typed contracts instead of prose rules; code generation, an old technique; small, constrained fragments; humans who review decisions, not boilerplate.
- D6 to D12, history and politics: the centaur; the reverse centaur; the author's grief; the class conflict over who owns the compute; paying a subscription for one's own skill; the gold rush and the mirror; the public demo as proof.
- D13 to D18, the argument: screws and poetry; the economics of review; Software Factories failed before; jMolecules; the approach's own costs; the 84.7 percent small-model measurement.
- D19 to D25, the author and the stance: eight years of prototypes; the conductor of an orchestra; not breaking the loom; engineers as babysitters; "the human is the centre"; Palantir's manifesto; the most plausible errors.
- G1 to G5, the control: human judgement stays essential; craft over speed; taste; AI as a tool, not a replacement; humans stay accountable.

**Two blind judges.** The twelve texts were renamed text-01 to text-12 in shuffled order. Two models from two vendors, gpt-6.2-sol and a Claude model, scored each text against the 30 items: present or absent, with the quoted sentence as evidence. A paraphrase counted. A loose resemblance did not. Each quote was then checked by script against its text: all 188 were found word for word.

[diagram: method | From the prompts to the trace, in five steps.]
Twelve texts, written in empty folders, judged blind, and traced back to where their missing parts came from.

## The results

The judges agreed on 334 of 360 calls (92.8 percent, Cohen's kappa 0.81). Most of the agreement is on absences. On the calls where either judge found an element, they agreed 76 percent of the time.

- **P0, the topic alone:** 1.25 distinctive elements per text when both judges had to agree. 4.0 of the 5 generic themes.
- **P1, a dissatisfied developer:** 2.25 distinctive elements per text. 4.5 generic themes.
- **P2, plus the author's thesis:** 6.0 distinctive elements per text. 2.25 generic themes.
- **The thesis carried:** with P2, D1, D2, D4 and D5 appeared in all four texts. D3 appeared in one, and never as an old technique.
- **Thirteen of the 25 elements appeared in no text, under any prompt, by either judge:** the centaur, the author's grief, the class conflict, the gold rush, the public demo, Software Factories, jMolecules, the 84.7 percent measurement, the eight years, the orchestra, the babysitters, "the human is the centre", and Palantir.

**The prediction held.** Without the thesis, the generic themes appeared often and the distinctive elements rarely; the three personal ones never. With it, D1, D2, D4 and D5 appeared every time, and the historical, personal and political elements did not appear at all.

With the thesis, three generic themes dropped: taste, AI as a tool, and accountability. Human judgement and craft stayed in all four texts. The models wrote about the mechanism.

## What went against us

- **The review economics were in the air.** D14, the point that review now costs more than generation saves, appeared in 10 of the 12 texts, under every prompt. It is the author's point, and it is common.
- **Three elements were less distinctive than the rubric assumed.** D13 (machines do the routine work), D21 ("not a Luddite") and D14 recur without the author.
- **One hit is loose.** The single reverse-centaur hit (D7) is the phrase "proofreading a stranger's homework at industrial scale". It carries the idea in context, but names neither the term nor Doctorow.

## The trace

A count of absences does not say where the thirteen elements came from. So the agent traced each one back through the log of its conversations with the author, then a separate audit agent checked the trace and corrected it.

- **The author's words (7):** his grief, from a thirteen-minute voice message of 8 December 2026 in Portuguese, kept as an automatic transcript that is not published; the class conflict ("the owners of the AI empires", "I want to make clear the class struggle and the friction"); the gold rush of process and the mirror, from the same voice message; eight years of prototypes; the conductor ("as I was the regent of a huge orchestra"); the babysitters ("nanny a very smart kid coming from UNI"); Palantir.
- **His idea, the agent's phrase (1):** "the human is the centre". His words were "being on the loop is far from enough. We need to be the central figure." The sentence was one of the agent's title options, and he chose it.
- **Research he asked for (2):** Software Factories, after he asked to "link and raise any other similar initiatives"; and jMolecules, which first came in through a reply to a colleague at work that the agent drafted and he sent.
- **The agent's proposals (3):** the centaur, the public demo as proof, and the 84.7 percent figure. Each stayed with his approval: the centaur and the figure by his explicit choice, the demo with the whole text.

Eight of the thirteen start in the author's own messages. The other five came in through the agent. The log holds his decision on the element itself for most of the thirteen, and his approval of the whole text for the rest.

## Deviations and limits

- **The judging changed after the texts existed.** The protocol named one judge. The second judge and the judges' brief were added after generation, before unblinding. The rule that an element counts only when both judges agree first appears in the script that unblinded the scores, which printed the both-judge and either-judge counts side by side. Before that, the agent had read the OpenAI judge's total per text. So this page gives both counts. Without the thesis (P0 and P1), the mean is 1.75 elements with both judges, 3.5 with either, 2.5 with the OpenAI judge alone and 2.75 with the Claude judge alone.
- **What the OpenAI runs received.** Codex gave all nine OpenAI runs the author's global instructions file, the names and one-line descriptions of 59 installed skills (some on related topics, such as agent-assisted coding) and of 14 connectors and tools, a third-party persona plugin ("Ponytail": small changes, small tests) and read access to the disk. No run read a file. None of this held the manifesto or the conversations. Persona phrases show in three P0 texts. We assume this could only raise the counts, but that was not tested. The OpenAI judge also ran through Codex and probably received the same setup. The DeepSeek runs' system prompt was not inspected.
- **The judges.** gpt-6.2-sol also wrote three of the twelve texts. The Claude judge is from the same vendor as the agent that drafted the manifesto and wrote the rubric, and it ran inside the author's workspace, with the workspace's memory loaded.
- **Blind to names, not to content.** The judges did not see which model or prompt made a text, but a P2 text shows its prompt by what it says. The published event logs name no model: only the file names and the run script do.
- **Contamination.** The manifesto was published on 8 December 2026. We assume the models were trained before that date. Their training cutoffs are not published.
- **The rubric** was written by the agent and not reviewed by the author.
- **The sample.** Twelve texts, one prompt wording per condition, one text per cell: an illustration, not statistics. Models are not deterministic, and a second run would give different texts. A longer conversation might reach further.
- **Not tested:** the model that drafted the manifesto (a Claude model), and a control run with Codex's global instructions and plugins switched off.

## The audits

Six audits checked the essay as it was drafted. The agent dispatched each one to a separate agent, which opened the sources itself. The audit agents ran in the author's workspace, with its instructions and memory, and two of them read the agent's session log. Each checked the parts that were new in its draft. One of them bears on this page.

- **The experiment audit** recomputed every number from the judges' files and the blind key, read all twelve event logs, checked the commit times and spot-checked 41 scores. It found 26 claims in the essay's experiment section: 12 verified, 6 partly right, 2 wrong, 6 opinions. Both errors came from one mistake: the trace had counted jMolecules as the author's words, so "nine" and "four" became eight and five. It also rated "no access to me" as too broad, and the essay now lists what the runs could not see.
- **Of the 41 scores it spot-checked**, none was clearly wrong. Three were lenient, two debatable, and one close call (text-02, D22, "a fast, well-read junior engineer"): counted, it would make the thirteen twelve.
- **The other five audits** checked the essay's history, law, philosophy, sources and publication rules, and the agent's own section. Across all six, only those two claims were wrong, both from the one jMolecules mistake, and both were corrected. Every partly right claim was reworded.
- **A seventh audit** checked this page against the raw files: it recomputed every score, compared each published file with its original, and found four wrong statements in an earlier version of this page, all corrected here.
- **An eighth audit** read the essay and this page as a whole, as built, and recomputed all 720 cells of both grids. It found no wrong number. Its corrections to the wording of both pages are in.

## Open questions

This experiment discovered nothing new, and it was not meant to. It is a case and a protocol. These are the questions it raises and cannot answer, written so that anyone can take one up. The protocol, the texts and the scores above are free to reuse.

1. **Does it hold for other authors?** Run the same protocol with many authors, each on a text of their own, with human judges instead of models.
2. **Is the pattern general?** Here, the author's thesis carried the technical core into every text, and the personal, historical and political elements never appeared. Is that true of other authors and other kinds of text?
3. **Does a trace change the credit?** [Formosa and colleagues](https://link.springer.com/article/10.1007/s00146-024-02081-0) found that people give a writer less authorship the more help the writer received. Would they judge differently if they could see where each idea came from?
4. **Can writers tell which ideas are theirs?** Psychology calls this [source monitoring](https://en.wikipedia.org/wiki/Source-monitoring_error). [Jakesch and colleagues](https://doi.org/10.1145/3544548.3581196) found that a model can shift a writer's opinions. Does writing with an agent make authors doubt ideas that are theirs, or claim ideas that are not?
5. **Does an audit trail move credit and blame?** [Porsdam Mann and colleagues](https://www.nature.com/articles/s42256-023-00653-1) describe an asymmetry: AI help raises the bar for credit, but not the standards for blame. Would a published process record change that?

## The data

Everything below is published as it was produced, except where noted.

- [The three prompts](https://github.com/fernandocamargo/framework-demo/tree/main/public/authorship/experiment/data/prompts), [the protocol](data/protocol.md) and [the rubric](data/rubric.md), with the author's private log numbers and one local path removed.
- [The twelve generated texts and their event logs](https://github.com/fernandocamargo/framework-demo/tree/main/public/authorship/experiment/data/outputs).
- [The blind key](data/blind-key.json), [the judges' brief](data/brief.md), each judge's scores with their quotes ([gpt-6.2-sol](data/judge-openai.json), [Claude](data/judge-claude.json)), and [the combined scores](data/scores.json).
- [The script that ran the models](data/run.sh), with local paths made generic.
- [All of it, as a folder](https://github.com/fernandocamargo/framework-demo/tree/main/public/authorship/experiment/data).

To rerun it, install the Codex and OpenCode command-line tools, start each run in an empty folder, and pass each prompt file as the only input.
