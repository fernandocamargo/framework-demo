# Design review: the two manifesto pages

Reviewed 2026-12-08, from the frozen copy at `scratchpad/review-snapshot/public/`, served on port 5421.
Engines: Chromium, WebKit and Firefox (Playwright, the `framework-demo-manifesto` worktree). Widths: 1440 and 390, with spot checks at 1024, 1280 × 640 and 1920. Motion on and reduced.
Screenshots and contact sheets: `site/review/` (the `sheet-*.png` and `overview-*.png` files are the fastest to read).

## Verdict

**Not ready to publish. The page is ready; the figures are not.**

The typography, the grid, the paper stocks and the sticky contents are clearly a member of the explainer's family, and they hold in all three engines with no overflow and no console error. The long read is comfortable (67 characters a line at 1440, 43 at 390, ink on paper at 18:1).

The three isometric figures are below the bar the brief sets ("explain, not only decorate") and below the anatomy skill's bar:

- The hero figure shows the wrong thing at the two moments that matter: at first paint it says "0 of 10 changes wait", and after the switch to the centre it shows seven tokens bunched at the gauge while the readout says "no change waits".
- Fig. 4 does not show why a block fits or does not fit. The gauge reads as a closed door.
- All three move without end and have no pause control.
- Part counts are 49, 23 and 33 solids against the skill's minimums of 80, 40 and 40. The skill's audit, line check and 4× review were not run (the builder says so).

There are also three small faults that a reader sees immediately: two "set at release" flags, a "§ 3" link in the foot that points to another page's section, and the only pull statement breaking after an orphan "A".

Fix the nine "Must" items and the pages are publishable. The "Should" list is what takes them from correct to excellent.

## How to read the findings

- **Saw** = measured or visible in a screenshot. **Infer** = my judgement from what I saw.
- Places are selectors, figure ids or section ids. Both pages share the CSS and the script, so a finding applies to both pages unless it names one.

## Measurements

### Contrast (WCAG ratio, computed from the declared colours)

| Pair | Ratio | Note |
|---|---|---|
| Ink `#000` on the twelve stocks | 17.97 to 18.39 | Body text |
| Stock on ink (`.statement`, `h1 .centre`, pressed buttons, current contents item) | 17.97 or more | |
| `--dim #555` on the stocks (`.src`, `.issue dt`, `.dia .note`) | 6.38 to 6.53 | Passes AA at 12 px |
| `--removed-ink #cf222e` on the stocks / on white | 4.58 to 4.69 / 5.36 | Used only as a 2 to 2.5 px line: passes 3:1 |
| `--added-ink #1a7f37` on the stocks / on white | 4.35 to 4.45 / 5.08 | Line only: passes 3:1 |
| `--spot #ff5a00` on white / on the stocks | 3.13 / 2.68 to 2.74 | The hatch. On white it just passes 3:1; on paper it fails. Same as the explainer |
| `.iso-line` mid (62 %) / lo (42 %) / faint (26 %) on white | 6.19 / 3.03 / 1.88 | Faint lines carry texture only. Keep meaning off them |
| White tops against paper sides in the isometric figures | 1.14 to 1.17 | The only tone step in the drawings |
| Code text `#cdd6f4` / line numbers `#9399b2` on `#11111b` | 12.97 / 6.64 | |
| `.verify` ink on `#ffe14a` | 16.12 | |
| Code plate `#11111b` against the ink statement `#000` (they touch) | 1.12 | Two blacks with no edge |

### Type and layout

| Item | 1440 | 390 |
|---|---|---|
| `h1.display` | 58 / 62.6 px, 5 lines in a 413 px column | 32 / 34.6 px, 4 lines |
| Section title `h2.display` | 66 / 71.3 px | 32 / 34.6 px |
| Body `.body > .p` | 15 / 26 px, 67 characters a line | 14 / 24 px, 43 characters a line |
| Sources `.src` | 12 / 18 px | hidden below 900 px |
| Figure caption, readout, buttons | 14 / 22 px | 14 / 22 px |
| Page height, full page | 25,950 px for about 6,700 words | 32,800 px |
| Fig. 3 drawing | 927 × 366 px | 380 × 150 px |
| Fig. 4 drawing | 927 × 403 px | 380 × 165 px |
| Smallest target | range input, 16 px high | range input, 16 px high; all others 44 px or more |
| Contents | rail 264 px, `100dvh`, starts 42 px down at the top of the page | bar 44 px; menu 549 px of 844 px |

