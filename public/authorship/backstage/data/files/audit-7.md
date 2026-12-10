# Audit 7: the experiment report against its raw data

Audited on 2026-12-09. Scope: `experiment-report.md` (103 lines), the public data in `experiment-public/`, and the two GitHub folder links. Stance: a hostile, careful reviewer.

Evidence opened in this session:
- `experiment/`: PROTOCOL.md, RUBRIC.md, BRIEF.md, TRACE.md, RESULTS.md, run.sh, blind-key.json, judge-openai.json, judge-claude.json, scores.json, the 12 outputs, the 12 event logs and the 12 `.err` files.
- `experiment-public/`: every file, compared byte by byte with its original.
- Git: commits `23c29abc`, `50e70b1c`, `ba7ae8ee`, `d38edd62`, `b0848491`. The repository has no remote.
- The Codex session files of the nine OpenAI runs (`~/.codex/sessions/2026/12/09/`), read only.
- The Claude session log of this workspace (`b10f64ec-….jsonl`), entries from 2026-12-09T19:16Z to 19:21Z, read only.
- The owner log (`fundamentals/appendix/c-owner-log.md`), for the quoted words.
- audit-1.md to audit-6.md, and article.md for the corrections.
- The demo worktree `framework-demo-authorship` (branch `authorship`, commit `568dc359`), for the link paths. No network request was made.

Recompute script: `[a temporary folder]`. It runs on `experiment/` and on `experiment-public/` and gives the same output on both.

No file was changed except this one.

## Totals

88 claims: **65 VERIFIED, 17 PARTLY, 4 WRONG, 2 NOT CHECKABLE.**

Every number from the scoring is right. The errors are in the method's timeline, in the summary of the audits, and in two sentences that contradict the page's own data section.

## Corrections, most severe first

1. **WRONG (C61): "the rule that an element counts only when both judges agree [was] added after generation, before unblinding."** The record does not show the rule before unblinding. The session log shows this order (UTC):
   - 19:16:57: the agent shuffles the texts and writes the blind key. The agent holds the key from this point.
   - 19:17:05 to 19:17:11: the brief is written and the two judges start. The agent's message to the author names two judges "to report how often the judges agree". It names no counting rule.
   - 19:19:43: the agent reads the OpenAI judge's total per shuffled text.
   - 19:19:44: "I'm waiting for the Claude judge before unblinding".
   - 19:20:21: one script reads the key, unblinds, and prints the "both" and "either" counts side by side. This is the first record of the rule.
   - 19:20:55: RESULTS.md takes "both" as the headline.

   Audit 2 already said that it could not confirm "before any score was read". The report now asserts it.
   - Correct wording: "The protocol named one judge. The second judge and the judge brief were added after generation, before any score existed. The rule that an element counts only when both judges agree first appears in the script that unblinded the scores. That script printed both rules side by side. So we give both: without the thesis, 1.75 elements with both judges, 3.5 with either …"

2. **WRONG (C78): "The two errors, both corrected: the trace had counted jMolecules as the author's words (eight, not nine); and 'no access to me' was too broad."** Audit 2's two WRONG verdicts are C17 ("Nine start in my own messages") and C18 ("The other four came in through the agent"). Both come from the same jMolecules mistake. Audit 2 rated "no access to me" (C5) PARTLY, not WRONG.
   - Correct wording: "The two errors were one mistake, counted twice: the trace had counted jMolecules as the author's words, so 'nine' and 'four' became eight and five. Both are corrected. The audit also found 'no access to me' too broad, given what Codex injected. That claim was reworded."

3. **WRONG (C10): "The files themselves are published unchanged at the end of this page."** Of the committed files, only the prompts are unchanged. The published `protocol.md` drops the log numbers, `rubric.md` replaces a path, and `run.sh` replaces two temporary paths. The page's own data section (line 97) says so. A reader who diffs the files finds the contradiction on the same page.
   - Correct wording: "The files are published at the end of this page. Three of them have small changes for privacy, and each changed file says so at its top."

