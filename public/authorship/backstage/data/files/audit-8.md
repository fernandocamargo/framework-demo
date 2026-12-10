# Audit 8: final pre-publication read of the essay and the experiment report

Audited on 2026-12-09. Stance: a hostile, careful reviewer. Scope: the two built pages as they stand in the demo worktree, read from start to end, with figure captions, text alternatives, credits and share metadata:

- `framework-demo-authorship/public/authorship/index.html` (the essay)
- `framework-demo-authorship/public/authorship/experiment/index.html` (the report, working tree)

No earlier audit read the final essay as a whole. Audits 1 to 6 each read part of drafts 3, 5, 7, 13, 15 and 17. After audit 6, the agent's section was rewritten, and the title, the credit line, the first sentence, the model names, the judges' sentence and "Those were writers like me" were added. This audit covers all of it.

No file was changed except this one. Nobody was contacted. No sign-in. No page blocked me (LinkedIn answered HTTP 999 to the script, a bot block; not bypassed, not needed).

## Evidence opened in this session

- Both built pages, parsed to text with every `aria-label`, figure text, live-region text and `<meta>` tag; both `og.png` images, viewed.
- `article.md` and `experiment-report.md`, word-diffed against the built pages: the essay matches `article.md`, the report matches `experiment-report.md` (punctuation tokens only).
- `experiment-public/` and `public/authorship/experiment/data/`: identical (`diff -r`).
- Recomputed from `blind-key.json` and the two judge files: agreement, kappa, all condition means, the either/both counts per element, the 188 quotes (exact substrings, no normalisation, 0 missing), and all 720 cells of both figure grids (essay Fig. 3 and report Fig. 2: 0 mismatches).
- Run start times decoded from the published Codex thread IDs (UUIDv7) and the DeepSeek timestamps; the commit time from `git show 23c29abc`.
- The first Codex run's session file (`~/.codex/sessions/2026/12/09/rollout-2026-12-09T20-06-51-…`, read only), to count the injected skills.
- The owner log entries #1146 to #1218 (journalist, tone, title, release).
- Every one of the 74 external links, fetched (HTTP status and final URL), and the source text of every quotation listed below.
- The site build script (`research/article-harness-2026-12-08/site/build.mjs`) and `meta.json`, for the publication date. The CI workflow of the demo, for when Pages deploys.
- audit-1.md to audit-7.md and the dossiers, for what was already checked.

## Totals

**2 BLOCKER, 14 FIX, 31 NOTE.**

Every number in both pages is right: 334 of 360 (92.8 percent, kappa 0.8128), 76 percent (81 of 107), 1.25 / 2.25 / 6.0, 4.0 / 4.5 / 2.25, 1.75 / 3.5 / 2.5 / 2.75, 38 and 56 matches, 13 never found, 188 quotes, D14 in 10 texts (both judges), 20:06:42 and 20:06:51, 4,000 and 2,200 words. The model names agree across the essay, the report, both figures, the data and `run.sh`. The problems are in wording: claims that say more than the record, two sentences that contradict other paragraphs, and two release steps that are not done.

## BLOCKER

**B1. Both pages show a placeholder instead of the publication date.** The "Published" field and the "Revisions" entry of both pages read `date and time: set at release` (a `<mark class="verify">`). `meta.json` has `"published": null` for `authorship` and `authorship/experiment`. The build stops on this only when `RELEASE` is set (`build.mjs:162-165`), so the current files are not a release build.
- Fix: set both timestamps with a time zone in `meta.json`, rebuild with `RELEASE`, and check that no `class="verify"` is left in either page.

**B2. The committed report still holds the four statements that audit 7 found wrong.** `git show HEAD:public/authorship/experiment/index.html` (commit `568dc359`) still has "published unchanged", "Six independent audits … Two of them bear on this page" and "The other four audits". The corrections, and the `run.sh` fix (lower-case `p0` to `p2`), exist only as uncommitted changes in the worktree. A push of `HEAD` publishes the wrong page.
- Fix: commit both files before the release. Warning: in this worktree, `git config user.email` resolves to the employer address (from `~/.gitconfig`). Every earlier commit on this branch, and all 190 on `origin/main`, use the personal address. Commit with the personal identity, or the employer address goes into the public history.

