# Stockroom design system: the stock card

Stockroom is the stock card that is filed with the drawing. The explainer is a
service-manual sheet for the people who build with the framework. Stockroom is for
the people who count, price and ship what is on the shelves. Both are printed with
the same press. A person who sees both feels that they belong together, and does
not need to know why.

This document is the source for the default and dark skins. The broadsheet skin
keeps its own design.

## 1. The relation to the explainer

| The press (shared)                                              | The explainer (for developers)                     | Stockroom (for the people who use the catalog)                         |
| --------------------------------------------------------------- | -------------------------------------------------- | ---------------------------------------------------------------------- |
| Paper stock: one tint for each sheet, all at one lightness      | Twelve sheets walk the colour wheel                | Each route is printed on its own stock. The stock changes as you move. |
| Ink hairlines, 1px, that run edge to edge                       | Two construction lines run the length of the page  | Two construction lines frame the content column. Rules run to them.    |
| Square edges. Only a disc is round.                             | Callouts are discs                                 | The portrait is a disc. All other shapes are square.                   |
| A title block of cells between hairlines                        | Title, description, sheet number, repository       | Brand, routes, command palette, account. The foot holds the tools.     |
| The solid cell is the step forward. Its negative is the answer. | The first action is black, and inverts under hover | The primary action, the chosen option and the open trigger are solid.  |
| A heavier stroke marks the part in question                     | The changed plate of the exploded drawing          | The current route: a 3px bar on the title block's rule.                |
| Orange hatching means one thing                                 | Work the build does, which nobody writes           | Work the machine does now: reading, saving. Nothing else is orange.    |
| A fixed-width face                                              | All text                                           | Figures only: prices, counts, dates, keys. Words use a reading face.   |
| One display size, bold, tracked tight                           | The headline                                       | Page titles and sheet titles                                           |
| Red and green are reserved                                      | Removed and added lines                            | Danger and success. Never decoration.                                  |

What Stockroom does not take from the explainer: the exploded drawing, hatched
headlines, dark code plates, and a page set fully in a fixed-width face. Those are
the explainer's signature. Stockroom takes the system below them.

A second bar, beside the motion specification: a reference that the owner admires
for its elegance. It sets these qualities for us: restraint (one warm ground, one
ink, colour only where it carries meaning), one consistent density, controls that
feel like objects under the hand, and motion that is short and always explains a
change of state.

**The material is paper.** Paper does not blur, glow or bounce. A sheet has an
edge and a thickness. It is drawn out, laid down, covered and lowered. Every rule
of colour, edge and motion follows from that one word.

## 2. Palette

Colours are OKLCH. Each route sets one hue, `--hue`. All grounds use that hue at a
fixed lightness and chroma, so no route is heavier than the next.

| Route    | `--hue` | Stock |
| -------- | ------- | ----- |
| Products | 92      | cream |
| Report   | 62      | peach |
| Maps     | 232     | sky   |
| Stock    | 158     | mint  |
| Orders   | 304     | lilac |

Other routes use the cream stock.

| Token       | Use                                              | Default (L C)                 | Dark, "the plate" (L C)    |
| ----------- | ------------------------------------------------ | ----------------------------- | -------------------------- |
| `--paper`   | The page, the title block, the foot              | 0.962 0.026 (`#f9f2df` cream) | 0.165 0.018 (`#110e06`)    |
| `--paper-2` | Under the hand: a hovered entry or control       | 0.936 0.032                   | 0.235 0.022                |
| `--paper-3` | Pressed, and the empty part of a meter           | 0.905 0.038                   | 0.285 0.026                |
| `--sheet`   | What lies on the page: fields, popovers, dialogs | 0.993 0.006 (`#fefdf8`)       | 0.205 0.020 (`#1a170c`)    |
| `--ink`     | Text, solid cells, focus                         | 0.18 0.012 (`#13110c`)        | 0.93 0.018 (`#ece8db`)     |
| `--dim`     | Secondary text, labels, figures at rest          | 0.44 0.022 (`#575245`)        | 0.74 0.022 (`#b0ab9c`)     |
| `--line`    | Structural rules and the edges of controls       | the ink                       | 0.62 0.020 (`#8a8679`)     |
| `--pencil`  | Rules between entries. Not an edge of a control. | ink at 16%                    | ink at 16%                 |
| `--spot`    | Hatching: the machine is at work                 | `#ff5a00`                     | `#ff5a00`                  |
| `--danger`  | Deletion, failure, an empty shelf                | `#b3261e` on 0.93 0.04 28     | `#ff8f8f` on 0.27 0.05 28  |
| `--warn`    | A low count, a notice                            | `#8a4b00` on 0.93 0.05 80     | `#ffc27a` on 0.27 0.045 80 |
| `--ok`      | Success                                          | `#176b2f`                     | `#8bd89a`                  |
| `--scrim`   | Tracing paper over the page, under a dialog      | paper at 78%, blur 3px        | paper at 78%, blur 3px     |
| `--lift`    | The shadow of a sheet: hard, no blur             | `6px 6px 0` ink (4px small)   | `6px 6px 0` near black     |