4. **WRONG (C75): "Two of them bear on this page" … "The other four audits".** Six audits exist. The page names one that bears on it (audit 2) and lists the topics of the five others: audit 1 (history, law), audit 3 (plagiarism, universities, studies), audit 4 (philosophy), audit 5 (open-source sources), audit 6 (the agent's section). Six minus one is five, not four.
   - Correct wording: "Six audits checked the essay. One of them, the experiment audit, bears on this page. … The other five audits checked …"

5. **PARTLY (C3): "with no access to the author, his conversations or his text".** This is the wording that audit 2 rated too broad (its correction 3). The nine Codex runs could read the whole disk, and that disk held his text and the logs of the conversations. The runs did not read a file.
   - Correct wording: "with no tool, no file read and no web search, so nothing from the author, his conversations or his text reached them, except the Codex setup described under Deviations".

6. **PARTLY (C63, C67): what the OpenAI runs received, and "they could only raise the counts".**
   - Codex gave the 73 skills and connectors with their one-line descriptions, not names only. Some descriptions are on the topic, for example "agent-assisted coding and code review" (`agent-code-quality`). His user name is in the skill file paths (12 times in one session file).
   - The OpenAI judge also ran through Codex. It is likely to have received the same global setup and persona. This audit did not open the judge's session file.
   - "Could only raise the counts" is an inference. The persona ("You are a lazy senior developer", "the smallest complete change") could also steer a text away from history and politics. Nobody tested this.
   - Correct wording: "… his global instructions file, the names and one-line descriptions of his installed skills and connectors, … Persona phrases show in three P0 texts. Under the either-judge rule they added D4 calls, which the both-judges rule removed. Whether the persona also kept elements out was not tested."

7. **PARTLY (C38): "The models wrote about the mechanism, not about human judgement in general."** G1 (human judgement) and G2 (craft) were found by both judges in all four P2 texts, as in all twelve texts. The drop with the thesis is in G3 (taste), G4 (a tool, not a replacement) and G5 (accountability).
   - Correct wording: "With the thesis, three of the generic themes (taste, AI as a tool, accountability) mostly dropped. Human judgement and craft stayed in every text."

8. **PARTLY (C7, C9): "The first model run started eight seconds later" and "A reader cannot check those times independently".** The commit is at 20:06:42. The first run's folder was created at 20:06:50 (8 s, from the session log; not public). Its Codex session started at 20:06:51.062 (9 s). A reader can see this second time: the published thread ID `01a25c33-8936-…` is a UUIDv7, and its first 48 bits encode 20:06:51.062 CET. The DeepSeek logs carry millisecond timestamps. So the run times are checkable. The commit time is not checkable.
   - Correct wording: "The first model run started about nine seconds later (its session began at 20:06:51). … A reader cannot check the commit time independently, because the commit is in a private repository. The run times are in the published event logs."

9. **PARTLY (C74): "Six independent audits checked the essay."** Each audit was an agent that the same curator dispatched from this workspace. Each audit checked a part of one draft: drafts 3, 5, 7, 13, 15 and 17. The published text is draft 20. No audit read draft 20 as a whole.
   - Correct wording: "Six audits, each by a separate agent, checked the essay's claims as it was drafted."

10. **PARTLY (C56): "The agent's proposals (3): … He chose to keep each one."** For the public demo as proof (D12), the log holds only his approval of the whole text (#971, audit 2 trace table). Line 74 of the report says this correctly, so the two lines disagree.
    - Correct wording: "He chose to keep the centaur and the figure. The demo as proof stayed with his approval of the whole text."

11. **PARTLY (C45): "an independent audit checked the trace and corrected it".** The correction is real. "Independent" is too strong for an agent that the same curator dispatched, in the same workspace.
    - Correct wording: "a separate audit agent checked the trace and corrected it".

12. **PARTLY (C15): the summary of P2.** The two paragraphs also say "code generation" and "software factories". These are the keywords of D3 and D15. A reader who compares the prompt with the results will see this. The point helps the report: D15 never appeared, although its keyword was in the prompt. D3 appeared once.
    - Correct wording: "… the codebase as the agent's harness, code generation, typed contracts, small fragments, humans who review business logic. The paragraphs name 'software factories' too."

13. **PARTLY (C87): "To rerun it, … pass each prompt file as the only input."** The published `run.sh` loops over `P0 P1 P2` and reads `prompts/P0.txt`. The published files are `prompts/p0.txt`. On a case-sensitive file system (Linux) the script finds no prompt. The script also does not write the DeepSeek `.md` files. Those were taken from the event logs afterwards (all 12 `.md` files equal the message in their logs). A rerun through Codex also gets the rerunner's own global setup.
    - Correct wording: add "The script uses the original upper-case names (P0 to P2). Rename the prompts or the loop before you run it."

14. **PARTLY (C1): "Every number on this page can be checked against the data at the end."** The scoring numbers can be checked. These cannot: the commit time, the trace counts (7, 1, 2, 3, from the private log), the 41 spot checks and the audit counts. Line 20 of the report itself says that the times cannot be checked.
    - Correct wording: "Every score on this page can be checked against the data at the end. The times, the trace and the audits rest on private files."

15. **PARTLY (C5): "the author's private repository".** The repository has no remote. It is a local git repository on the author's machine. A reader may think that a host such as GitHub holds a timestamp. No host does.
    - Correct wording: "committed them to the author's local, unpublished git repository".

16. **PARTLY (C47): "a thirteen-minute voice message of 8 December 2026, kept as a transcript".** The length (13 min 38 s) and the date are right (#954). The transcript is a Whisper transcript in Portuguese, inside the agent's session log. It is not in the repository and not in the public data.
    - Correct wording: "kept as a machine transcript in the agent's session log (not published)".

17. **PARTLY (C43): "It names neither the idea nor Doctorow."** The text does not use the term or Doctorow's name. But in context ("Now the job is review … My job is to read it and say yes") it does carry the human serving the machine. Audit 2 read it this way.
    - Correct wording: "It uses neither the term nor Doctorow's name. The idea is there only in context."

18. **PARTLY (C2, C8): wording of quoted material.**
    - "The question, in the author's words": his words were in Portuguese (#1162). The English is the curator's translation, changed to the third person. Use "in the author's words, translated".
    - "The prediction, as committed": the bullets paraphrase PROTOCOL.md ("P0 and P1 …"). They do not quote it. The substance matches. Use "The prediction, in substance:", or quote the two committed bullets.

## Deviations and limits from audit 2: what the report keeps

| Audit 2 finding | In the report? |
|---|---|
| One judge in the protocol; second judge, brief and both-rule added later | Kept, but with a timing that audit 2 could not confirm and the log does not support (correction 1) |
| Numbers under either judge and each judge alone | Kept (1.75, 3.5, 2.5, 2.75, all verified) |
| Codex injected AGENTS.md, skills, Ponytail, read access to the disk | Kept, simplified (correction 6) |
| Persona traces in three P0 texts | Kept |
| DeepSeek system prompt not inspected | Kept |
| gpt-6.2-sol judged texts it wrote | Kept |
| Claude judge from the drafter's vendor | Kept. "Its memory loaded" is reduced to "inside the author's workspace" |
| Rubric written by the agent, not reviewed | Kept |
| Spot checks: three lenient, two debatable, one close; thirteen could be twelve | Kept. The Claude judge's loose D17 calls are not mentioned (no effect on the both-judges counts) |
| No control run without Codex's instructions and plugins | Kept |
| "Before any score was read" not confirmable | **Dropped and replaced by an assertion** (correction 1) |
| The P2 texts reveal their prompt by their content, so the blind holds for names only | **Dropped** |
| The event logs do not name the DeepSeek model; only the command line does | **Dropped**. The published Codex logs do not name their models either. Only `run.sh` and the file names do |
| The prompt gave D1, D2, D4 and D5 almost word for word | Kept in spirit ("The thesis carried"), not stated |
| Smoke tests ("Reply with exactly: ok") ran before the commit | Not mentioned. Harmless, but "before any text was generated" is strictly true only of manifesto text |

Also dropped, from the protocol: the contamination assumption (the models' training cutoffs are not published; the manifesto went public on 2026-12-08).

## The claims

Line numbers refer to `experiment-report.md`.

| # | Line | Claim | Verdict | Evidence or correct wording |
|---|---|---|---|---|
| C1 | 5 | Every number can be checked against the data | PARTLY | Correction 14 |
| C2 | 9 | The question, in the author's words | PARTLY | Correction 18. #1162 (owner log line 7003, translation) |
| C3 | 11 | No access to the author, his conversations or his text | PARTLY | Correction 5 |
| C4 | 15 | Method, prompts, scoring list and prediction committed before any text | VERIFIED | `23c29abc` holds PROTOCOL.md (with the prediction), RUBRIC.md, the three prompts and run.sh. None changed after (byte-compared with `git show`) |
| C5 | 15 | In the author's private repository | PARTLY | Correction 15 |
| C6 | 15 | 9 December 2026, 20:06:42, Berlin time | VERIFIED | `git show 23c29abc`: author and committer 2026-12-09T20:06:42+01:00 (CET) |
| C7 | 15 | First run eight seconds later | PARTLY | Correction 8 |
| C8 | 17–18 | The prediction, as committed | PARTLY | Correction 18. Substance matches PROTOCOL.md lines 38–39 |
| C9 | 20 | A reader cannot check those times | PARTLY | Correction 8 |
| C10 | 20 | The files are published unchanged | WRONG | Correction 3 |
| C11 | 20 | They hold nothing private | VERIFIED | Scan of `experiment-public/`: no local path, no log number, no colleague, no employer. See "Privacy" |
| C12 | 24 | The rule at the end of each prompt | VERIFIED | `prompts/P0.txt` to `P2.txt`, word for word |
| C13 | 26 | P0 text | VERIFIED | `prompts/P0.txt` |
| C14 | 27 | P1 text | VERIFIED | `prompts/P1.txt` |
| C15 | 28 | P2: P1 plus two short paragraphs from the manifesto, in his words, on harness, contracts, fragments, review | PARTLY | Correction 12. The paragraphs are his LinkedIn comment, quoted at `draft-3.md:176–178` |
| C16 | 30 | Four models, two vendors; Codex read-only; OpenCode free tier | VERIFIED | `run.sh`. The Codex sessions name the three OpenAI models. The DeepSeek model is named only in the command line |
| C17 | 30 | Each run in its own empty folder | VERIFIED | `run.sh` (`mktemp -d` per run); the Codex environment context shows `exp-run-UZOL` as cwd |
| C18 | 30 | One text per model per prompt: twelve | VERIFIED | 12 outputs |
| C19 | 30 | Why Claude models did not write | VERIFIED | PROTOCOL.md line 28, written before the run. The reason itself was not re-checked |
| C20 | 32 | Each log holds one message, no command, file read or search | VERIFIED | Codex: thread.started, turn.started, one agent_message, turn.completed. OpenCode: step_start, one text, step_finish. Each `.md` equals its logged message |
| C21 | 32 | No run excluded | VERIFIED | 12 outputs, 12 in the blind key |
| C22 | 34 | 25 D elements tied to manifesto lines, 5 G themes | VERIFIED | RUBRIC.md |
| C23 | 36–40 | The glosses of D1 to D25 and G1 to G5 | VERIFIED | Match RUBRIC.md |
| C24 | 42 | Renamed text-01 to text-12, shuffled | VERIFIED | blind-key.json; session log 19:16:57Z (`random.seed(20261209)`) |
| C25 | 42 | Two judges, gpt-6.2-sol and a Claude model, 30 items, present or absent with a quote | VERIFIED | Both judge files: 12 texts × 30 IDs |
| C26 | 42 | A paraphrase counted, a loose resemblance did not | VERIFIED | BRIEF.md rule 4 |
| C27 | 42 | All 188 quotes found word for word | VERIFIED | 95 (OpenAI) + 93 (Claude) = 188. All 188 are exact substrings of their texts, with no normalisation. None is over 25 words |
| C28 | 49 | 334 of 360, 92.8 percent, kappa 0.81 | VERIFIED | Recomputed: 334/360 = 0.9278, kappa 0.8128 |
| C29 | 49 | Most agreement is on absences | VERIFIED | 253 joint zeros, 81 joint ones |
| C30 | 49 | 76 percent where either judge found an element | VERIFIED | 81 of 107 = 75.7% |
| C31 | 51 | P0: 1.25 D, 4.0 G | VERIFIED | Recomputed |
| C32 | 52 | P1: 2.25 D, 4.5 G | VERIFIED | Recomputed |
| C33 | 53 | P2: 6.0 D, 2.25 G | VERIFIED | Recomputed |
| C34 | 54 | D1, D2, D4, D5 in all four P2 texts | VERIFIED | Both judges, texts 05, 06, 07, 09 |
| C35 | 54 | D3 in one, never as an old technique | VERIFIED | Text-09 only. No P2 text calls code generation old. "We have spent decades" in text-07 is about validation and interfaces |
| C36 | 55 | Thirteen never found, by either judge; the list | VERIFIED | D6, D8, D9, D11, D12, D15, D16, D18, D19, D20, D22, D23, D24 |
| C37 | 57 | Generic themes dropped with the thesis | VERIFIED | Both judges 4.5 → 2.25 (P1 → P2). Either judge 4.75 → 3.5 |
| C38 | 57 | Not about human judgement in general | PARTLY | Correction 7 |
| C39 | 61 | D14 in 10 of 12 texts, under every prompt | VERIFIED | Both judges: P0 3, P1 4, P2 3. Either judge: 11 |
| C40 | 61 | D14 is the author's point | VERIFIED | #952 ("not mathematically doable"), per audit 2. Private |
| C41 | 62 | D13, D21, D14 recur without the author | VERIFIED | D13 in 3 P0/P1 texts, D21 in 3, D14 in 7 (both judges) |
| C42 | 63 | The single D7 hit is that phrase | VERIFIED | Text-08 (P1 DeepSeek), both judges, the only D7 call |
| C43 | 63 | It names neither the idea nor Doctorow | PARTLY | Correction 17 |
| C44 | 67 | The agent traced the thirteen through the log | VERIFIED | TRACE.md; #1166 |
| C45 | 67 | An independent audit checked and corrected the trace | PARTLY | Correction 11 |
| C46 | 69 | Seven in the author's words | VERIFIED | TRACE.md after audit 2: D8, D9, D11, D19, D20, D22, D24 |
| C47 | 69 | Grief from a 13-minute voice message of 8 December, kept as a transcript | PARTLY | Correction 16 |
| C48 | 69 | Class conflict quotes | VERIFIED | Owner log line 5896 (#952), line 5944 (#958) |
| C49 | 69 | Gold rush and mirror from the same voice message | VERIFIED | Audit 2, transcript segments 89–90 and 121 |
| C50 | 69 | "as I was the regent of a huge orchestra" | VERIFIED | Owner log line 5931 (#957) |
| C51 | 69 | "nanny a very smart kid coming from UNI" | VERIFIED | Owner log line 5869 (#949) |
| C52 | 69 | Eight years; Palantir | VERIFIED | Line 5896 (#952); lines 5944 (#958) and 6080 (#983) |
| C53 | 70 | D23: his idea, the agent's phrase, his choice; the quote | VERIFIED | Line 5896 (#952); `owner-questions.md:26`; #957 |
| C54 | 71 | Software Factories after his request | VERIFIED | Line 5871 (#949) |
| C55 | 71 | jMolecules came in through an agent-drafted reply he sent | VERIFIED | #912 (line 5647); `reply-colleague-2.slack.txt` names jMolecules; #949 (line 5877) holds the pasted reply |
| C56 | 72 | Three agent proposals; he chose to keep each one | PARTLY | Correction 10 |
| C57 | 74 | Eight start in his messages, five came through the agent | VERIFIED | Audit 2, corrected TRACE.md |
| C58 | 74 | His decision on most, whole-text approval for the rest | VERIFIED | Audit 2: 8 element decisions, D19 borderline, 4 whole-text |
| C59 | 78 | The protocol named one judge | VERIFIED | PROTOCOL.md line 34 |
| C60 | 78 | Second judge and brief added after generation, before unblinding | VERIFIED | Brief 19:17:05Z, judges 19:17:09–11Z, unblinding 19:20:21Z |
| C61 | 78 | The both-judges rule added before unblinding | WRONG | Correction 1 |
| C62 | 78 | 1.75 both, 3.5 either, 2.5 OpenAI, 2.75 Claude | VERIFIED | Recomputed (P0 and P1 pooled) |
| C63 | 79 | What Codex gave the nine OpenAI runs | PARTLY | Correction 6 |
| C64 | 79 | No run read a file | VERIFIED | Event logs; Codex sessions |
| C65 | 79 | None of this held the manifesto or the conversations | VERIFIED | Two session files scanned: no manifesto terms in what the model received (the "orchestra" hits are "orchestrator") |
| C66 | 79 | Persona phrases in three P0 texts | VERIFIED | "smallest" or "trivial edit" in P0 gpt-6.2-sol, gpt-6.1-sol, gpt-6-luna |
| C67 | 79 | They could only raise the counts | PARTLY | Correction 6 |
| C68 | 79 | DeepSeek system prompt not inspected | VERIFIED | Audit 2 |
| C69 | 80 | gpt-6.2-sol wrote three of the twelve texts | VERIFIED | blind-key.json |
| C70 | 80 | Claude judge: drafter's vendor, inside the author's workspace | VERIFIED | Audit 2 (it also had the workspace memory loaded) |
| C71 | 81 | Rubric not reviewed by the author | VERIFIED | Audit 2 (#1165 is "Run the experiment") |
| C72 | 82 | Sample limits | VERIFIED | PROTOCOL.md "Limits" |
| C73 | 83 | Not tested: the drafting model; the control run | VERIFIED | RESULTS.md; audit 2 |
| C74 | 87 | Six independent audits checked the essay | PARTLY | Correction 9 |
| C75 | 87, 91 | Two bear on this page; the other four | WRONG | Correction 4 |
| C76 | 89 | Audit 2 recomputed, read the logs, checked the commit times, spot-checked 41 | VERIFIED | Audit 2: 21 ones + 20 zeros |
| C77 | 89 | 26 claims: 12, 6, 2, 6 | VERIFIED | Audit 2 totals. Its six are "NOT CHECKABLE (opinions and rhetoric)", one of them a hedge |
| C78 | 89 | The two errors were jMolecules and "no access to me" | WRONG | Correction 2 |
| C79 | 89 | Both corrected | VERIFIED | `article.md` lines 29 and 33 carry audit 2's wordings |
| C80 | 90 | 41 spot checks: none clearly wrong, three lenient, two debatable, one close; thirteen would be twelve | VERIFIED | Audit 2 verdict, line 166. It also calls the Claude judge's D17 calls loose |
| C81 | 91 | Across all six, only those two claims were wrong | VERIFIED | WRONG counts: audit 1 0, audit 2 2, audit 3 0, audit 4 0, audit 5 0, audit 6 0. Audit 1 also had 1 NOT FOUND (an attribution placeholder, later sourced in `9ff12519`) |
| C82 | 91 | Every partly right claim was reworded | NOT CHECKABLE | 56 PARTLY verdicts across the six audits (9, 6, 4, 7, 6, 24). Spot checks in article.md pass: Kittler's wording, curl's "real vulnerability", "Many tools", "Several studies", "story ideas", USC, Aberdeen and Bristol, "perceptible", audit 2's eight wordings. Not all 56 were checked |
| C83 | 95 | Published as produced, except where noted | VERIFIED | Outputs, logs, prompts, key, judges, scores and brief are byte-identical to the originals |
| C84 | 97 | Protocol and rubric: log numbers and one local path removed | VERIFIED | Diffs match their first-line notes. The rubric's path is replaced by a description |
| C85 | 100 | run.sh: local paths made generic | VERIFIED | Two `mktemp` paths; the note is on line 2, after the shebang |
| C86 | 103 | How to rerun | PARTLY | Correction 13 |
| C87 | 97–99 | The eight relative links | VERIFIED | Under `data/` → `experiment-public/`: protocol.md, rubric.md, blind-key.json, brief.md, judge-openai.json, judge-claude.json, scores.json, run.sh all exist. On the site, `data/…` resolves to `/authorship/experiment/data/…`, which is `public/authorship/experiment/data/` in the demo. That folder is identical to `experiment-public/` (`diff -r`) |
| C88 | 97, 98, 101 | The GitHub folder links | NOT CHECKABLE | The paths `public/authorship/experiment/data`, `…/data/prompts` and `…/data/outputs` exist on the local `authorship` branch (`568dc359`). The local `origin/main` ref (`9b858641`) has no `public/authorship`, and no `authorship` branch is on the remote. Until the branch reaches `main`, the three links give 404. No network request was made to confirm |

## Public data against the originals

| Published | Original | Result |
|---|---|---|
| `protocol.md` | `PROTOCOL.md` | Differs only as declared: a note on line 1, title moved to line 3, "(#1162, #1165)" and "(#1149)" removed |
| `rubric.md` | `RUBRIC.md` | Differs only as declared: a note on line 1, the manifesto path replaced by "the manifesto's source text as it was on 9 December 2026" |
| `run.sh` | `run.sh` | Differs only as declared: the note in the line 2 comment, two `mktemp` paths now `${TMPDIR:-/tmp}` |
| `brief.md`, `blind-key.json`, `judge-*.json`, `scores.json` | same | Identical |
| `prompts/p0.txt` to `p2.txt` | `prompts/P0.txt` to `P2.txt` | Identical, lower-case names |
| `outputs/*.md`, `outputs/*.events.jsonl` (24) | same, upper-case `P` | Identical, lower-case names |
| `outputs/*.err` | (12 files) | Not published. They hold "Reading additional input from stdin..." or nothing, and one model-list timeout. Nothing is lost |
| `readme.md` | (new) | Correct. It also explains the case mismatch inside the key and judge files |

Small inconsistencies in the public data:
- `protocol.md` still refers to `RUBRIC.md` (upper case).
- `run.sh` uses `P0` to `P2` (correction 13).

## Privacy

The report shows:
- No colleague's name, no employer's name, no log number and no local path.
- "a reply to a colleague at work" (line 71) says that the author shares this work with a colleague at his employer. This is low risk, but it is the only workplace detail. "a reply that the agent drafted and he sent" carries the same evidence without it.

The public data shows:
- No colleague, no employer, no log number and no local path. The `fernandocamargo.github.io` URL in `readme.md` is the author's own public site.
- Opaque run identifiers: nine Codex thread IDs and three OpenCode session and message IDs (for example `ses_da3ca5315ffebHQREpANc1W8Yl`). They carry run times (useful, see correction 8) and nothing personal that this audit can see. This audit could not check whether an OpenCode session ID opens a shared session on OpenCode's service. If that matters, ask OpenCode's documentation, or replace the IDs and declare the change.
- Token counts per run (harmless).

The private material stays private:
- The Codex sessions hold the author's user name, his skill paths and his connectors (Gmail, Drive, Calendar, Contacts, Figma). None of this is in the public data.
- The world state of a session holds about 78 KB of approved command prefixes with his paths and an employer string. None of it is published. Keep the Codex session files out of any future data release.

Aside, outside this report's scope: the built page's figure "Where the thirteen came from" labels the groups in the first person ("My words", "Research I asked for"). The page itself is in the third person.

## Hostile reading

A careful, hostile reader with the public data and this report could attack the following. The precise true wording follows each point.

1. **"You chose the counting rule after you saw the results."** The log cannot rebut this (correction 1). Give both rules everywhere the headline number appears, and say when the rule first appears.
2. **"The page says the files are unchanged, then lists the changes."** Correction 3.
3. **"Your audit summary misstates your own audit."** Correction 2, and the four/five arithmetic in correction 4.
4. **"No access" again.** Correction 5.
5. **"I decoded the thread ID: it was nine seconds, not eight."** Correction 8.
6. **"Human judgement did not drop: it is in every text."** Correction 7.
7. **"The P2 prompt says 'software factories' and 'code generation'."** State it (correction 12). It strengthens the D15 result.
8. **"The judges were blind to file names, not to conditions."** A P2 text is easy to spot by its content. State it, as audit 2 did.
9. **"The published logs do not name any model."** Only `run.sh` and the file names do. State it, or publish the model line of each Codex session (the `turn_context.model` field) and the OpenCode command.
10. **"Independent" audits** that the same curator dispatched. Drop "independent" (corrections 9 and 11).
11. **"The script does not run."** Correction 13.

## Gaps and confidence

- High confidence: every recomputed number, the byte comparisons, the commit times, the run times from the logs, the audit counts, and the order of the judging steps in the session log.
- Medium confidence: correction 1 rests on the absence of an earlier record. A rule that the agent intended but did not write down cannot be excluded. The claim that a text says the rule came before unblinding still has no support.
- Not checked: the OpenAI judge's own Codex session file (if it got the same setup); all 56 PARTLY rewordings in the essay (only spot checks); the live GitHub links (no network); the OpenCode system prompt; whether an OpenCode session ID is public.
- New questions, not investigated: should the headline give the either-judge number beside the both-judges number? Should the public data include each run's model line from the Codex sessions, so that a reader can check which model wrote which text?