Sheets with no figure, no statement and no quote (full page, 1440): §1 to §3 (4,350 px in a row) and §8 to §10 (4,440 px in a row).

---

## Must

### M1. The hero figure contradicts its own readout (`#fig-loop`)

**Saw.**
- At first paint the tokens are evenly spaced and the readout says "Human in the loop: 0 of 10 changes wait at the hand gate." (`manifesto-chromium-1440-motion-top.png`, the first thing a reader sees). The queue needs about 6 s to form. The reduced-motion version starts from the formed queue ("8 of 10"), so only the moving version is wrong.
- After "In the centre", the released queue travels as one clump. At 4 s it sits against the hatched gauge (`sheet-loop-1440.png`, last frames). The picture says "the gauge makes a queue". The readout says "no change waits".
- In the loop the count flickers (7, 0, 8, 9 in my samples), because a token counts as waiting only in a frame where it is slowed. When the queue shuffles forward the count drops to 0.
- "1 of 10 changes wait" is wrong grammar.

**Change.**
- Start `state` from the settled state that `settle()` already computes, so the first frame shows the queue.
- Count a token as waiting when it is behind the gate with no free pass, not when it is slow in this frame. Write "1 change waits".
- On the switch to the centre, let the queue spread before it reaches the gauge: release tokens one gap apart, or raise the minimum gap while `drop` is easing. No frame may show tokens touching at the gauge.

### M2. The hero figure does not show a gauge that checks (`#fig-loop`)

**Saw.** The caption says "the gauge checks each change as it passes". In the drawing nothing happens at the gauge: the plate drops 13 units once, and every token passes. The gauge never refuses one. The only visible difference between the two modes is that the stool moves about 1 cm and the queue goes away.

**Infer.** A reader who never wrote a framework cannot tell from the picture what the gauge does or what the human did "once". The figure states the thesis of the whole text, so it must show the thesis.

**Change.**
- Give the tokens two heights or two shapes. In the centre mode, a token that does not fit stops at the plate, the plate frame turns `--removed-ink`, and the token leaves by a short reject spur or drops back. The others pass with no stop. This is the same vocabulary as Fig. 4, so the two figures teach one idea.
- Show "sets the gauge once": when the stool reaches the desk, a lever on the desk moves and the rod to the gauge moves with it, then both rest.
- Make the human readable. The "stool" is two black discs at the edge of the board (`x4-fig-loop-d.png`). It also overlaps the track and a token at the gate. Draw a seat with a back or a small operator's chair, keep it the only ink part, and place it clear of the track.

### M3. Fig. 4 does not show why a block passes or stops (`#fig-wall`)

**Saw.** The gauge is two posts and a hatched plate. In the still frame the plate reads as a closed door: the opening below it is not visible (`manifesto-chromium-1440-motion-fig-wall.png`, `x4-fig-wall-*.png`). The low block and the tall block differ by a few pixels at 1440 and are the same blob at 390 (380 × 165 px). The notice post stands behind the far lane, so "ships it past the notice" is not a visible event.