The dark skin is not a recolour. It is the same card printed as a plate: the
ground is near black with the route's hue, the lines are chalk, and what is solid
in the default skin (ink on paper) is its negative.

### Measured contrast (WCAG), worst case over the five stocks

`tools/contrast.py` in the pass's scratch folder computes these from the tokens.

| Pair                                               | Default            | Dark               | Need |
| -------------------------------------------------- | ------------------ | ------------------ | ---- |
| ink on paper / paper-2 / paper-3                   | 16.7 / 15.5 / 14.1 | 15.7 / 13.6 / 11.6 | 4.5  |
| ink on sheet, and sheet on ink                     | 18.4               | 14.6               | 4.5  |
| dim on paper / paper-2 / paper-3                   | 6.9 / 6.4 / 5.8    | 8.3 / 7.2 / 6.2    | 4.5  |
| dim on sheet                                       | 7.5                | 7.7                | 4.5  |
| danger on paper / paper-2 / sheet                  | 5.8 / 5.4 / 6.4    | 8.8 / 7.6 / 8.1    | 4.5  |
| danger and warn on their soft ground               | 5.2 / 5.5          | 7.0 / 9.5          | 4.5  |
| warn on paper / paper-2                            | 6.0 / 5.6          | 12.1 / 10.5        | 4.5  |
| control edge (`--line`) on paper / paper-3 / sheet | 16.7 / 14.1 / 18.4 | 5.3 / 3.9 / 4.9    | 3    |
| focus line (ink) on every ground                   | ≥ 14.1             | ≥ 11.6             | 3    |

The hatching is not text and not the edge of a control. A control at work keeps
its ink edge and its words, and exposes `aria-busy`.

## 3. Type

Two faces. `--sans`: Inter Variable, for words. `--mono`: IBM Plex Mono when the
person has it, else the system's fixed-width face, for figures.

| Role    | Size / line                  | Weight     | Tracking | Use                                                           |
| ------- | ---------------------------- | ---------- | -------- | ------------------------------------------------------------- |
| Display | 40 / 40 (32 phone)           | 700        | -0.045em | The page title                                                |
| Title   | 24 / 28                      | 700        | -0.035em | The title of a dialog                                         |
| Text    | 14 / 22                      | 400        | 0        | Everything that is read. 14 on 22 is the explainer's measure. |
| Strong  | 14 / 20 or 22                | 600–700    | -0.01em  | Entry names, popover titles, section heads                    |
| Control | 13 / 1                       | 600        | 0        | Buttons and actions                                           |
| Caption | 12 / 16                      | 500        | 0        | Labels, secondary lines, the foot                             |
| Figure  | 0.93em, fixed width, tabular | 400 or 600 | -0.01em  | `data`, `time`, `kbd`, `output`, number fields                |

Sizes sit at two poles: 12 to 14 for work, 24 to 40 for titles. There is no size
between them. `data`, `time`, `kbd` and `output` take the figure face from Root,
so a new price or count is set correctly with no rule of its own.

## 4. Space, edges and hairlines

