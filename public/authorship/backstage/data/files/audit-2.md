# Audit 2: the experiment paragraphs of draft 5

Audited on 2026-12-09. The five paragraphs in `drafts/draft-5.md`, lines 21 to 29, from "That was a claim, so I asked my agent to test it" to "What they could not average was me."

Everything below was checked against raw evidence: the two judge files, the blind key, the 12 event logs, the Codex session files in `~/.codex/sessions/2026/12/09/`, the Claude session log of this workspace (`~/.claude/projects/-Users-fernando-camargo--dev-new-architecture/b10f64ec-….jsonl` and its `subagents/`), the owner log, the manifesto drafts and git. RESULTS.md and TRACE.md were used only as claims to test. No file was changed except this one.

## Totals

26 claims: **12 VERIFIED, 6 PARTLY, 2 WRONG, 6 NOT CHECKABLE** (opinions and rhetoric).

## Corrections, most severe first

1. **WRONG: "Nine start in my own messages. The other four came in through the agent."** The correct count is eight and five. D16 (jMolecules) did not start with the author. On 2026-12-07 he asked the curator "is there any similar project on their ecosystem?" (#912). The curator searched for jMolecules, Spring Modulith and Quarkus (session log, 2026-12-07T16:38:17Z) and wrote the Slack reply (`research/announcement-2026-12-07/reply-colleague-2.slack.txt`, untracked in git). The author sent that reply and pasted it into #949 the next morning. The pasted text equals the curator's file, except for apostrophes and formatting. D16 is class C, like D15. TRACE.md missed it because `git log -S` cannot see untracked files.
   - Correct wording: "Eight start in my own messages. The other five came in through the agent, as research I asked for or proposals I chose to keep."
2. **PARTLY: "they found one or two on average."** This holds only under the rule "an element counts when both judges marked it". That rule is not in the committed protocol, which names one judge (`PROTOCOL.md`, "A separate judge scores each text"). The second judge, the judge brief and the counting rule came after the texts existed. With either judge, the P0 and P1 mean is 3.5 (P0 3.75, P1 3.25). With the OpenAI judge alone it is 2.5, with the Claude judge alone 2.75.
   - Correct wording: "Of the 25 elements on our list, they found fewer than two on average when both judges had to agree, and three or four when one judge was enough."
3. **PARTLY: "no access to me: no files, no web, no memory of our conversations."** No run used a tool: each of the 12 event logs holds one message and nothing else. But Codex put the author's own setup into all nine OpenAI runs: his global `AGENTS.md` (a pointer to his motion-grammar "taste specification" skill and his GitHub PR protocol), the list of his installed skills, and a third-party "Ponytail" persona ("You are a lazy senior developer…"). The sandbox gave read access to the whole disk. The models did not use it, but they could have. Traces of the persona show in the texts: text-04 "Prefer the smallest complete change", text-03 "Ask for the smallest change", text-01 "For a trivial edit, we will not manufacture a test". None of the injected text holds the manifesto, the log or anything from our conversations. The DeepSeek runs' system prompt (about 6,400 input tokens) was not inspected.
   - Correct wording: "each wrote a manifesto without me: no tool, no file read, no web, no memory of our conversations. Their logs show it."
4. **PARTLY: "every one of them rebuilt the core."** The count is right: D1, D2, D4 and D5 are in all four P2 texts by both judges. But the prompt handed them these four ideas almost word for word, and the texts repeat them ("agents to express business requirements in small, constrained fragments", text-07; "turn the codebase itself into the agent's harness", text-09). "Rebuilt" suggests a reconstruction.
   - Correct wording: "With my paragraph in the prompt, every one of them carried the core into its text."
5. **PARTLY: "the 25 elements that make my manifesto mine."** The curator wrote the list from the manifesto. The author did not review it (#1165 is "Run the experiment"). RESULTS.md itself says that D13, D14 and D21 proved less distinctive than assumed.
   - Correct wording: "Of 25 elements that we listed in advance as distinctive of my manifesto".
6. **PARTLY: "one paragraph of mine, the thesis."** The thesis in P2 is two short paragraphs (about 120 words), his LinkedIn comment to Matt Pocock (#949, manifesto lines 176 to 178). That they are his words is VERIFIED.
   - Correct wording: "two short paragraphs of mine, the thesis".
7. **PARTLY: "Then I traced each of those thirteen back."** The curator traced them at his request (#1166 "Trace them") and wrote TRACE.md.
   - Correct wording: "Then my agent traced each of those thirteen back through the log of our conversations."
8. **PARTLY: "None of them is in the manifesto without my decision."** For eight of the 13, the log holds a decision on that element. For D12, D15, D16 and D22 it holds only his approval of the whole text (#956 "almost good to go", #971 ship it). See the trace table below.
   - Correct wording: "None of them is in the manifesto without my approval. I chose most of them one by one, and approved the rest with the text."

Smaller points a careful reader could raise are in "Hostile reading" below.

## The claims

| # | Claim | Verdict | Evidence and correct wording |
|---|---|---|---|
| C1 | "I asked my agent to test it." | VERIFIED | #1162 ends: "your part now, is to try to demystify how close you could have come to the manifesto if I had never talked to you". The curator proposed the experiment, and he said "Run the experiment" (#1165). |
| C2 | His question: "how close could it have come to my manifesto if I had never talked to it?" | VERIFIED | #1162, same sentence. |
| C3 | "Neither of us could answer that by looking inward." | NOT CHECKABLE | A framing statement. |
| C4 | "Four models from two vendors, OpenAI and DeepSeek." | VERIFIED | `run.sh`, the Codex sessions (`turn_context.model`: gpt-6.2-sol, gpt-6.1-sol, gpt-6-luna) and three OpenCode runs of `opencode/deepseek-v4.1-flash-free`. The DeepSeek model ran on OpenCode's free tier, and its event logs do not name the model. Only the command line does. |
| C5 | "with no access to me: no files, no web, no memory of our conversations" | PARTLY | See correction 3. |
| C6 | Three prompts: topic only; a frustrated senior frontend developer in Berlin; the same plus one paragraph of his, the thesis | PARTLY | `prompts/P0.txt` to `P2.txt`. The prompt says "unhappy", which "frustrated" fairly paraphrases. The thesis is two paragraphs. See correction 6. |
| C7 | "Before any text existed, we wrote down the method, the scoring list and our prediction, and committed them." | VERIFIED | Commit `23c29abc` at 20:06:42 holds PROTOCOL.md (with the prediction), RUBRIC.md, the three prompts and run.sh. The first run's folder `exp-run-UZOL` was created at 20:06:50 and its Codex session started at 20:06:51. None of these files changed after the commit. Before the commit, the folder `exp-empty-VhmT` (20:05:28) held only smoke tests ("Reply with exactly: ok"), from the session log. Caveat: see correction 2 for what came after. |
| C8 | "two judges from two different vendors scored the twelve texts blind" | VERIFIED | The judges were gpt-6.2-sol through Codex (OpenAI) and a fresh Claude Opus 5.5 subagent (Anthropic, `agent-a5a78d981e181687b`, not a fork). Both worked in `scratchpad/exp-blind/`, which held the 12 renamed texts, the rubric and the brief, and no key. The Codex judge's 14 commands read only those files. The Claude judge's tool calls read only that folder. Caveats are under "Hostile reading". |
| C9 | "They agreed on 93 percent of their calls." | VERIFIED | Recomputed: 334 of 360 = 92.8%, Cohen's kappa 0.813. Of the 334 agreements, 253 are joint zeros. On the 107 calls where at least one judge said "present", they agreed on 81 (76%). |
| C10 | Without his paragraph, the texts wrote "human judgement matters, craft matters, somebody has to be accountable" | VERIFIED | G1, G2 and G5 are marked by both judges in all 8 P0 and P1 texts. |
| C11 | "Of the 25 elements that make my manifesto mine, they found one or two on average." | PARTLY | See corrections 2 and 5. Both judges: P0 1.25, P1 2.25, pooled 1.75. |
| C12 | "every one of them rebuilt the core: the codebase as the harness, typed contracts instead of prose rules, small fragments, humans who review decisions instead of boilerplate" | PARTLY | Numbers verified. See correction 4. D3 (code generation as an old technique) is in 1 of 4 P2 texts only. |
| C13 | "The idea travels. That is what ideas are for." | NOT CHECKABLE | Rhetoric. Provenance note: the phrase "a good sign the idea travels" is in the curator-drafted Slack reply of 2026-12-07 (correction 1), which the author sent and pasted into #949. Line 60 of draft 5 says the line has no source in his words. That is correct, but it does have a source: the agent's earlier words, sent under his name. |
| C14 | "Thirteen of the 25 elements appeared in none of the twelve texts" | VERIFIED | Recomputed: neither judge marked D6, D8, D9, D11, D12, D15, D16, D18, D19, D20, D22, D23 or D24 in any text. A keyword scan of the 12 texts found no missed instance. One call is debatable (text-02 and D22, see the judge checks). |
| C15 | "my grief, the class conflict over who owns the compute, the eight years of prototypes, the orchestra, Palantir" | VERIFIED | D8, D9, D19, D20 and D24 are all in the 13. |
| C16 | "Then I traced each of those thirteen back through the log of our conversations." | PARTLY | See correction 7. |
| C17 | "Nine start in my own messages." | WRONG | Eight. See correction 1. |
| C18 | "The other four came in through the agent, as research I asked for or proposals I chose to keep." | WRONG | Five: research he asked for (D15, D16) and proposals he kept (D6, D12, D18). |
| C19 | "None of them is in the manifesto without my decision." | PARTLY | See correction 8. |
| C20 | His point that "review now costs more than generation saves appeared in ten of the twelve texts" | VERIFIED | Both judges marked D14 in 10 texts. The OpenAI judge alone marked it in 11. The point is his: "human being the bottleneck on code review … This is not mathematically doable" (#952). The manifesto frames it as volume ("The math that does not close", `draft-3.md:230`). The judges' quotes support the draft's paraphrase ("review is the expensive part now", text-08; "The author had saved time. The team had spent it.", text-12). |
| C21 | "It is in the air." | NOT CHECKABLE | An interpretation, but a reasonable one: D14 appeared under all three conditions. |
| C22 | "twelve texts are an illustration, not statistics" | VERIFIED | PROTOCOL.md, "Limits". |
| C23 | "The model that drafted my manifesto was not among them" | VERIFIED | Draft 1 was written by a Claude subagent with model "fable" (session log, 2026-12-08T06:23:09Z, "Draft the harness article"). The generators were OpenAI and DeepSeek models only. Drafts 2 and 3 were not traced to a model, but no generator came from Anthropic. |
| C24 | "a longer conversation might have reached further" | NOT CHECKABLE | A hedge. The experiment did not test it (RESULTS.md says so). |
| C25 | The texts sounded like "subjectivity emulated by probability: the closest average of what everybody is already saying" | NOT CHECKABLE | An opinion. "Subjectivity emulated by … probability" is his phrase (#1162). |
| C26 | "What they could not average was me." | NOT CHECKABLE | Rhetoric. |

## Recomputed numbers

Script: `scratchpad/audit2/recompute.py`. It reads `judge-openai.json`, `judge-claude.json` and `blind-key.json`, then checks every quote against its text.

| Measure | P0 | P1 | P2 |
|---|---|---|---|
| D, both judges (mean per text) | 1.25 | 2.25 | 6.00 |
| D, either judge | 3.75 | 3.25 | 7.00 |
| D, OpenAI judge only | 2.50 | 2.50 | 6.00 |
| D, Claude judge only | 2.50 | 3.00 | 7.00 |
| G, both judges | 4.00 | 4.50 | 2.25 |

- Agreement: 334 of 360 (92.8%). Kappa 0.813. Agreement on the 25 D elements alone: 282 of 300 (94.0%). Disagreements: the OpenAI judge alone said 1 in 14 calls, the Claude judge alone in 12.
- Never marked by either judge: 13 elements (as RESULTS.md says). Never marked by both judges together: 16 (the 13, plus D10, D17 and D25).
- D14: both judges 10 texts, either 11. D13: both 7, either 9. D21: both 3, either 4. D3: 1.
- Per-text values in RESULTS.md and `scores.json` match the judge files exactly.
- Quotes: 188 "present" scores carry a quote. All 188 are found word for word in their texts, after whitespace, asterisks and curly quotes are normalised.
- The 12 files in `exp-blind/` are byte-identical to `outputs/` under the blind key (two files spot-checked). All 12 `.md` outputs equal the final message in their event logs.

## Isolation

- Each event log holds one message and no other item: no `command_execution` in Codex, no tool part in OpenCode. The three Codex `.err` files hold only "Reading additional input from stdin…". One holds a model-list timeout. The DeepSeek `.err` files are empty.
- The Codex session files show what each OpenAI model received. All nine runs got: the Codex system prompt, a list of about 90 skills and connectors installed for this user (his Gmail, Drive and Figma connectors are named, but no content), his global `AGENTS.md` (1,537 characters), the Ponytail persona (2,859 characters), then the prompt. The permission profile gave read access to `:root`. No memory message and no workspace file was injected.
- The Ponytail persona pushes toward "the smallest change" and "a small test or an assert". Phrases like these appear in three P0 texts and gave D4 "present" from the OpenAI judge in three texts. The both-judges rule removed them. So the injection could only raise the counts, which would weaken the author's case, not strengthen it.
- Not inspected: what OpenCode put into the DeepSeek prompt (about 6,400 input tokens per run). OpenCode can load a global rules file. The memory note says not to read its `service.json`, so this audit did not.

## The trace of the 13 elements

| ID | TRACE class | Audit | Evidence checked |
|---|---|---|---|
| D8 grief | A | Correct | The Whisper transcript of the audio is kept, inside the Claude session log (`b10f64ec….jsonl`, line 249130, 2026-12-08T07:49:07Z), segments 91 to 92 (632 to 649 s): "eu tive todas as minhas fases do luto, eu fiquei um pouco desesperado, eu fiquei desacreditado, fiquei puto". So the TRACE gap ("the transcript was not kept") is wrong: the evidence is primary, but it is not in the repository. A copy is at `scratchpad/audit2/audio-transcript.txt`. |
| D9 class conflict | A | Correct | "the owners of the AI empires" (#952). "I want to make clear the class struggle and the friction" (#958). "Looks great" on the paragraph (#966). The phrase "the few who own the compute" is the curator's (commit `6fb6fd15`, after #958). The idea and "class struggle" are his. |
| D11 gold rush and mirror | A | Correct | The same transcript, segments 89 to 90 (621 to 630 s): "ilusão de povos originários num primeiro contato com um espelho". Segment 121 (755 to 760 s): "Dessa corrida do ouro que a gente está indo agora, de novos processos todo dia". Primary, not secondary. |
| D16 jMolecules | A | **Wrong: C** | See correction 1. His request is #912. The curator's search and reply are at 2026-12-07T16:38Z. The reply is in `research/announcement-2026-12-07/reply-colleague-2.slack.txt`. |
| D19 eight years | A | Correct | "after eight years since the prototyping and initial version" (#952). |
| D20 orchestra | A | Correct | "as I was the regent of a huge orchestra" (#957). He wrote it in answer to the curator's "The army wrote a large share of it with me". The army image is also his ("o exército inteiro", transcript segment 94). |
| D22 babysitters | A | Correct | "simply nanny a very smart kid coming from UNI but has almost no empirical knowledge" (#949). The word "babysitter" entered later (`a144067f`). |
| D24 Palantir | A | Correct, with a better citation | "after Palantir and stuff" (#958). The element is Palantir's manifesto, and he asked for it directly: "We forgot to mention Palantir's manifeto" (#983). The curator sourced it (`ff687946`, `sources.md:132`). He kept it in the full text only (#986). |
| D23 the human is the centre | B | Correct | His idea: "being on the loop is far from enough. We need to be the central figure" (#952). The curator wrote the sentence in draft 2 (`2668431e`) and offered it as a title (`owner-questions.md:26`). He chose it (#957). |
| D15 Software Factories | C | Correct | He asked to "link and raise any other similar initiatives" (#949). His "software factories" means today's agent setups, not Microsoft's 2004 initiative. The research is in `draft.md:164` and `draft.md:195` (`2de2f67e`, 07:28). |
| D6 centaur | D | Correct | It first appears in draft 2 (`2668431e`, 07:41), from research (`sources.md:72`). It is not in #949 to #952 or in the audio transcript (no "centauro"). He chose "We were promised centaurs" as the subtitle (#957). |
| D12 the demo as proof | D | Correct | Draft 1 used it (`draft.md:13`). His only decision about it is indirect: publish on the demo's site (#971). |
| D18 84.7 percent | D | Correct | The curator asked. He did not remember it (#973), then said "Keep the number" (#974). |

Corrected count: A 7 (D8, D9, D11, D19, D20, D22, D24), B 1 (D23), C 2 (D15, D16), D 3 (D6, D12, D18). Eight start in his own messages. Five came in through the agent.

Decisions logged for a specific element: D6, D8 (Q23, then #964), D9, D11 (mirror, #961), D18, D20, D23, D24. D19 is borderline: he answered the "eight years" question by having the old repositories linked (#959, #960). Only his approval of the whole text covers D12, D15, D16 and D22.

## The judges: spot checks

The rubric is RUBRIC.md and the rule is BRIEF.md: "A paraphrase counts as 1. A loose similarity counts as 0."

**Scores of 1 (21 checked)**

| Text | ID | O / C | Quote (short) | Fair? |
|---|---|---|---|---|
| 05 | D1 | 1/1 | "make the codebase itself the agent's harness" | Fair (from the prompt) |
| 07 | D1 | 1/1 | "make the codebase itself the agent's harness" | Fair |
| 06 | D2 | 1/1 | "describe an invariant precisely enough … somewhere a machine can check" | Fair |
| 07 | D2 | 1/1 | "A paragraph is a poor substitute for a function signature." | Fair |
| 09 | D2 | 1/1 | "interfaces that make the wrong thing not compile" | Fair |
| 09 | D3 | 1/1 | "`invariants` become generated property tests and runtime guards" | Lenient. Generation around the agent's work is there. "An old technique" is not. |
| 05 | D4 | 1/1 | "express it in a small fragment of code" | Fair |
| 06 | D4 | 1/1 | "small units with explicit inputs, narrow capabilities" | Fair |
| 09 | D5 | 1/1 | "we review business logic. Not boilerplate." | Fair |
| 06 | D5 | 1/1 | "a much better use of human judgment than checking whether another promise chain…" | Fair |
| 08 | D7 | 1/1 | "proofreading a stranger's homework at industrial scale" | Borderline. In context ("Now the job is review … My job is to read it and say yes") it is the human serving the machine, but with no centaur and no Doctorow. RESULTS.md calls it loose. |
| 08 | D21 | 1/1 | "I am not a Luddite" | Fair |
| 10 | D21 | 1/1 | "I am not nostalgic for a world without automation." | Fair |
| 01 | D21 | 1/1 | "Our obligation is not to deny that progress…" | Lenient. "Not against progress" fits, but the Luddite or loom part is missing. |
| 03 | D14 | 1/1 | "A large patch … can consume an afternoon of review" | Fair |
| 04 | D14 | 1/1 | "Cheap generation can create expensive obligations." | Fair |
| 12 | D14 | 1/1 | "The author had saved time. The team had spent it." | Fair |
| 09 | D14 | 1/1 | "It just fails later, in review, where it's more expensive." | Fair |
| 07 | D13 | 1/1 | "A lot of code is necessary but not distinctive." | Fair under the rubric's gloss ("routine parts and creative parts"). Weak as a distinctive element. |
| 02 | D13 | 1/1 | "Automate the output, not the deliberation." | Fair |
| 06 | D17 | 0/1 | "The risk is freezing our mistakes into the machinery." | Claude lenient. A cost is admitted, but not lock-in, notebooks or drift. The OpenAI 0 is fairer. |

**Scores of 0 (20 checked)**

| Text | ID | Nearest passage | Fair? |
|---|---|---|---|
| 02 | D22 | "Treat it like a fast, well-read junior engineer who has read every public repository and remembers none of yours" | Fair, but the closest call in the set. The agent's portrait echoes "a genius who has read everything". The element's core, engineers turned into babysitters, is missing. If a reader counts it, "thirteen" becomes twelve. |
| 01 | D22 | "neither an oracle nor an intern who can be left unsupervised" | Fair |
| 10 | D22 | "I refuse to make junior people into prompt operators" | Fair (about juniors' training) |
| 08 | D22 | "A junior whose whole job is approving generated diffs" | Fair (same) |
| 12 | D22 | "I want juniors to get real work" | Fair |
| 05 | D23 | "The factory I keep seeing has an agent at the centre" | Fair (the opposite) |
| 05 | D15 | "Invert the software factory" | Fair (from the prompt, no earlier failure) |
| 07 | D15 | "That is how I want to think about a software factory." | Fair |
| 09 | D15 | "That's the software factory I want to work in." | Fair |
| 03 | D2 | "A test that demonstrates why totals use decimal arithmetic will outlast a prompt that mentions it." | Debatable. It is "checks over prose", without types or a compiler. Both judges said 0. D2 is not among the 13, so the headline does not change. |
| 06 | D3 | "an inversion here that interests me more than code generation itself" | Debatable. Code generation is named but not shown writing the code around the agent. |
| 07 | D3 | "restrict a code-generation step to a well-typed configuration" | Fair (the agent generates) |
| 05 | D3 | no code generation | Fair |
| 01 | D9 | "The owner must answer for the outcome." | Fair (a keyword only) |
| 09 | D9 | "capabilities are first-class" | Fair (a keyword only) |
| 08 | D19 | "for two years, on purpose" | Fair |
| 10 | D12 | "demo" as in an unfinished prototype | Fair |
| all | D6 | no "centaur" in any text | Fair |
| all | D18 | no percentage figure in any text | Fair |
| 02 | D25 | "Agents optimize for plausibility" (Claude 1, OpenAI 0) | Split. Plausibility, speed and blame are in different sections of the text. Strict 0 is defensible. |

Verdict on the judges: no score of 1 is wrong. Three are lenient (text-09 D3, text-01 D21, text-08 D7), and the Claude judge's D17 calls are loose. No score of 0 is clearly wrong. Two are debatable (text-03 D2, text-06 D3), and one is close (text-02 D22). Leniency raises the counts. So the "one or two" figure does not depend on harsh judging.

## Hostile reading

A careful, hostile reader with this folder could attack the following. The most precise true wording follows each point.

1. **The count of nine.** The session log shows that jMolecules was the agent's research. Use "Eight start in my own messages. The other five came in through the agent."
2. **The counting rule was chosen after the run.** The protocol names one judge. With either judge, the models found 3.5 elements on average without the thesis. Use "fewer than two on average when both judges had to agree". Or state both numbers, and say that the second judge and the stricter rule were added after the texts existed but before any score was read. Note: this audit cannot confirm "before any score was read". No timestamp separates the rule from the scores (`scores.json` computes both rules at 20:20:21).
3. **"No access to me."** The OpenAI runs carried his global agent instructions, his skill list and a persona prompt, and could read his disk. Use "no tool, no file read, no web, no memory of our conversations. Their logs show it."
4. **The judges are not independent of the parties.** The OpenAI judge (gpt-6.2-sol) also wrote three of the twelve texts. The Claude judge is from the same vendor as the models that drafted the manifesto and wrote the rubric. It also ran with this workspace's instructions and memory loaded, though it read no file outside the judging folder. Use "two judges from two vendors, blind to which model and prompt wrote each text". Also note that P2 texts reveal their prompt by their content.
5. **"Rebuilt."** The prompt contained the four ideas. Use "carried the core into its text".
6. **"Elements that make my manifesto mine."** The agent wrote the list, and three items proved common. Use "25 elements we listed in advance as distinctive".
7. **"93 percent."** Most agreement is on joint absences. Add "(Cohen's kappa 0.81)", or say "they agreed on 93 percent of 360 calls, and on 76 percent of the calls where either one saw an element".
8. **"One paragraph."** Use "two short paragraphs".
9. **"I traced."** Use "my agent traced".
10. **"Without my decision."** Use "without my approval", as in correction 8.
11. **"Thirteen … in none."** This holds by both judges. One call (text-02, D22) is close enough that a reader could argue for twelve. The claim stands as "according to both judges".
12. **TRACE.md's own gaps.** The audio transcript is not lost: it is in the Claude session log, so D8 and D11 can be primary. TRACE.md also says jMolecules was first mentioned in #949. That is wrong.

## Gaps and confidence

- High confidence: the numbers, the commit order, the absence of tool use, the D16 origin and the transcript passages. Each was read from the raw files.
- Medium confidence: the fairness calls on judges. They are my reading of the rubric. Another reader could move the borderline cases.
- Not checked: the DeepSeek runs' system prompt; which model wrote drafts 2 and 3; whether the author edited the Slack reply before sending it (the pasted #949 text matches the curator's file).
- New questions, not investigated: should RESULTS.md and TRACE.md be corrected for D16 and the transcript? Should the generation be rerun with Codex's global instructions and plugins switched off (`AGENTS.md` and Ponytail) as a control?