**Change.**
- Raise the plate so the opening is clearly open, and draw its lower edge as a heavy line with a height mark on a post (a feeler or a step gauge). The reader must see the limit before a block arrives.
- Make the tall block about twice the height of the low one. Mark the excess: the part above the limit line can be the part that meets the plate.
- Put the notice at the same position along the far lane as the gauge on the near lane, so the two blocks reach "request" and "wall" at the same instant. That simultaneity is the whole comparison.
- On the far lane the tall block should arrive in the tray visibly wrong (it stands above the tray's stop). Today both trays look equal.

### M4. All three figures move without end, with no pause (`#fig-loop`, `#fig-easing`, `#fig-wall`)

**Saw.** In the script, `fig.loop` for the hero returns `true` always: the tokens never stop while the figure is in view. The tour flips the mode every 13 s and 9 s and changes `aria-pressed` by itself. Fig. 3 plays forward and back without end, and Fig. 4 sends a block every 3.2 s, until the reader presses a control. No control says "pause".

**Infer.** This fails WCAG 2.2.2 (moving content that starts by itself, lasts more than 5 s and sits beside text needs a way to pause). It also fails the motion-grammar tests "one voice at a time" and "respond to intent, not presence": the hero changes state beside the headline while the reader reads the headline.

**Change.**
- Add one native "Pause" / "Play" button to each figure's `.controls`, with `aria-pressed`.
- Run each tour once, then rest: the hero shows the loop until the queue is full, moves to the centre once, and stays there with the slow idle only. Fig. 3 plays once and rests at 100 %. Fig. 4 sends each kind once and rests on the refusal.
- Do not change `aria-pressed` on a control the reader did not press. During the tour, show the state in the readout only.

### M5. The figures are under the anatomy skill's minimum, and its checks were not run

**Saw.** Counted in the page: Fig. 1 has 49 solids and 444 paths (Hero: 80 to 150 parts), Fig. 3 has 23 solids (Figure: 40 to 80), Fig. 4 has 33 solids (40 to 80). At 4× (`x4-*.png`, `sheet-x4-*.png`):
- Large bare faces: the four corners of the hero board, the whole bench around the rails in Fig. 3 and Fig. 4.
- Tick marks that float on the surface and end on nothing: the inner ring of ticks in Fig. 1, the ticks beside both lanes in Fig. 4. The skill's line check requires `line ends: 0`.
- The hatch on the hero's gauge plate crosses itself where two faces overlap, and reads as a scribble.
- Tone: tops are white, sides are paper, and the step between them is 1.14 to 1.17:1. The skill asks for four side tones by facing. The drawings read as outlines, not as solids.

**Change.**
- Run `--audit`, `scripts/lines.mjs` to zero, and the 4× sweep, as the skill's step 10 requires.
- Add the real parts the mechanisms need (M2, M3) first; they count. Then fill what is still bare: a rule strip with numbers engraved as ticks that end on its edges, feet under the base, bushings on the sleds, a lever guide, cable from desk to gauge on saddles.
- Add tone without a new colour: ink at about 6 %, 10 % and 16 % over the paper for the three side facings, white for tops. The family stays black on paper, and the solids get volume.

### M6. The publication flags are still on the page

**Saw.** `mark.verify` "⚑ date and time: set at release" shows in `.issue` (the first screen) and in `#revisions`, on both pages. "Changes: No revisions yet" links to a list whose only entry is "First publication."

**Change.** Set `published` in `meta.json` before release. Make the build fail for a production build when `published` is `null`. When there is one revision entry, write "Changes: none since publication" and do not link.

### M7. "§ 3" in the foot points to another page's section (`.partners p a`)

**Saw.** "Tokens and compute would let us run the trials of § 3 at scale". The link goes to `../explainer/#models`. On the manifesto, § 3 is "The gold rush, and the mirror"; on the short page it is "The screws and the poetry".

**Change.** Write "the trials in § 3 of the explainer", or name them: "the small-model trials in the explainer".

### M8. The pull statement breaks after an orphan "A" and touches the code plate (`.statement`)

**Saw.** At 1440 and at 390 the line breaks as "An instruction / is a request. A / contract is a wall." (`manifesto-chromium-1440-motion-view-statement.png`). `text-wrap: balance` and `max-width: 24ch` cause it. This is the most quoted line of the text, it is the only `.statement` on the full page, and it is on the short page too. Directly above it sits the refused listing: `#11111b` against `#000`, 1.12:1, with no rule between.

**Change.**
- Break by sentence: wrap each sentence in a `display: block` span (as `h1.display` does), so it reads "An instruction is a request." / "A contract is a wall." At 390 each sentence may take two lines, but no line ends in "A".
- Keep a paper band between a listing and a statement: when `.listing.full` is followed by `.statement.full`, do not collapse their margins (remove the `-41px` rule for that pair), so a hairline and 24 px of paper separate the two blacks.

### M9. Figure titles repeat their captions (Fig. 2, Fig. 5, Fig. 6)

**Saw.**
- Fig. 2 title: "A price below cost buys a habit, and the habit gets the bill". Caption: "A price below cost buys a habit, and the habit is what gets billed later."
- Fig. 5 title: "Generation scaled and review did not". Caption: "Generation scaled and review did not, so the queue either grows or gets waved through."
- Fig. 6 title is a full sentence of 13 words. At 390 these titles wrap to two lines in the `.cap`.

**Infer.** The same sentence twice within 250 px reads as a build fault. The three isometric figures use short noun titles; the three diagrams use sentences. One system is needed.

**Change.** Short noun titles in `.cap`, the claim in the caption:
- Fig. 2: "The subsidy, in four stages".
- Fig. 5: "Many writers, one reviewer".
- Fig. 6: "The human at both ends".
Keep the three captions as they are.

---

## Should

### Identity and family

- **S1. Section heads have an empty middle cell (`.head`).** The explainer's head is "**§ 2** | a short label | Sheet 3 of 12", with the § in bold. The manifesto's is "§ 1 | (empty) | Sheet 2 of 11", regular weight. Put the section's short name or a three-word gist in the middle cell and make the § bold. On the short page, put the link to the same section of the full page there.
- **S2. Straight quotes and apostrophes.** The manifesto has 98 straight double quotes and 28 straight apostrophes and no curly ones. The explainer has 57 curly apostrophes and no straight ones. Convert in the build (and let the word-for-word check compare after the same conversion). The `.quote` block then shows the big mark plus `“ ”` in the text: drop the marks inside `.quote p`, since the glyph already says "quotation".
- **S3. The verticals do not align.** The first cell of `.title-block` ends about 18 px left of the rail's right border (`manifesto-chromium-1440-motion-top.png`). Give the first cell `width: var(--rail)`.
- **S4. The running title appears four times on the first screen at 1440** (title block, contents item 00, kicker, and again as the description), and three times at 390. Keep it in the title block. Name contents item 00 "Title" or "Start". Replace the kicker with information the reader does not have yet (see S5).
- **S5. No reading length, and the two pages look the same at the top.** The first screens of the full page and the short page differ only in one button label and five words in the title block. Use the kicker: "A manifesto · about 6,700 words · 30 minutes" and "The short version · about 1,000 words · 5 minutes" (the page's own link text says 1,000; `main` holds about 1,280 words with captions). Add the same numbers to `.issue`.
- **S6. No share image.** `twitter:card` is `summary` and there is no `og:image`. The explainer has `og.png`. Make a 1200 × 630 card from the H1 with the black block, on stock 0. A manifesto travels by its link preview.

### Typography, hierarchy, rhythm

- **S7. The H1 breaks into five lines at 1440** ("The human / is not in / the loop."), because the words column is 413 px between the rail and a 600 px figure column. At 390 it breaks better, in four ("The human is not / in the loop."). Set `.hook` to `minmax(0, 1fr) minmax(0, 520px)` or let the H1 size follow the column (`cqi`), so each sentence takes two lines.
- **S8. Two runs of more than 4,000 px with only paragraphs** (§1 to §3 and §8 to §10; `overview-manifesto-1440.png`). All six figures and all quotes sit in §4 to §7. The first three sections decide whether the reader stays. Options that add no words: one figure for §2 (the "goofy way" workflow as a small machine: the centaur and the reverse centaur), `.quote` treatment for the Doctorow line in §2 and for one line in §8 to §10, and S9.
- **S9. One statement in 6,700 words.** The rule "a paragraph that is only bold" gives one hit. The device is strong and should come back four to six times, about once per heavy section. The author must choose the sentences; candidates that already stand alone in the text: "I have never felt so empowered by AI. Never." (§1), "make the thing a human must read small enough to read." (§7).
- **S10. On the short page the chrome is heavier than the text.** A sheet head plus a `.lead-in` takes about 300 px for a two-word title, above about 250 px of text ("Who pays", "A hope"; `overview-tldr-1440.png`). On the short page set `.lead-in` padding to `28px … 24px` and the title to `clamp(28px, 3.4vw, 48px)`.
- **S11. `.sub` headings are weak** ("§ 5.1 Taste" at 36 px beside 66 px section titles and a 54 px statement). They read as captions. Either give them the full `.lead-in` rhythm at a smaller size with space above (56 px), or put the number in the rail as a nested item so the reader sees the structure.

### Figures: drawing and motion

- **S12. Fig. 4 motion is linear and its reset is a jump.** The blocks run at a constant 120 units/s and stop dead in the tray; on "Send" they vanish from the tray and appear at the start. Keep the dead stop at the wall (it is the message). Ease the tray arrival (exponential follow, about 250 ms half-life). For the reset, lower the old block out (fade over about 500 ms) before the new one appears at the start: endings get the most care.
- **S13. Fig. 4 buttons are actions with toggle semantics.** "Send one that fits" has `aria-pressed`, but pressing a pressed button sends again. Either make them plain buttons (no `aria-pressed`, the readout carries the state), or make it a two-option switch ("A block that fits" / "A block that does not fit") plus one "Send" button.
- **S14. Fig. 4 uses three names for one part**: "wall" (title, readout), "gauge" (legend, caption) and "contract" (legend, caption). Fig. 1 uses "gauge" for the build. Choose: the part is "the gauge" in both figures, it stands for "the contract", and the title keeps "wall" because it quotes the statement. Readout: "The fragment does not fit. On the far lane it ships past the notice. On the near lane the gauge stops it."
- **S15. Fig. 4 legend lacks the green state.** The plate frame turns green when a block passes, and the legend lists only "Refused". Add "Passed", or drop the green (a pass can be the absence of a stop).
- **S16. Fig. 1 legend lacks two of its five actors.** The hand gate and the desk are in the caption and the alt text, not in the legend. And "The stool: the human" explains a metaphor by another. After M2: "The seat: where the human works", "The arm: approval by hand", "The gauge: the build", "A token: one change".
- **S17. Fig. 3 at 390 is 150 px high.** The spacing marks "are the easing", and at that size they are hairs. Draw a second camera for narrow screens (steeper, the bench nearly filling 380 × 260), as the diagrams already have a narrow drawing. Same for Fig. 4.
- **S18. Fig. 3 legend is a claim, not a key** ("The sleds: both leave and arrive together"). Key the two things the reader must tell apart: "Far sled: one speed" and "Near sled: eased". Mark the near sled (a white band) so "far" and "near" do not depend on reading the perspective. Put the clock's meaning in the legend too.
- **S19. Fig. 3: the range input is the browser's default in three looks** (black thumb in Chromium, white in WebKit, grey in Firefox; `sheet-390-engines.png`) and is 16 px high. Style it: a 1 px ink track, a 16 × 28 px ink thumb with no radius, and a 44 px high hit area. Update `aria-valuetext` while the figure plays, not only on input.
- **S20. Fig. 5 is called a funnel and is not one.** Four equal boxes in a row do not show "many" or "grows". Draw the queue as a stack that is visibly long (ten slips) and the reviewer as a narrow gate; or make it the fourth isometric figure, since it is the same machine as the hero's loop mode. At least: make the queue box wide and the reviewer box narrow.
- **S21. Fig. 6 inks one human of two.** The caption says "The human appears twice". Only "Humans design the machinery" is ink; "A human reads the decision" and "The human signs" are plain boxes. Ink both human roles (or give both the same heavy frame), and merge the last two boxes into one: "A human reads the decision and signs".
- **S22. The diagrams are boxes and arrows.** The anatomy skill's first rule is "Don't draw boxes, arrows and labels". They are tidy and honest, and I accept them as a second, lighter class of figure. But then say so in the system: number them apart ("Diagram A to C") or give them one shared visual idea of their own, so they do not read as unfinished figures beside the three machines.

### Sticky contents

- **S23. The rail is cut at the top of the page.** It is `100dvh` high but starts 42 px down, below the title block. At scroll 0 the last link ("The explainer") and the progress meter are below the fold (`manifesto-chromium-1440-motion-top.png`; in the keyboard walk the 16th stop is off-screen). Use `height: calc(100dvh - var(--title-h))` until the title block has scrolled away, or put the title block inside the rail's column.
- **S24. The contents button has no name for a screen reader at 390.** "Contents ▾" is `aria-hidden`, so the name is "00 We were promised centaurs". Add `aria-label="Contents. Current section: …"` and update it with the section.
- **S25. Use `aria-current="location"`** on the current contents link, not `"true"`.
- **S26. The margin sources look like links and are not.** `.src span` shows "↗ domain/path" in grey and cannot be clicked; long ones end in "…". Either make each a real link with `tabindex="-1"` (the inline link stays the keyboard path), or show only the site name ("↗ martinfowler.com"), which fits and reads as a citation.

### Accessibility

- **S27. `pre` has `tabindex="0"` and `aria-label="Code"` with no role.** Add `role="region"` and a label that says which code ("handlers.ts, the whole file").
- **S28. "Contents" (h2) comes before the h1** in the heading order. Use a `p` or `aria-hidden` on the visible "Contents" label; the `nav` already has the name.
- **S29. Meaning by colour on the gauge frame.** Red and green frames differ only by hue (4.6 and 4.4:1 on paper). After M3 the stop itself is visible, which is enough; keep the frame at 2.5 px and add a second cue for refusal (the frame goes heavy and dashed, or a small flag drops).
- **S30. Test with VoiceOver and NVDA before release.** The builder did not. The live regions are sensible on paper (`[data-say]` speaks only after the reader's own action), but nobody has heard them.

---

## Could

- **C1.** `scroll-padding-top: 12px` at 1440 leaves a 12 px strip of the previous sheet's colour above a section after a jump. Set it to 0.
- **C2.** The hatch `--spot` on paper is 2.7:1. Where it carries meaning on paper (legend swatch borders), back it with white as the figures already do.
- **C3.** `.fig .stage` in the hero has about 120 px of empty paper above and below the drawing at 1440. After M5 the drawing can be larger; set `--max` so it fills the column.
- **C4.** The first Tab stop after the skip link is the GitHub link in the title block, then 14 contents links. Fine with the skip link. Consider a second skip link, "Skip to the contents".
- **C5.** No print style. The sticky rail and the 100 vw paper bands will print badly. A manifesto gets printed: add `@media print` (no rail, sources as footnotes, figures at their reduced-motion state).
- **C6.** `a:hover` inverts to ink on paper for inline links. In a paragraph with seven links in a row (§1, the repositories) the pointer makes black bars flash. Use a thicker underline for inline links and keep the inversion for buttons.
- **C7.** The big quote glyph in Plex Mono Bold reads as two slanted bars. Acceptable and in character; a hairline-framed "“" at 66 px would read faster as a quote.
- **C8.** The `.meter` at the foot of the rail is a 6 px bar that most readers will not find. Either make it the rail's top edge (a rule that fills), or drop it: the current item already shows the place.
- **C9.** At 390 three bars stack before the first word (title, repository link, contents bar: 130 px). Hide the repository row at 390; the "Repository" button is 300 px below.
- **C10.** The readout of Fig. 4 while moving: "The fragment is on its way." Say which: "A tall fragment is on its way down both lanes."

---

## The five design choices for the author

1. **The running title "We Were Promised Centaurs".** Yes. It is the better title of the two and it gives the family a second proper name beside "Fragments, Not Plumbing". Use it once per screen (S4). Consider it for `og:title` too: today the share title is the H1 and the description is the running title; I would swap them only if the author wants the hook first.
2. **The second sentence of the title on a black block.** Yes, keep it. It is the page's one expensive gesture, it answers the explainer's hatched "the plumbing." with the family's other mark (solid ink = the one part to watch = the human), and it survives at 390. Fix the line breaks above it (S7).
3. **Bold-only paragraphs as white-on-black statements.** Yes to the device, no to the rule. The rule finds one sentence. A device used once in 26,000 px looks like an accident; used five times it is the text's drumbeat. The author should mark the sentences (S9). Break by sentence and keep it off the code plates (M8).
4. **A margin column of sources at wide widths.** Yes. It shows at a glance that the text is sourced, which matters for a manifesto that asks for trust, and it gives the wide page an asymmetric shape. But a URL that cannot be clicked and ends in "…" is a tease: link them or shorten them to the site name (S26).
5. **Figure titles, captions, legends and readouts written by the builder.** The captions are good; the Fig. 1, Fig. 4 and Fig. 6 captions can stay word for word. The titles of the three diagrams must change (M9). The legends need the edits in S14 to S16 and S18. The hero readout must be made true (M1). The author should read all of them once as text, because they are the only words on the page that he did not write.

## What I did not check

- A real screen reader (S30).
- Real phones. 390 px is an emulated viewport in three desktop engines.
- The anatomy skill's own audit and line scripts on these figures: the figures are built by `site/build.mjs`, and the brief forbids changes to the build. The part counts and the floating lines are from the page's DOM and from 4× screenshots.
- The live pages. The other agent is changing them; some findings may be fixed or moved there already.