- Units: 4px. Gaps are 4, 8, 12, 16, 20, 24, 32, 40 or 64.
- The content column is 72rem. Its two edges are the construction lines: 1px,
  `--line`, the full height of the page. The gutter inside them is
  `clamp(16px, 2.4vw, 28px)`. Below 72rem the lines leave and the gutter stays.
- A rule runs from one construction line to the other, not from text to text. The
  list, its entries, the pages and the hovered ground all reach the lines.
- Structural rules use `--line`: under the title block, over the foot, around the
  list, around a sheet, between the head and body of a sheet. Rules between
  entries use `--pencil`.
- Radius is 0. The portrait is the one disc.
- Cells that belong together share their edges (a 1px overlap): the search strip,
  the page's two actions, the pages, the choices of a preference, the two answers
  to a question.
- A sheet has `--lift`. Nothing else has a shadow. No shadow has blur.

| Metric            | `pointer: fine`         | Coarse pointer   |
| ----------------- | ----------------------- | ---------------- |
| Control           | 32px                    | 44px             |
| Field             | 36px                    | 44px             |
| Title block       | 48px                    | 56px             |
| Foot              | 40px                    | 52px             |
| Entry of the list | 60px minimum            | 60px minimum     |
| Stepper           | 28px                    | 44px             |
| Tab of a phone    | 56px + safe area        | 56px + safe area |
| Close cell        | 44px (56px in a dialog) | the same         |

## 5. States

| State                 | How it is drawn                                                                       |
| --------------------- | ------------------------------------------------------------------------------------- |
| Rest                  | Sheet ground, ink edge                                                                |
| Under the hand        | `--paper-2`, in 80ms. Text links and close cells turn to their negative.              |
| Pressed               | `--paper-3`, and the control moves down 1px                                           |
| Step forward          | Solid ink, sheet text. Under the hand: its negative. One for each view.               |
| Chosen, open, current | Solid ink (a choice, an open trigger). The current route: the 3px bar.                |
| Focus                 | A 2px ink line, 2px off the control. It reads on every stock.                         |
| Cannot act            | A dashed edge, the way a drawing shows a hidden edge. Text stays at 4.5:1.            |
| At work               | See §5a, Waiting                                                                      |
| Waiting for content   | See §5a, Waiting                                                                      |
| Invalid field         | A 2px danger edge. The problem is written under the field, in its column.             |
| Low count             | Warn text on the warn ground. Empty shelf: danger text on the danger ground.          |
| Dangerous action      | Danger text. Under the hand: solid danger.                                            |
| Empty or failed page  | A short statement at the head of the sheet: a strong line, a dim sentence, one action |

Controls answer intent, not presence. The steppers of an entry are drawn in pencil
until the hand or the focus is on that entry.

## 5a. Waiting

The card is printed before the entries arrive. A state of waiting is the printed
card with no entries: it is not a grey picture of the content.

**Printed, ruled, at work.**

- What does not depend on the data is printed at once, in ink, in its final
  place: the frame, the title, the heads of the columns, the labels of the fields.
- What is not known is ruled in pencil at its final size: an entry is a pencil
  rule, a picture is a pencil box, a field that cannot act yet is a hidden edge.
  No block, no shimmer, no pulse.
- One orange mark for each scope says that the machine works.

| Scope                                  | Mark                                               |
| -------------------------------------- | -------------------------------------------------- |
| The page: a navigation, a first read   | The band under the title block, 5px, edge to edge  |
| A part of an idle page, a dialog, feed | The mark: a hatched square of 8px before a caption |
| A control                              | The control is hatched. Its words stay.            |
| A measure of work in hand              | The measure is hatched, and it grows.              |

A part under the band has no mark of its own.

**Words.** One caption for each scope, in the caption style and the reading face:
"Reading the catalogue…". "Reading" is for data, "Waiting for" is for a feed.
The title of a dialog is never the caption: a dialog that reads has its kind as
its title ("Product"), and the name takes its place.

**Time.** Two thresholds, and no value between them.

| Token         | Time  | What starts                                            |
| ------------- | ----- | ------------------------------------------------------ |
| `--patience`  | 120ms | Everything orange, and every caption                   |
| `--long-wait` | 4s    | One more dim sentence: "This takes longer than usual." |

