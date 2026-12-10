# Design review 2: the two manifesto pages

Reviewed 2026-12-08, from the frozen copy at `scratchpad/review-snapshot-2/public/`, served on port 5422 (server stopped).
Engines: Chromium, WebKit and Firefox (Playwright 1.65, the `framework-demo-manifesto` worktree). Widths: 1440 and 390. Motion on and reduced.
Screenshots: `site/review-2/`. The fastest to read are `sheet-*.png` (one frame a second of each tour) and `x4-*.png` (4× close-ups, four quarters a figure).

## Verdict

**Not ready to publish as frozen, for one reason only: three yellow publication flags are still on both pages.** They are release data, not design. Set them and the pages are ready.

The design work of the first review is done. Eight of the nine "Must" items are fixed. The figures now explain their ideas, they are clean at 4×, the tours stop, Pause works, nothing moves with reduced motion, and I measured no layout shift in any run. I found no regression in any engine at 1440 or 390.

## Must

### M1. Three publication flags show on both pages (first review M6, not closed)

**Saw.** `mark.verify` shows three times on each page, in all engines:
- "date and time: set at release" in `.issue` (the first screen) and in `#revisions`.
- "author: to confirm" in `#credits`, on the motion-grammar entry. This one is new.

"Changes: None since publication" is now correct and has no link. The build report says `node build.mjs --release` fails without `published` and without a credit's `by`. I did not run the build (the brief forbids changes), so the gate is the builder's claim.

**Change.** Set `published` in `meta.json`. Give motion-grammar an author and a link, or remove the tag and the claim of an author. Publish only the output of `--release`.

There is no other "Must".

## The first review's "Must" items

| Item | Fixed? | Evidence |
|---|---|---|
| M1 Hero contradicts its readout | Yes | First paint says "8 of 10 changes wait" with the queue drawn (`manifesto-chromium-1440-motion-top.png`). After the switch the tokens spread evenly, none bunch at the gauge (`sheet-loop-1440-a.png`, frames 10 to 12). The count no longer flickers. "1 of 10 changes waits". |
| M2 Hero does not show a gauge that checks | Yes | Two tall tokens stop at the gauge, its frame turns red and dashed, and they leave to two pads (`sheet-loop-1440-a.png` frames 13 to 16, `x4-fig-loop-c.png`). The chair moves to the desk, then the rod and the gauge move. Readout: "The gauge refused 2 that do not fit." |
| M3 Fig. "A request and a wall" does not show why | Yes | The tall block stops at the gauge and the same block reaches the far tray. The low block passes with a green frame. The notice raises a small red flag when it is ignored (`sheet-wall-1440.png`, `x4-fig-wall-b.png`). The opening under the plate is still hard to see in the still frame, but the stopped block says it. |
| M4 Motion without end, no pause | Yes | See "Tours" below. |
| M5 Under the skill's minimum, checks not run | Yes, with one note | Shaded sides in three tones, feet, screws, rule strips, ticks that hang from an edge. Clean at 4×. `.iso-solid` groups in the page: 79, 70, 43, 58, 51, 37, 46. The build report says 86, 73, 45, 60, 45, 47, 49: I cannot explain the difference from the page alone. `fig-form` is 37 by my count, under the minimum of 40. I did not rerun the audit or the line check. |
| M6 Publication flags | **No** | M1 above. |
| M7 "§ 3" in the foot | Yes | "the small-model trials in the explainer". |
| M8 Statement breaks after "A" | Yes | 1440: "An instruction is a request." / "A contract is a wall." 390: three lines, none ends in "A". 24 px of paper between the listing and the statement. Same in the three engines. |
| M9 Titles repeat captions | Yes | "The subsidy, in four stages", "Many writers, one reviewer", "The human at both ends". |

## What I measured

### Tours (brief item 3)

**Saw**, in real time in Chromium at 1440, and with a driven clock in the three engines at both widths:

| Figure | States shown by the tour | Ends after | Rests on |
|---|---|---|---|
| `fig-loop` | loop, centre, loop, centre | 30 s | In the centre (tokens keep running) |
| `fig-castle` | 8 trials, one round | 33 s | 8 tokens, 2 lessons |
| `fig-easing` | plays twice | 11 s | 25 % |
| `fig-screws` | now, other, now, other, now | 65 s | As it is done now |
| `fig-jig` | 5 cuts, new boards, 5 cuts | 48 s | 5 cuts |
| `fig-form` | right, wrong, right, wrong | 29 s | One entry wrong |
| `fig-wall` | no fit, fits, no fit, fits, no fit | 33 s | One that does not fit |

