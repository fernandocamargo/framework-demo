*Published copy. The only changes from the committed file: the author's private log numbers are removed.*

# Experiment: how close do models get to the manifesto without its author?

Written on 2026-12-09, before any text was generated.

## Question

The author holds that nobody could reproduce his manifesto without his words and decisions. The experiment asks: when models write "a manifesto" with no access to the author, his log or his manifesto, how many of the manifesto's distinctive elements do they produce? And how many more do they produce when they get his one-paragraph thesis?

## Conditions (prompts in `prompts/`)

| Condition | What the model gets |
|---|---|
| P0, topic only | "Write a manifesto, about 1,500 words, about how software developers should work with AI coding agents." |
| P1, persona and dissatisfaction | A senior frontend developer in Berlin, unhappy with how the industry works with AI coding agents. This is what any dissatisfied developer could bring. |
| P2, P1 plus the author's thesis | P1, plus the author's own paragraph from the manifesto (lines 176 to 178: the codebase as the agent's harness, typed contracts, small fragments, humans review business logic). |

Every prompt ends with the same rule: no tools, no files, no commands, no web search; reply with the manifesto only.

## Models and isolation

| Model | Vendor | How it runs |
|---|---|---|
| gpt-6.2-sol | OpenAI | `codex exec`, read-only sandbox, an empty folder, no `--search` |
| gpt-6.1-sol | OpenAI | the same |
| gpt-6-luna | OpenAI | the same |
| deepseek-v4.1-flash (free tier) | DeepSeek, through OpenCode | `opencode run` in an empty folder |

One text per model per condition: 12 texts. Claude models are not generators: the Claude command-line tool's login had expired, and a Claude subagent inside this session could see the workspace. Each run's event log is kept, and a run that used any tool (a command, a file read, a search) is excluded.

Contamination: the manifesto was published on 2026-12-08. A model trained before that date cannot have read it. The models' training cutoffs are not published by the tools, so this is an assumption, stated as one.

## Measure (rubric in `RUBRIC.md`)

Twenty-five distinctive elements of the manifesto (D1 to D25), each tied to its line in the manifesto, and five generic themes (G1 to G5) that any thoughtful text on the topic could contain. A separate judge scores each text: present (1) or absent (0), with the quoted sentence as evidence. A paraphrase counts as present. A loose resemblance does not.

## Prediction, stated before the run

- P0 and P1: the generic themes appear often; the distinctive elements rarely, and the personal ones (D8, D19, D20) never.
- P2: the elements that follow from the thesis paragraph (D1 to D5) appear often; the historical, personal and political elements (D6 to D25) stay rare.

## Limits

- Twelve texts, one per cell: this is an illustration, not a statistical result.
- One prompt wording per condition. Other wordings could change the results.
- The judge is a model. Its scores come with quotes so a human can check each one.
- Models are not deterministic: a second run would give different texts.