The printed card has no delay, because it is true before the data and after it.
An answer that is faster than 120ms shows no hatching and no word.

**The change.** The sheet does not arrive, the entries do. Every rule of a sheet
that reads is a rule of its content, at the same place, so nothing moves when
the data arrives. The entries are one wash (`--sheet-in`, `--ease-arrive`,
opacity only). The mark and the caption go at once.

**Code that comes later.** A sheet is never drawn empty to wait for its code.
The trigger is at work, or the band is drawn, and the sheet is drawn out once,
whole. A trigger asks for its code when the hand or the focus reaches it.

**Before the app.** The document draws the blank card: the title block with the
brand, the two construction lines, the foot, and the band after 120ms. The app
takes its place with no change that a person can see.

**Reduced motion.** The hatching does not drift and nothing is washed in. The
two thresholds stay.

**For a screen reader.** The scope that waits has `aria-busy="true"`. At 120ms,
its caption is its only polite status announcement (`role="status"`, including
the implicit role of `output`). At 4s, the long-wait sentence appears as a plain
paragraph beside the caption. It has no live role and causes no second automatic
announcement. A person can read it in the document order. Ruled entries are
`aria-hidden`.

Before the app starts, the combined loading statement has one status role. It
appears and is announced at 4s.

## 6. Layers

- **Popover** (account, preferences): a sheet drawn out of the rule that it belongs
  to. The account drops from the title block's rule, at the right construction
  line. Preferences rise from the foot's rule, at the left line. No gap, no scrim.
- **Dialog** (product, editor, palette): a sheet laid on tracing paper. The head
  holds the title and a close cell. The foot stays in view and holds the decision.
  A question that interrupts (discard, conflict) takes the foot's place on a band
  of the page's stock.
- **Phone**: the routes are a bar under the thumb. "More" raises the tools as a
  sheet from that bar. Preferences cover it. A dialog is a sheet that rises from
  the lower edge. The account is a full-width sheet under the title block.

## 6a. The grammar of a page

Every route is one sheet, and every sheet is set the same way.

- **Head.** One display title. A dim sentence can follow it. A date or a count is
  a figure, in the caption size.
- **Figures.** Key numbers stand in a strip of cells between hairlines, from one
  construction line to the other: a caption label, and the number in the figure
  face at 24 to 26px. Red and amber appear only on an empty shelf and a low count.
- **Sections.** A section has a head in the strong text size, 32px above it and
  12px under it. Its content starts at an ink rule that runs from line to line.
- **Tables and lists.** Column heads are captions between two ink rules. Entries
  are separated by pencil rules and close with an ink rule. Words align at the
  start, figures at the end. The entry under the hand takes `--paper-2`.
- **Measures.** A meter or a progress bar is an ink bar, 8px, on `--paper-3`.
  The progress of work in hand (a bulk change) is hatched.
- **Maps and pictures.** A plate inside ink rules, with no radius. Marks on a map
  are ink on sheet. The mark in hand is the spot colour or solid ink. The dark skin
  dims a map plate.
- **Steps.** A flow shows its steps as a strip of numbered cells. The step in hand
  is printed solid.
- **Panels** (flags, network lab, tour, keys) and **notices** are sheets: an ink
  edge and the hard shadow. A notice of failure has a red edge.
- **Empty, failed, reading, refused.** The same statement at the head of the
  sheet: a strong line, a dim sentence, one action. A sheet that reads is ruled
  and empty, in the layout of what will come, so its height does not change.

## 6b. Validation of a form

A form is a printed form. A problem is a correction written in red in the free
line under a box. The form never moves to make room for it.

**When.** The first check is when the person leaves a field. React Hook Form's
`mode: "onTouched"` checks that field on each change after its first blur.
A submit checks all fields. A message goes as soon as its problem is solved.