## FIX

**F1. The agent's section gives the author all thirteen elements, against the trace two sections earlier.** "The direction, the doubt, the thirteen elements and the decision to sign are his." The essay itself says "The other five came in through the agent", and the report lists three of them as "The agent's proposals" (the centaur, the public demo, the 84.7 percent figure). Audit 6 rated the sentence NOT CHECKABLE; audit 2's trace contradicts it. This is the sentence a hostile reader of an essay on authorship quotes first.
- Precise wording: "The direction, the doubt, the choice to keep the thirteen elements, and the decision to sign are his."

**F2. The Flusser paragraph repeats the same overclaim, and "without me" understates the result.** "Without me, no model reached my thirteen elements. With my thesis, every one of them carried it." The thirteen are, by definition, the elements no text reached under any prompt, with the thesis too (audit 4, 2.4). "My" includes the agent's three proposals.
- Precise wording: "No model reached the thirteen elements, with my thesis or without it. With my thesis, every one of them carried its core."

**F3. The essay attributes a view to the reply that the reply does not state.** "The reply, and the idea behind it that anything an AI touched is slop with no coherence, did something useful". The reply's only sentence is the title (#1146). "With no coherence" is the author's reading (#1169: "que talvez não tenha coerência"). This describes the journalist's views beyond the title, and he could say "I never said that".
- Precise wording: "The reply, and the idea that anything an AI touched is slop, did something useful: it made me think." Or simply: "The reply did something useful: it made me think."

**F4. Three sentences can read as a reply aimed at the journalist.** With the title quoting him, these read as addressed to him:
- "I respect the choice to decline the debate." He declined to receive an email; "decline the debate" characterises him. Use: "I respect that choice."
- The closing: "People choose whom they talk to and what about, and I have nothing left but acceptance. But the question deserves a human debate, not a filter." "Nothing left but acceptance" sounds wounded, and "not a filter" points back at the one person who filtered the pitch. Use: "Not everyone has to accept this, and that is fine. People choose whom they talk to and what about. The question still deserves a human debate."
- The words are the author's own (#1152, #1169), so the choice is his. This audit only reports how they read.

**F5. "each score came with a quote" is false.** The judges gave 720 scores (2 × 12 × 30). Only the 188 "present" scores carry a quote. The 532 "absent" scores have none.
- Precise wording: "and each element they found came with a quote."

**F6. The essay says each model wrote one manifesto and got one prompt.** "Four models … each wrote a manifesto without me … They got one of three prompts". A reader then meets "the twelve texts" with no way to get 12 from 4. Each model wrote three texts, one per prompt.
- Precise wording: "… each wrote three manifestos without me, one for each of three prompts: the topic alone; …"

**F7. "What actually happened" contradicts itself and a later paragraph.**
- "The agent brought sentences, and some history I would never have been able to connect on my own" is followed by "I could have done the same with an editing tool that tells me a paragraph is redundant." An editing tool does not bring history.
- "Had we gone around it a thousand times by hand, we would have ended in the same place" is contradicted two sections later: "The model is not deterministic, and neither am I", and a thousand developers "would get a thousand different documents".
- Precise wording: "For the sentences, I could have run the same loop with an editing tool that tells me a paragraph is redundant. The agent only runs that loop faster. … Had we gone around it a thousand times by hand, we would have ended somewhere close, much later."

**F8. "It is not my ghostwriter. It sharpens my words, and they are still mine."** The same essay says "The agent brought sentences … I kept its sentences when they nailed what I felt, and from the very beginning, a lot of them did", and the agent's section claims "the fluency". A hostile reader calls this ghostwriting with a disclaimer. The defensible distinction is disclosure and the author's decision, not who typed.
- Precise wording: "It is not a hidden ghostwriter. It drafts from my words, I keep only the sentences I can defend, and I say so."

**F9. The report says the essay lists what the runs could see. It does not.** Report, "The audits": "the essay now lists what the runs could and could not see." The essay lists only what they could not ("no tool, no file read, no web, no memory of our conversations"). It does not say that the nine OpenAI runs received the author's global instructions file, his skills list and a persona plugin, with read access to the disk. Audit 2's correction 3 chose that short wording on purpose.
- Fix one side. Report: "and the essay now says what the runs did not do; this page lists what they received." Or essay, after "Their logs show it.": "(Codex did give the OpenAI runs my global settings; the report lists them.)"

**F10. "his 73 installed skills" is wrong.** The 73-entry list in the first Codex run's context holds 59 skills and 14 connectors and tools (`mcp__codex_apps__gmail`, `google_drive`, `github`, `node_repl` and others). The connectors came with one-line descriptions too, not names only. Some of the 59 skills ship with Codex plugins (documents, pdf, presentations, visualize, plugin-management).
- Precise wording: "a list of 73 skills and connectors available to his account, each with a one-line description (some on related topics, such as agent-assisted coding)", and drop "the names of his connectors".

**F11. "which had no view of the agent's reasoning" overstates the audits' independence.** Audits 2 and 7 read the workspace's session log (`b10f64ec….jsonl`), which holds the curator's messages and tool calls. Every audit ran inside the workspace, with its instructions and memory loaded, from a brief the curator wrote. Audit 7 already asked to drop "independent" for this reason.
- Precise wording: "The agent dispatched each one to a separate agent, which worked from a written brief, in its own context, and opened the sources itself."

**F12. A quotation in the report is not word for word.** "(text-02, D22, "a well-read junior engineer")". The text (`outputs/p0-deepseek-v4.1-flash.md:19`) reads "a fast, well-read junior engineer". On a page that says all 188 quotes were found word for word, this one is not.
- Fix: quote "a fast, well-read junior engineer".

**F13. The report's trace figure speaks in the author's first person.** Report Fig. 3 labels the groups "My words", "My idea, the agent's phrase" and "Research I asked for", in the SVG and in its text alternative. The page says it was "Written by the agent" and the text beside the figure says "The author's words (7)", "His idea", "Research he asked for". Audit 7 noted this as an aside; it is not fixed. (In the essay, the same figure is correct, because the essay is in the author's voice.)
- Fix: in the report's copy, "The author's words", "His idea, the agent's phrase", "Research he asked for".

**F14. The first image is due to change (#1218), and the change needs its own check.** The owner asked, after this release started, for the first image to be a browser showing an email client with the title readable, not the ship. The built page still has the ship as Fig. 1, and the share card and `og:image:alt` describe the galley. If the new image goes in:
- It must not show a sender name, an address, an avatar or a time. Any of these describes the journalist beyond the title.
- Its text alternative, the `og.png` and `og:image:alt` / `twitter:image:alt` must change with it, and be read again.

## NOTE

Links and release

- **N1.** The three GitHub folder links (`tree/main/public/authorship/experiment/data`, `…/prompts`, `…/outputs`) answer 404 today: `origin/main` has no `public/authorship`. Pages deploys only from `main` (`ci.yml:81`, `:198`), so the links and the page go live together. Open them once after the deploy.
- **N2.** All other 70 external links answer HTTP 200. Redirects are harmless (archive.org mirrors, DOI resolvers, The Register's new canonical URL, `harunfarocki.de/` → `home.html`). LinkedIn gives 999 to scripts (bot block). Internal links and anchors (`../manifesto/#the-goofy-way`, `../explainer/#models`, `experiment/`, `data/…`) all resolve.

Numbers and wording that a hostile reader can push on

- **N3.** "three or four when one judge was enough": the mean is 3.5. Precise: "three and a half".
- **N4.** "ten of the twelve texts, without me" (essay) and "10 of the 12 texts" (report): this is the both-judges count. With either judge it is 11. Three of the ten were P2 texts, which had his thesis (the thesis does not contain D14, so "without me" holds for the point itself). Precise: "in seven of the eight texts that had nothing from me, and in ten of the twelve in all, by both judges."
- **N5.** "With my thesis, every one of them carried the core … The idea travels." The P2 prompt held D1, D2, D4 and D5 almost word for word (audit 2, correction 4). A hostile reader calls it an echo. The essay is safe because it says "carried", not "rebuilt"; the report could say once that the four ideas were in the prompt.
- **N6.** The essay calls the judging "blind" and does not say that gpt-6.2-sol judged three texts it wrote, or that a P2 text shows its prompt by its content. The report says both.
- **N7.** "Before any text existed": smoke tests ("Reply with exactly: ok") ran before the commit (audit 2, C7). True of manifesto text only.
- **N8.** "a list of 25 elements we took as distinctive": the agent wrote it, and the author did not review it (report, "The rubric").
- **N9.** "Their logs show it": the published logs show no tool call. They cannot show what the system prompt held, and the DeepSeek system prompt was not inspected.
- **N10.** "and committed them" (essay): to a local repository. The commit time cannot be checked; the run times can. The report says so.
- **N11.** Agent section: "Without the author, 'likely' was the most typical voice of the debate. That is what the experiment showed." The experiment counted elements; it did not measure typicality. Precise: "That is what the experiment suggests."
- **N12.** Copilot: "most of them were code that appears in hundreds of files". The source: "Most (35 cases) appear more than a hundred times", and "none appear in less than 10 different files". Precise: "most of them appear more than a hundred times in the training code".
- **N13.** WIRED: "does not publish stories with text generated or edited by AI". Its policy has one exception: "except when the fact that it's AI-generated is the whole point of the story". Acceptable as a summary.
- **N14.** "AI did not create the hunger for credit": both examples are rewards (curl's bounty money, Hacktoberfest's T-shirt), not credit (audit 5, 2.10).
- **N15.** "In its words, 'human accountability is non-transferable'": "its" follows the Springer Nature link, but the phrase is on Nature's AI policy page (verified there). Precise: "In Nature's words, …".
- **N16.** Darcy Ribeiro: the paraphrase is verified only in the curator's dossier (`dossier-tools.md` 9b, *O povo brasileiro*, 1995, p. 72), not by an audit, and the linked page (pt.wikipedia, the book) does not support it. Darcy writes about the colonial, religious ideology of conversion. Consider "(1995, p. 72)" in the text.
- **N17.** Farocki: "put the same scene, unchanged, into *Inextinguishable Fire*". "Unchanged" rests on Pantenburg (*Grey Room* 79, p. 82, per audit 4), which the essay does not link. The verse matches Fendt's translation word for word (checked on greyroom.org).

The report

- **N18.** "three generic themes dropped: taste, AI as a tool, and accountability". True under the both-judges rule. Under either judge, G4 (AI as a tool) is in all four P2 texts, and G5 stays in one P2 text under both rules. Say "under the both-judges rule" and "mostly dropped".
- **N19.** The report never scores its committed prediction. P0 and P1 held (no D8, D19 or D20). The P2 bullet ("the historical, personal and political elements stay rare", D6 to D25 in the protocol) failed for D13 (4 of 4 P2 texts) and D14 (3 of 4). "What went against us" covers this in substance; one line would close it.
- **N20.** Report Fig. 1 says "13 elements never written", and its text alternative says "thirteen elements that no text contained". The measure is "never found by either judge", and the report itself names a close call (text-02, D22). Use "never found".
- **N21.** "each declared on its first line": in `run.sh` the note is on line 2, after the shebang. `readme.md` says "at its top". Use that.
- **N22.** P1 is "a dissatisfied developer" in the method, "A frustrated senior frontend developer in Berlin" in Fig. 2 and in the essay. The prompt says "unhappy". Harmless, but one name would be cleaner.
- **N23.** "Every partly right claim was reworded" is still not checked in full (56 PARTLY verdicts). My spot checks pass: audit 1 rows 12, 14, 16, 21, 28, 36; audit 3 rows 5, 10, 15; audit 4 rows 1.4, 2.2, 3.7, 3.11, 3.13, 4.2; audit 5 rows 1.6, 1.7, 1.10, 2.4; audit 6 corrections 1 to 10.
- **N24.** "The audits" ends with the seventh audit. After this one, add an eighth item: it read the final essay as a whole, including the parts written after audit 6.
- **N25.** "a reply to a colleague at work" is the only workplace detail on either page (audit 7). "a reply that the agent drafted and he sent" carries the same evidence.
- **N26.** "To rerun it": a Codex rerun gets the rerunner's own global setup, and the named models and the free tier may not stay available. One clause would say so.

Credits, figures and share metadata

- **N27.** The credits list Shiki ("The colours of the code listings") and Catppuccin ("The Mocha palette behind those colours"). Neither page has a code listing (no `class="listing"`, no `<pre>`). Drop them from these two pages, or say "on the manifesto".
- **N28.** The link text "a frame-by-frame study of Jesper Landberg's portfolio" goes to Jesper Landberg's own introduction post on X (26 August 2026, a video reel). The study is the author's; the link is the material it studied. Consider "a frame-by-frame study of [Jesper Landberg's portfolio]" with the link on the last three words.
- **N29.** Credits: "The data figure reads the experiment's own files." The essay has two data figures. Fig. 4 (the trace) reads the private trace, not the experiment's files.
- **N30.** The essay's share card shows "Fernando Camargo" and the title, without the running title "Intellectual Dysmorphia"; the report's card shows it. Cosmetic.
- **N31.** The title quotes a private email (the owner's decision, #1157 and #1208). It changes "Hi Fernando -" to "Hi Fernando." and is otherwise exact. The essay quotes the whole worker monologue of Fendt's translation, credited, with commentary: low risk. Neither page names or describes the journalist beyond the title, except F3 and F4. No "the journalist", "the journalist" or "journalist" string is in either page, its scripts, its comments or its share metadata.

## Consistency between the essay, the report and the figures

| Item | Essay | Report | Figures | Data | Result |
|---|---|---|---|---|---|
| Agreement | 93 percent | 334 of 360, 92.8 percent, kappa 0.81 | Report Fig. 1: 92.8% | 0.9278, kappa 0.8128 | Consistent |
| Mean, P0 and P1 | fewer than two (both), three or four (either) | 1.75 / 3.5 / 2.5 / 2.75 | — | same | Consistent (N3) |
| Never found | 13, "by either judge" | 13, list of 13 | 13 striped headings; "never written" in report Fig. 1 | D6, D8, D9, D11, D12, D15, D16, D18, D19, D20, D22, D23, D24 | Consistent (N20) |
| Trace | eight and five | 7 + 1 + 2 + 3 | 7 / 1 / 2 / 3, "All thirteen approved" | private log | Consistent. The agent's section and the Flusser paragraph contradict it (F1, F2) |
| D14 | ten of twelve | 10 of 12 | grid: 10 full, 1 half | both 10, either 11 | Consistent (N4) |
| Matches | — | — | 38 both, 56 either | 38, 56 | Consistent |
| Models | four, named | four, named | four rows per prompt | `run.sh`, file names | Consistent |
| Prompts | one of three per model | one text per model per prompt | 3 × 4 | 12 outputs | Essay wrong (F6) |
| Quotes | each score came with a quote | 188 word for word | — | 188 present scores, 532 absent with no quote | Essay wrong (F5); report quote F12 |
| What runs saw | no tool, file, web, memory | global file, skills, connectors, persona, disk read | — | session file | Report misdescribes the essay (F9); 73 count (F10) |
| Dates | manifesto first article | published 8 Dec; voice note 8 Dec; commit 9 Dec 20:06:42 | — | git, UUIDv7 | Consistent |
| Length | About 4,000 words | About 2,200 words | — | 3,967 and 2,169 | Consistent |
| Publication date | placeholder | placeholder | — | `meta.json` null | B1 |

## Links

All 74 external links were fetched. 70 answer HTTP 200 and support the words that carry them. 3 answer 404 until `main` deploys (N1). LinkedIn answers 999 to scripts (N2). Quotations checked against the fetched source text in this session:

| Words in the page | Source | Result |
|---|---|---|
| "the show of wisdom without the reality" | Gutenberg, *Phaedrus* | Exact |
| "the refuge of every would-be painter" | archive.org, *The Mirror of Art* | Exact ("the photographic industry was the refuge of every would-be painter") |
| "our writing tools are also working on our thoughts" | Cyborgology (Kittler's English) | Exact |
| "Original, by my hand" | archive.org, Sainsbury 1859 | Exact |
| prompts like "instructions to a commissioned artist"; Burrow-Giles cited | Copyright Office guidance | Exact; cited |
| "perceptible"; Burrow-Giles cited | Copyright Office Part 2 report | Both present |
| "unacknowledged copying or an attempt to misattribute original authorship" | Nature, plagiarism | Exact |
| "human accountability is non-transferable"; polishing language | Nature, AI policy | Both present (N15) |
| "writing is as much a craft as code and design" | CSS-Tricks | Exact (capital W in source) |
| deletes AI-written pitches | MIT Technology Review | "AI-written pitches will be deleted automatically" |
| no text generated or edited by AI | WIRED | Present, with one exception (N13) |
| all articles written by humans | IEEE Spectrum | "reported, written, edited, and fact-checked by humans" |
| position papers need peer review | arXiv blog | Present |
| fewer than one in twenty real | curl | "Not even one in twenty was real" |
| "The cost to create has dropped but the cost to review has not." | GitHub blog | Exact |
| punctuation added to a README | The Register | Present |
| reviewed and can explain | Willison, vibe coding | Present |
| 41 of 453,780; hundreds of files | GitHub blog | 41 exact; "more than a hundred times" (N12) |
| the worker verse | *Grey Room* 79 | Exact, word for word |
| play against the program | Levi Strauss, Flusser Studies | "Freedom is playing against the camera" |
| napalm | harunfarocki.de, film page | Present |
| 87 percent | Cambridge | "(87% extremely negative)" |
| 293 writers | PMC11244532 | Present |
| no consistent penalty | NN/g; *Frontiers in AI* 2026 | Present in both |
| Lish: over half cut, ten titles, fourteen endings, eight kept | NYRB | Present |
| *Beginners* in *Collected Stories* | Penguin Random House | Present |
| Theseus's ship, old timbers, sound ones | Perseus, Plutarch | Present ("Crete" is implied by context, not in the section) |
| watermark, key, low-stakes choices | Anthropic news | Present |
| "rabbit"; "the opposite of small" in three languages | transformer-circuits.pub | Present |

Claims whose source is a JavaScript page or a PDF that audits 1 and 4 read (nietzschesource.org letters 202 and 212, the Stanford PDF numbers 61 and 98 percent, the Stack Overflow sum 78.5) were not reread; they did not change after those audits.

## Hostile reading: the most precise true wording

1. "Five of your thirteen came from your agent, and you call them yours." → F1, F2.
2. "You put words in the journalist's mouth." → F3.
3. "This is a reply to him, dressed as an essay." → F4, and the title is the author's choice.
4. "You say each score had a quote; 532 had none." → F5.
5. "Four models, one manifesto each, twelve texts?" → F6.
6. "An editing tool does not bring you history." / "Deterministic or not?" → F7.
7. "It wrote your sentences. That is ghostwriting." → F8.
8. "The report says the essay discloses the Codex setup. It does not." → F9.
9. "73 skills? I count 59." → F10.
10. "Separate agents in the same workspace, reading your session log." → F11.
11. "Your verbatim quote is not verbatim." → F12.
12. "The thesis carried because you pasted it into the prompt." → N5: say it once.
13. "You chose the both-judges rule after reading one judge's totals." → The report already discloses it and gives both numbers. Keep both numbers wherever the headline appears (the essay does).

## Privacy

- Neither page holds a colleague's name, the employer's name, a private log number (L-…), a local path, or an email address other than the published contact (`[email]`). The public data holds none either (scan of `public/authorship/`: the only "Slack" hits are inside two DeepSeek texts).
- The essay and the report do not name or describe the journalist, except as in F3 and F4.
- Risk outside the pages: the next commit in the demo worktree would carry the employer email by default (B2).

## Gaps and confidence

- High confidence: every recomputed number, the 720 grid cells, the 188 quotes, the run times, the 59 + 14 split (one session file; the other eight runs were not opened, but audit 2 says all nine got the same setup), the link statuses, the source quotations in the table, and the state of the committed versus working-tree report.
- Not reread: nietzschesource.org (JavaScript), the Stanford PDF, the Copyright Office report beyond the two terms, the Darcy Ribeiro book page (N16), and all 56 earlier PARTLY rewordings (N23).
- Judgement, not fact: F4 (tone), F7 and F8 (internal logic). They rest on the text as written; the author decides.
- New questions, not investigated: should the essay give one sentence on what the Codex runs received (F9)? Should the owner see the release-date and identity steps (B1, B2) before the push?