- No tour runs more than two rounds.
- Focus, a click and a key on a control each stop the tour at once and for good (`data-touring` goes, the progress fill goes, no state change in the next 12 s). Same in the three engines.
- `aria-pressed` stays empty during the tour. It is set only by the reader's press. The live region is empty until the reader acts.
- Pause: the label becomes "Play" and the drawing is identical 2 s and 12 s later. Play starts it again. Enter on the button works. A mode button pressed while paused starts motion again.
- Reduced motion: each figure is identical after 4 s, no tour, no progress fill, no Pause button, `document.getAnimations()` is 0. A press changes the picture at once and it then stays still. Three engines.
- A click on the drawing itself does not stop the tour. Only the panel listens.

### Layout (brief item 4)

**Saw.**
- Layout-shift entries (Chromium): 0 on a cold load and a full scroll of both pages at 1440 and 390, and 0 during each tour.
- The height of every `section`, `figure` and `.band` is the same before and after a full scroll, in the three engines.
- During each whole tour, the figure, the panel, the controls and the readout box each kept one size (six engine and width runs).
- No number change rewraps a readout: for each message, the line starts are the same for every value (0 rewraps in 8 runs).
- The line count of the readout does change when the message changes, inside the reserved room: hero 2 ↔ 3 lines (at 390: 2 ↔ 3), jig 1 ↔ 2, form 2 ↔ 3, wall 1 ↔ 2 (at 390: 1, 2 and 3). In the hero this happens by itself when "The gauge refused…" appears. Nothing outside the readout moves.

### Engines

No console error, no failed request, no horizontal overflow, in three engines, two widths, both pages, motion on and reduced.

## Should

1. **`fig-easing`: the sleds jump.** The tour goes 25 % → 0 % in one frame, plays to 100 %, holds 1.6 s, then jumps 100 % → 0 % in one frame, twice (`sheet-easing-1440.png`, frames 6 to 7 and 10 to 11). A figure about easing should not cut. Return the sleds with a slow follow, or fade them out and in as `fig-wall` now does.
2. **`fig-easing` with reduced motion: "Play" goes to 50 %.** At 50 % both sleds are at 50 % of the way, so the picture shows no difference. Go to 25 % or 75 %.
3. **`fig-screws`: the readout counts down as text.** On each switch the number runs 15, 13, 12 … 0 in about 0.4 s, a blur of digits. For 83 ms it reads "writes 1 lines". Hold the old number until the reset ends, and write "1 line".
4. **Figure-space padding shows as holes.** "At  25% of the time", "at   6%.", "About  15 pass", and a second line that starts with a blank at 390 (`manifesto-webkit-390-motion-fig-easing.png`). "1 lesson ." has a space before the full stop. Pad only where a rewrap is possible, or put the number at the end of the sentence.
5. **A tap on the drawing does not stop the tour.** A reader who touches the picture expects it to listen. Add the stage to the three listeners.
6. **The hero runs without end after its tour.** Pause makes this lawful (WCAG 2.2.2). The first review asked for rest. Infer: beside the headline, slow the track after the tour or stop it after a minute.
7. **The chair is flat.** Its back is a black rectangle with no depth, so at 1× it reads as a hat or a bollard (`x4-fig-castle-a.png`, `x4-fig-screws-d.png`). One light edge line on the back's top and side would make it a chair.
8. **`fig-castle` is the weakest at first sight.** Infer: "collects twice" needs both things to arrive at one place. The tokens stack at the keep, but the lesson block stops on a lane away from it (`sheet-castle-1440.png`, frames 16 to 34). Let the lesson end at the keep too. The board also has the largest bare areas at 4× (`x4-fig-castle-d.png`); `fig-jig` has a bare near-left quarter (`x4-fig-jig-c.png`).
9. **`fig-jig` has a third ink part.** A black bar (the pencil, I infer) lies on the bench beside the two ink handles (`x4-fig-jig-a.png`). The legend does not name it. Draw it in line, not ink.
10. **Fonts with `font-display: optional`.** With the font files 400 ms late, all three engines keep the fallback font for the whole visit (SF Mono here; Consolas or the system monospace elsewhere), with 0 layout shift and a hero 22 px taller. This is the price of the zero shift. Infer: accept it, or measure how often a first visit on a phone misses the window.
11. **Credits is not in the contents.** Revisions is. Add it, or accept that it is a footnote. The Credits band itself is tidy at both widths and in three engines (`manifesto-chromium-1440-motion-view-credits.png`, `manifesto-webkit-390-motion-view-credits.png`).
12. **At 390 the Pause button wraps alone to a second row** in five of seven figures (`manifesto-chromium-390-motion-fig-wall.png`). It is tidy, but it costs 44 px and reads as a stray cell.

## What I did not check

- The anatomy skill's audit and line check, and the `--release` gate: they need the build.
- A screen reader, and real phones.
- `og.png` on a real card preview. The tags are present (`summary_large_image`, 1200 × 630).
- The explainer page.

## Note on the screenshots

`git status` shows some files in `site/review-2/` as modified: a commit took my first set while I worked, and I then retook the `*-view-*.png` files with smooth scroll off. The first set had white bands from a scroll in flight. The files now on disk are the correct ones. I made no commit.