**Where.** Each control has its cell in the form's grid. Under each row a line of
caption height is kept free. The message is placed in the cell of its control, at
its lower edge, and lies in that free line. It takes no room, so no field and no
button moves when it arrives or goes. The message is a `span` after its control's
`label`. The binding supplies its ID, `aria-errormessage`, and `aria-describedby`.
The binding appends that ID to an existing description. The skins select the
message by its element and its relation to the control, as `label + span[id]`.

**The messages.** One short sentence says what to do, with an example when a
format is required. Each schema check has a message annotation with an issue key.
`FieldError` selects that key from a message record, or selects its required
`default` when the record has no matching key. A single message works for every
issue. The schema selects the correction. CSS does not inspect browser validity.

| Field              | Issue key        | en-US                                           | pt-BR                                          |
| ------------------ | ---------------- | ----------------------------------------------- | ---------------------------------------------- |
| Username           | missing          | Enter your username.                            | Informe seu nome de usuário.                   |
| Password           | missing          | Enter your password.                            | Informe sua senha.                             |
| Title              | missing          | Enter a title.                                  | Informe um título.                             |
| Category           | missing          | Choose a category.                              | Escolha uma categoria.                         |
| Price              | missing          | Enter a price.                                  | Informe um preço.                              |
| Price              | number           | Use digits for the price, for example 19.99.    | Use algarismos no preço, por exemplo 19,99.    |
| Price              | range            | Enter a price above zero.                       | Informe um preço maior que zero.               |
| Stock              | missing          | Enter a stock count.                            | Informe o estoque.                             |
| Stock              | number           | Use digits for the stock count, for example 12. | Use algarismos no estoque, por exemplo 12.     |
| Stock              | range            | Enter a stock count of zero or more.            | Informe um estoque igual ou maior que zero.    |
| Stock              | integer          | Enter a whole stock count, for example 12.      | Informe um estoque inteiro, por exemplo 12.    |
| Change, in percent | missing          | Enter a percentage.                             | Informe uma porcentagem.                       |
| Change, in percent | number           | Use digits for the percentage, for example 10.  | Use algarismos na porcentagem, por exemplo 10. |
| Change, in percent | none             | The change must be more than 0%.                | (as translated)                                |
| Change, in percent | decreaseTooLarge | A decrease must be less than 100%.              | (as translated)                                |
| Change, in percent | increaseTooLarge | An increase cannot be more than 500%.           | (as translated)                                |

The form keeps `noValidate`. Native constraints express input affordances, and
the schema owns validation. Stock uses `step="1"` and rejects fractional counts.
A native number control's `badInput` signal reaches the schema as `NaN`, so an
empty value and a malformed number receive different messages.

**The invalid control.** The binding sets `aria-invalid="true"`. The skins select
that attribute. A red edge of 2px (`--danger`), and nothing else: no
tint, no icon. The label keeps its colour. The message is caption size, weight
500, `--danger`, 5.2:1 or more on the sheet.

**After a submit.** React Hook Form moves the focus to the first control with a
problem. The message has no alert role. The focused control supplies its message
to the screen reader. The focus line is ink, 2px off the red edge, so both read.

**Motion.** A message is drawn out of the lower edge of its control: a clip that
opens downward with 6px of travel, in `--door-in` on `--ease-arrive`. When its
problem is solved it goes at once: the answer to the hand is not delayed. The red
edge changes with it, with no transition.

**While the form saves.** The fields are drawn as hidden edges (dashed) and cannot
change. The step forward is hatched and keeps its words. `aria-busy` says the same.

**A failure from the server.** It is not a problem of a field. The editor shows it
as a red notice over its foot, and the fields keep what the person wrote. The
sign-in shows it as a notice at the corner of the page, and the popover stays open
with its values.

## 7. Motion

Easing is the part of a design that people feel before they can name it. Two
movements with the same distance and the same duration say different things when
they spend their speed differently. Stockroom has three curves, and each has one
meaning.

| Token           | Curve                            | Meaning                                                                                 |
| --------------- | -------------------------------- | --------------------------------------------------------------------------------------- |
| `--ease-arrive` | `cubic-bezier(0.16, 1, 0.3, 1)`  | Arrival. Most of the travel is done at once, then a long, certain settle. No overshoot. |
| `--ease-leave`  | `cubic-bezier(0.32, 0, 0.67, 0)` | Departure. It lets go slowly and is gone. Nothing is snatched away.                     |
| `--ease-move`   | `cubic-bezier(0.65, 0, 0.35, 1)` | A thing that stays and changes place or colour.                                         |
| linear          |                                  | Colour under the hand, and the drift of the hatching                                    |

