# Audit 4: the newest parts of draft 13 against primary sources

Date: 2026-12-09. Scope: the article body of `drafts/draft-13.md` (above "## Notes"). The coordinator moved the audit from draft 12 to draft 13 mid-run. The two bodies differ only in the Farocki block (diff checked), so every finding on draft 12 carries over, and the Farocki part is audited as it stands in draft 13.

Parts audited:

1. The Nietzsche sentence in "Many tools that helped us think".
2. The Flusser paragraph ("But I have to face a harder version of my own answer").
3. The Farocki block: the 52-word poem, its credit line, and the paragraph "Harun Farocki made the same point with a factory".
4. "Today the unedited manuscript is in print too, as *Beginners*, in his *Collected Stories*." and "Others find no consistent penalty."
5. Every Markdown link in the body: 42 links, 40 unique URLs.

Method: I opened every source in this session. I did not use the dossier (`dossier-philosophy.md`) as evidence, only to find sources. Opinions were not judged. Where an opinion rests on a fact about a source, the fact was checked. Local copies are in the session scratchpad.

## Access notes

- nietzschesource.org renders with JavaScript. `curl` gets only a redirect stub. I read the letters in the built-in browser (no sign-in). The page loads the whole 1882 letter volume, not only letter 202.
- mat.ucsb.edu (an English copy of Flusser's book) failed with a certificate error. I did not bypass it.
- bax-uva.github.io (a scan of *Filosofia da caixa preta*) returned 404.
- So no primary text of Flusser's book was reachable. The Flusser verdicts rest on scholarly quotations.
- All 40 URLs in the body answered HTTP 200.

## Totals

| Verdict | Count |
|---|---|
| VERIFIED | 15 (2.3 rests on a secondary source only) |
| PARTLY | 7 |
| WRONG | 0 |
| NOT CHECKABLE | 1 |
| Analogy flagged as a risk, not judged | 1 (3.14) |
| Links with a problem (weak, secondary where a primary exists, or a page that does not carry the words) | 7 of 42 |

## Part 1: Nietzsche

Draft: "In 1882, [Nietzsche], his eyesight failing, began to write on a typewriter, and [agreed with a friend] that 'our writing tools also work on our thoughts'."

| # | Claim | Verdict | Evidence | Correction or note |
|---|---|---|---|---|
| 1.1 | In 1882 he began to write on a typewriter | VERIFIED | eKGWB BVN-1882,199 (to Elisabeth, Genoa, 11 February 1882): "Hurrah! Die Maschine ist eben in meine Wohnung eingezogen". Letters 201 and 202 to Köselitz are marked "(Typoskript)". http://www.nietzschesource.org/#eKGWB/BVN-1882,202 | – |
| 1.2 | "his eyesight failing" | VERIFIED | BVN-1882,212, to Elise Fincke, Genoa, 20 March 1882 (Typoskript): "ich bin fast blind, und erst seitdem ich diese Schreibmaschine besitze kann ich wieder einen Brief beantworten". The Cyborgology page also reports a Frankfurt eye doctor's report. | The primary letter is stronger than the blog. See link 6. |
| 1.3 | "agreed with a friend" | VERIFIED | BVN-1882,202, to Heinrich Köselitz, "<Genua,> Ende Februar 1882": "Sie haben Recht — unser Schreibzeug arbeitet mit an unseren Gedanken." | – Nietzsche agrees with a remark by Köselitz. The draft gets this right. |
| 1.4 | The words in quotation marks, "our writing tools also work on our thoughts" | PARTLY | German: "unser Schreibzeug arbeitet mit an unseren Gedanken". Kittler's English, as Selinger quotes it on the linked Cyborgology page: "our writing tools are also working on our thoughts". | The draft's words match no published translation word for word, but they are in quotation marks. A hostile reader can say the quotation is altered. Fix: quote Kittler's translation exactly ("our writing tools are also working on our thoughts"), or mark the words as your own translation. A closer literal sense is "our writing tool takes part in our thinking". "Schreibzeug" is singular. |

## Part 2: Flusser

| # | Claim | Verdict | Evidence | Correction or note |
|---|---|---|---|---|
| 2.1 | "a philosopher who lived in Brazil for three decades" | VERIFIED | Flusser Studies biography: "In 1940 Vilém Flusser left England for Brazil"; "In 1971 ... Edith and Vilém took the chance to leave Brazil for good" (https://flusserstudies.net/flusser). English Wikipedia: "In 1972 he decided to leave Brazil." | 31 to 32 years. – |
| 2.2 | "wrote that the photographer believes he is free while he only carries out what the camera's program already allows" | PARTLY | English Wikipedia summary: the person with a camera "might think that they are operating its controls ... but it is the pre-programmed character of the camera that sets the parameters of this act". Araújo (the linked SciELO article): the functionary "pensa que é livre, que toma decisões" (Araújo's own gloss, not a Flusser quotation). But Flusser's book ends with an exit. David Levi Strauss quotes it in "Flusser's Belief" (Flusser Studies, https://www.flusserstudies.net/sites/www.flusserstudies.net/files/media/attachments/levi-strauss-flussers-belief.pdf): "Freedom is playing against the camera." Flusser names "experimental photographers" who work against the program. | Flusser describes the *functionary* this way, not every photographer. He also says the photographer can play against the program. The draft presents only the trap. A hostile reader who knows Flusser can say: "Flusser gave you the answer. You quote him as if he had none." Precise wording: "wrote that the photographer, as a functionary of the camera, believes he chooses freely while he chooses only among the possibilities its program allows. Flusser's way out was to play against the program." This also helps the argument: the experiment is a way to play against the program. |
| 2.3 | "In every function of the apparatus, he wrote, the functionary and the apparatus merge." | VERIFIED (secondary only) | Araújo, *Intercom* 35/2 (2012), quoting Flusser, *Filosofia da caixa preta*, Relume Dumará 2002, p. 24: "em toda função dos aparelhos, funcionário e aparelho se confundem". | "se confundem" means "merge" or "become indistinguishable", so the translation is fair. I found no open primary copy. The dossier reports a variant wording in the Annablume 2011 edition, which I did not check. |
| 2.4 | "Without me, no model reached my thirteen elements. With my thesis, every one of them carried it." | NOT CHECKABLE (externally) | Internal experiment. It agrees with the body's own earlier paragraphs: 13 elements were in none of the 12 texts, and every writer with the thesis carried the core. | Internally consistent. "Without me" understates the result: the 13 elements were missing from the texts *with* the thesis too. That is stronger for the author, not weaker. |

The rest of the paragraph is opinion, so it was not judged.

## Part 3: Farocki (draft 13)

### The poem

| # | Claim | Verdict | Evidence | Correction or note |
|---|---|---|---|---|
| 3.1 | The 52 words of the poem are Ted Fendt's translation | VERIFIED | Grey Room 79 PDF (https://greyroom.org/media/files/grey79_pp093-095_farocki_final.pdf), p. 94. I compared the poem with the PDF text by script, ignoring whitespace and line breaks: identical, 52 words. | The source line begins "An actor says:". The poem leaves this out, which is fine. In Pantenburg's essay in the same issue (p. 82), the same passage reads "a single part" in place of "a single component". The draft follows Fendt, which is correct for a Fendt credit. |

### The credit line

"— Harun Farocki, 1968, filmed in *Inextinguishable Fire* (1969). Translated by Ted Fendt, *Grey Room* 79 (2020). © 2020 Grey Room, Inc. and MIT. Set as verse here."

| # | Claim | Verdict | Evidence | Correction or note |
|---|---|---|---|---|
| 3.2 | "Harun Farocki, 1968" | VERIFIED | Grey Room note: originally "Harun Faroqhi, 'Staubsauger oder Maschinenpistolen: Ein Wanderkino für Technologen,' *Film*, 12 December 1968". Harun Farocki Institut archive: *film*, 12/1968, pp. 1, 7. | Grey Room's "12 December" is probably a misreading of issue 12. "1968" is safe. |
| 3.3 | "filmed in *Inextinguishable Fire* (1969)" | VERIFIED, with a gap | Pantenburg, *Grey Room* 79, p. 82: the sequence, "initially part of the film *Untitled or: Traveling Cinema for Engineering Students* (1968, now missing), reappears unchanged in *Inextinguishable Fire* (1969)". | True as written. But it was first filmed in 1968. See 3.7. |
| 3.4 | "Translated by Ted Fendt, *Grey Room* 79 (2020)" | VERIFIED | PDF title page: "TRANSLATED BY TED FENDT"; "Grey Room 79, Spring 2020, pp. 93–95". | – |
| 3.5 | "© 2020 Grey Room, Inc. and MIT" | VERIFIED | PDF footer: "© 2020 Grey Room, Inc. and Massachusetts Institute of Technology". | "MIT" is a fair short form. A copyright notice is not a permission. Quoting 52 words of a 3-page text as a self-contained piece is a fair-use judgement for the author. This audit does not decide it. |

### The paragraph

| # | Claim | Verdict | Evidence | Correction or note |
|---|---|---|---|---|
| 3.6 | "[Harun Farocki] made the same point with a factory." | PARTLY (interpretive) | The film's theses, as Hans Stempel quoted them in 1969 (official Farocki site, https://www.harunfarocki.de/films/1960s/1969/inextinguishable-fire.html): "(2) Because of the growing division of labor, many people no longer recognize the role they play in producing mass destruction. (3) That which is manufactured in the end is the product of the workers, students, and engineers." | Farocki's point is about the division of labour and the responsibility of the people who produce. Flusser's point is about the apparatus programming its operator. The two are related, but they are not "the same point". Safer: "Harun Farocki made a related point with a factory." |
| 3.7 | "He [wrote that worker in 1968] and filmed him a year later in [*Inextinguishable Fire*]" | PARTLY | Farocki's own 1968 text, the source of the poem: "We prepared a film. ... we shot it on Ampex videotape ... An agitational spot at the end of the film puts it this way: An actor says: I am a worker ..." Pantenburg, p. 82: the sequence was first in the 1968 traveling-cinema film (now missing) and "reappears unchanged" in *Inextinguishable Fire*. | The worker was filmed in 1968, on video. The 1968 text is Farocki's report on that film. "Filmed him a year later" suggests that the first filming was in 1969. The poem's own source contradicts this, so it is the easiest point to attack in this part. Precise wording: "He wrote that worker in 1968 for a traveling cinema for engineering students, and a year later he put the same scene, unchanged, into *Inextinguishable Fire*, his film against napalm." |
| 3.8 | "*Inextinguishable Fire*, his film against napalm" | VERIFIED | German Wikipedia: the film "thematisiert die Herstellung von Napalm durch Dow Chemical und die Folgen ... im Vietnam-Krieg"; WDR, 1969, 25 min. Official film page: "You have to fight napalm where it is produced: in the factories." | – See link 25 for a better target. |
| 3.9 | "In the same scene, a student who believes the factory makes weapons does the same, and always ends up with a vacuum cleaner." | VERIFIED | Grey Room p. 94: "I think this isn't true and the factory is manufacturing submachine guns for Portugal. We could really use this evidence. So I take a single component home every day. ... it always ends up as a vacuum cleaner." Stempel (official site): "The same actor, each time at a washroom sink, introduces himself as a worker, a student, an engineer." | The student's motive is to get evidence, not to build something for home. "does the same" is fair. |
| 3.10 | "Then an engineer says that what gets made depends on the workers, the students and the engineers." | VERIFIED | Grey Room p. 94 (Fendt): "I am an engineer at an electronics company. ... What we manufacture depends on the workers, students, and engineers." | The English of the Stempel review on the official site reads "What we produce is the product of the workers, students, and engineers". The paraphrase follows Fendt, which is correct. The engineer also says that each object "can become" the other. The paraphrase leaves this out, which is acceptable. |
| 3.11 | "Farocki made that scene for engineers, the people who build the machines." | PARTLY (minor) | Grey Room text: a traveling cinema for the "Technology Campaign", shown at technical colleges and Htls to students. Official site: "Wanderkino für Ingenieurstudenten", aimed "at politicizing the students at the technical universities and schools of engineering". | The audience was engineering students. *Inextinguishable Fire* was a WDR television film for a general audience. Precise wording: "Farocki first made that scene for engineering students, the people who would build the machines." |
| 3.12 | "Farocki's target is the division of labour, workers who build parts without seeing the whole." | VERIFIED (as a reading) | The film's thesis (2), quoted above: "Because of the growing division of labor, many people no longer recognize the role they play in producing mass destruction." | The thesis supports the reading. Farocki's target is the division of labour *as it hides a part in mass destruction*. Napalm and Dow Chemical are the subject. |
| 3.13 | "Farocki feared a factory where nobody knew the purpose." | PARTLY | Thesis (2) says "many people", not "nobody". In the scene the engineer knows. The film names Dow Chemical, which knows exactly what it makes. | Precise wording: "Farocki feared a factory where the people who make the parts no longer see what they help to make." A hostile reader can turn the passage around. In Farocki's factory somebody at the top *does* know the purpose: the corporation. The draft's ideal ("the one who knows what is being built is a human", the workers do not see the design) has the same shape as Dow's position in the film. The draft names the tension. But "nobody knew the purpose" misstates Farocki, and the misstatement makes the tension look smaller than it is. |
| 3.14 | "My experiment did what the student did: it put the parts together and looked at what came out." | Analogy, not judged as a fact, but a risk | Grey Room: whatever the student does, "it always ends up as a vacuum cleaner". His method fails to show what the factory really makes. | A hostile reader can use the analogy against the experiment: in Farocki, putting the parts together at home does *not* reveal the truth. The engineer's line says the result depends on the people, not on the parts. Consider "My experiment asked the engineer's question: what gets made depends on who is there." Or keep the student and say that his method failed, and why yours differs. |

## Part 4: Carver and disclosure

| # | Claim | Verdict | Evidence | Correction or note |
|---|---|---|---|---|
| 4.1 | "Today the unedited manuscript is in print too, as *Beginners*, in his *Collected Stories*." | VERIFIED | Penguin Random House page for *Collected Stories* (LOA 195): "presenting Beginners, an edition of the manuscript of What We Talk About When We Talk About Love that Carver submitted to Gordon Lish". NYRB (linked as "edited"): the editors Stull and Carroll "include the manuscript version ... under the title Beginners". | "Unedited" is fair: the manuscript as submitted, before Lish's cuts. Strictly, it is an edition reconstructed by Stull and Carroll. The NYRB also confirms the sentence before it: "cut the total length of the book by over 50 percent ... ten stories had new titles and the endings of fourteen had been rewritten". |
| 4.2 | "Others [find no consistent penalty]." | PARTLY | NN/g, "When Should You Disclose AI Use? The PACED Framework" (25 September 2026): "Research does not show that AI disclosure consistently produces a negative reaction." It rests on Licenji and Hoxha, a systematic review of 47 studies (*Frontiers in AI*, 2026, doi:10.3389/frai.2026.1815243). Abstract: "AI provenance cues were not associated with a consistent 'AI penalty'". Disclosure evidence (10 studies) "was dominated by null or conditional findings". Also Purcell et al., *iScience* 2025 (doi:10.1016/j.isci.2025.114092): no penalty in a trust game. | Three issues. (a) "Others" refers to studies, but the link goes to a UX consultancy's summary, not a study. (b) The review that carries the claim is about *news*. (c) The same NN/g page reports that penalties are most likely where readers expect sincerity or personal voice, as in creative and interpersonal writing. A personal essay is close to that. Precise wording: "Others find no consistent penalty: it depends on the reader and on the kind of text." Link the Licenji and Hoxha review. |

## Part 5: links

All 42 links were opened. Links not listed below support the words that carry them.

| # | Words | URL | Problem | Better target |
|---|---|---|---|---|
| 25 | *Inextinguishable Fire* | https://de.wikipedia.org/wiki/Nicht_l%C3%B6schbares_Feuer | A German stub (four sentences) behind an English title. It supports "napalm", but it is the weakest link in the Farocki block. | The official film page, in English: https://www.harunfarocki.de/films/1960s/1969/inextinguishable-fire.html. It has napalm, Dow Chemical, the cast, WDR 1969, and the division-of-labour thesis that supports claim 3.12. |
| 22 | wrote (Flusser) | https://scielo.br/scielo.php?pid=S1809-58442012000200019&script=sci_arttext | Secondary: a 2012 article that quotes Flusser. The same page has a factual error: "Veio para o Brasil em 1920" (he came in 1940). A hostile reader who opens it sees the error next to the quotation. | No open primary text was reachable. Keep it, but cite the book in the Notes (*Filosofia da caixa preta*, Relume Dumará 2002, p. 24; first Portuguese edition Hucitec 1985; German 1983). Or link the Flusser Studies biography for the life facts. |
| 36 | find no consistent penalty | https://www.nngroup.com/articles/disclose-ai-paced/ | A secondary summary by a UX consultancy, linked where the text says "Others find". See 4.2. | https://doi.org/10.3389/frai.2026.1815243 (Licenji and Hoxha, systematic review). |
| 6 | Nietzsche | https://thesocietypages.org/cyborgology/2012/07/26/nietzsches-transformative-typewriter/ | A 2012 blog post that summarizes Kittler. It supports myopia and the typewriter, but it gives no year for when he began, except for a poem "in 1882". | The primary letter, BVN-1882,212 ("ich bin fast blind, und erst seitdem ich diese Schreibmaschine besitze ..."), or keep the blog as the source of Kittler's translation (see 1.4). |
| 33 | trust its author less | https://ideas.repec.org/a/eee/jobhdp/v188y2025ics0749597825000172.html | An index page, not the publisher. It supports the words ("Thirteen experiments consistently demonstrate that actors who disclose their AI usage are trusted less"). | The DOI: https://doi.org/10.1016/j.obhdp.2025.104405 |
| 7 | agreed with a friend | http://www.nietzschesource.org/#eKGWB/BVN-1882,202 | Supports the words. But it is plain http, works only with JavaScript, and opens the whole 1882 volume. The reader must find letter 202. | Acceptable. No better primary exists. Optionally name "letter 202, to Köselitz" in the Notes. |
| 39 | 2025 developer survey | https://survey.stackoverflow.co/2025/ai | Supports the number only as a sum (47.1 + 17.7 + 13.7 = 78.5 percent of 33,662 people who answered "Do you currently use AI tools in your development process?"). The draft says "in their work". Audit 3, row 17, raised this. Draft 13 still has it. | Same URL. Write "said they use AI tools in their development process". |

Links checked and fine (short evidence):

- 1, 3 manifesto: the first line of the body reads "This manifesto was written by humans and agents. The idea is mine." The `#the-goofy-way` anchor exists.
- 2 Willison, 8 May 2024: "Slop is the new name for unwanted AI-generated content".
- 4 *Phaedrus* (Jowett): "having the show of wisdom without the reality". Thamus is "the king of the whole country of Egypt".
- 5 Baudelaire (Mayne): "As the photographic industry was the refuge of every would-be painter". He wrote "the photographic industry". Audit 1, row 16, noted this. It is minor.
- 8 Cornell LII: *Burrow-Giles v. Sarony*, March 17, 1884. The finding: "posing the said Oscar Wilde ... selecting and arranging the costume ... arranging and disposing the light and shade".
- 9 Wikipedia: *Burrow-Giles*.
- 10, 17 Copyright Office guidance: it cites *Burrow-Giles*. "these prompts function more like instructions to a commissioned artist".
- 11, 18 Copyright Office report, Part 2: it cites *Burrow-Giles*. "prompts do not alone provide sufficient control". "Human authors are entitled to copyright in their works of authorship that are perceptible in AI-generated outputs, as well as the creative selection, coordination, or arrangement ... or creative modifications".
- 12 Wikipedia: Rubens "running a large workshop in Antwerp".
- 13 National Gallery, Keith, *Technical Bulletin* 20 (1999), abstract: "Landscape or animal painters might work on the background ... he might merely retouch a work painted by his assistants".
- 14 Sainsbury, *Original Unpublished Papers*: Rubens's list of 1618 for Sir Dudley Carleton, "Ambassador of the most serene King of Great Britain". The list reads "Original, by my hand", and also "commenced by one of my pupils ... but all retouched by my hand".
- 15 NYRB: the counts (see 4.1).
- 16 Penguin Random House: see 4.1.
- 19 Perseus, *Theseus* 23.1, and 20 Wikipedia, Ship of Theseus.
- 21 Wikipedia: Flusser.
- 23 harunfarocki.de: the official site.
- 24 Harun Farocki Institut archive: the 1968 *film* record.
- 26 Grey Room 79: the Fendt translation (see 3.1).
- 27 to 32 Nature, USC, Aberdeen, Bristol, Nature AI policy, Springer Nature: the wording checked in audit 3 is still on the pages ("unacknowledged copying or an attempt to misattribute original authorship"; "Human accountability is non‑transferable"; Green row "Clearly describe use and confirm author accountability"; USC "represented as the student's work"; Aberdeen "without appropriate acknowledgment"; Bristol "when it is not part of the assessment task").
- 31 Liang et al., arXiv 2304.02819 (Stanford): "seven widely-used GPT detectors"; "average false positive rate: 61.22%"; "89 of the 91 TOEFL essays (97.80%) are flagged ... by at least one detector". Note: there were 91 essays.
- 32 Li et al., EMNLP 2024: disclosure "decreases the average quality ratings for both argumentative essays and creative stories".
- 35 Doshi and Hauser (PMC): "N = 293 participants ('writers')".
- 37 Cambridge: "even short sections (87% extremely negative)".
- 38 Wikipedia: Dialectical materialism.
- 40 Wikipedia: Darcy Ribeiro.
- 42 pt.wikipedia: *O Povo Brasileiro*. The link carries only the title. Note: no link supports the paraphrase that follows ("the same ideology that convinces the masters also shapes the minds of the oppressed ..."). It was outside this audit's scope and was not checked.

## Corrections, most severe first

1. **Farocki, 3.7.** "wrote that worker in 1968 and filmed him a year later" is contradicted by the poem's own source. Farocki's 1968 text reports that the scene was already shot on video in 1968, and it reappeared unchanged in 1969. Fix: "He wrote that worker in 1968 for a traveling cinema for engineering students, and a year later he put the same scene, unchanged, into *Inextinguishable Fire*, his film against napalm."
2. **Farocki, 3.13 and 3.14.** "Farocki feared a factory where nobody knew the purpose" misstates the film: "many people no longer recognize the role they play". In the film the corporation knows. A hostile reader can say that the draft's factory, with one knower at the top and workers who do not see the design, has Dow's shape. The student analogy also backfires: his assembly never reveals the truth. Fix the sentence ("where the people who make the parts no longer see what they help to make"). Reconsider the student analogy, or address it head on.
3. **Flusser, 2.2.** The paragraph gives Flusser's trap without his exit ("Freedom is playing against the camera"). Fix: say that he described the functionary, and that his own answer was to play against the program. This strengthens the paragraph.
4. **Nietzsche, 1.4.** The quoted words match neither the German nor any published translation word for word. Fix: quote Kittler's English exactly ("our writing tools are also working on our thoughts"), or mark it as your own translation.
5. **Disclosure, 4.2.** "Others find" is linked to a consultancy summary. The review behind it is about news, and the same page says the penalties are worst for personal writing. Fix: "Others find no consistent penalty: it depends on the reader and on the kind of text." Link Licenji and Hoxha (doi:10.3389/frai.2026.1815243).
6. **Farocki, 3.6.** "made the same point" is too strong. Use "a related point".
7. **Links 25, 22, 6, 33.** Replace the German Wikipedia stub with the official film page. Note the SciELO article's error, or move the book citation to the Notes. Optionally use the primary Nietzsche letter (BVN-1882,212) and the OBHDP DOI.
8. **Farocki, 3.11.** "for engineers" becomes "for engineering students".
9. **Carried over from audit 3 (link 39).** "in their work" becomes "in their development process".
10. **Credit line, 3.5.** "© 2020 Grey Room, Inc. and MIT" is accurate. It is not a permission, and fair use is the author's call.

## Gaps

- No primary copy of Flusser's *Filosofia da caixa preta* or *Towards a Philosophy of Photography* was reachable: one host had a bad certificate (not bypassed), and one copy returned 404. Claims 2.2 and 2.3 rest on scholarly quotations (Araújo 2012, Levi Strauss in Flusser Studies) and on Wikipedia.
- I did not see the German wording of the worker's or the engineer's lines, or the film's English subtitles. "depends on" (Fendt) and "is the product of" (Stempel review, translated on the official site) may render the same German phrase.
- The Kittler book itself (p. 200) was not opened. His translation is known here only through Selinger's quotation.