Two clocks. The hand's clock is fast. The paper's clock is slow. No duration sits
between the poles of a pair.

| Token         | Time  | Use                                                            |
| ------------- | ----- | -------------------------------------------------------------- |
| `--touch`     | 80ms  | Answer to the hand: ground, colour, the 1px press              |
| `--door-in`   | 180ms | A popover is drawn out                                         |
| `--door-out`  | 360ms | A popover is folded back                                       |
| `--sheet-in`  | 260ms | A dialog, the tools sheet, the wash of new entries             |
| `--sheet-out` | 520ms | A dialog or the tools sheet leaves                             |
| `--patience`  | 120ms | Threshold for hatching and captions                            |
| `--long-wait` | 4s    | Threshold for the long-wait sentence                           |
| `--ambient`   | 650ms | The paper changes stock. The hatching drifts on a 1300ms loop. |

### Rules of entry and exit

1. **Drawn out, not faded in.** A sheet is revealed from the edge that it belongs
   to, by a clip that opens, with 6 to 8px of travel. Its content is whole from
   the first frame. Nothing is assembled on camera, and no text moves alone.
2. **An exit takes twice the time of its entry, and blocks nothing.** The page
   under a leaving sheet is live from the first frame. Care at the end costs the
   person no time.
3. **Commit.** Everything arrives once and stops once. No bounce, no spring, no
   second landing.
4. **One voice.** In a change of route the old content is gone in 100ms. The new
   title is there at once. The entries follow as one wash. The paper is the only
   slow voice.
5. **The one luxury of a route change is the paper.** The stock crossfades on the
   slow clock while the content changes on the fast one. The bar of the current
   route slides along the rule in 260ms.
6. **Presence gets no answer.** Nothing moves because the pointer is near. A
   control changes when it is under the hand, in 80ms, and moves 1px when pressed.
7. **Stillness.** At rest nothing moves. While the machine works, the hatching
   drifts on the slow clock: the only ambient life, and it means work.

### Mechanisms (the platform and the installed libraries only)

| Transition                        | Mechanism                                                                                                                                                               |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Under the hand, press             | CSS transitions                                                                                                                                                         |
| Popovers, and the phone's tools   | The Popover API, `@starting-style`, `transition-behavior: allow-discrete` on `display` and `overlay`                                                                    |
| Entry of a dialog and the palette | React Aria's `data-entering` frame as the start values of a CSS transition                                                                                              |
| Exit of a dialog                  | The route change that closes it is a View Transition (`viewTransition: true` on `navigate`). The sheet and the scrim have names, and leave as `::view-transition-old`.  |
| Route to route, page to page      | React Router's `viewTransition` on the links: the root crossfades (the paper), the old page leaves in 100ms, the bar of the current route is a named element that moves |
| New entries                       | `@starting-style` on the list                                                                                                                                           |
| Reading (navigation state)        | `aria-busy` on the frame, an empty `main` or a route sheet that reads draws the band, after `--patience`                                                                |

Where an engine lacks a mechanism, the state changes at once and nothing breaks:
a popover without `overlay` closes with no exit, and an engine without View
Transitions changes route at once while the paper still changes on the slow clock.

### Reduced motion

With `prefers-reduced-motion: reduce`, motion is removed, not shortened. No clip,
no travel, no crossfade, no drift: every state changes at once. View Transition
animations are off and the old snapshot is not shown. The hatching still marks
work, but it does not move. No information exists only in motion.

## 8. Rules for the markup

- No class and no data attribute for presentation. Skins select HTML elements,
  ARIA roles and states, React Aria's anatomy, and schema.org microdata.
- Every accessible name stays. A glyph is drawn by the skin.
- Each skinned folder has a sheet for each skin. Default and dark share their
  rules and differ only in Root's tokens.
