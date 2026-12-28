# Editing tools before AI, and a fair comparison: the record behind "Content"

2026-12-25. For the section "Content" of draft 8 (#2117, #2118). He gave two guesses to test, and one rule for the comparison: whole process against whole process, never one click against one click.

How to read it: section 1 to 4 are facts from sources that were opened on 2026-12-25, except where a row says *secondary* (Wikipedia, or a review that reports it). Section 5 is measured here, on our own text. Section 6 is inference, and it is marked as such.

## 1. The track

"Content", Negativland, album *The World Will Decide* (2020), 3:56: [the band's topic channel](https://www.youtube.com/watch?v=I8jfn8k8vpM), [the album](https://en.wikipedia.org/wiki/The_World_Will_Decide). It is the same album as "Anything Else".

## 2. The tools, from the oldest

The last column is the important one: what the tool can put into a text by itself.

| When | Tool | What is inside | What it can change by itself |
|---|---|---|---|
| 2nd century BC | The obelos of Aristarchus, in Alexandria | One scholar. A dash next to a line of Homer that he considered suspect, but did not want to delete ([Schironi 2017](https://grbs.library.duke.edu/index.php/grbs/article/view/15947)). Zenodotus used the sign before him. | Nothing. It marks. |
| 1852 | Roget's Thesaurus (*secondary*: [Wikipedia](https://en.wikipedia.org/wiki/Roget%27s_Thesaurus)) | One man's classification of words, begun in 1805 for his own use | Nothing. It offers words. |
| 1928 | [Plotto](https://archive.org/details/plottonewmethodo00cook), for fiction writers | A printed system of master plots and conflicts, with cross-references | It gives a plot, and the writer writes it. The oldest one here that proposes content. |
| 1961, 1971 | The first spelling checkers (*secondary*: [Wikipedia](https://en.wikipedia.org/wiki/Spell_checker)) | A list of 10,000 words, then the program SPELL | Nothing. It lists the words that are not in the list. |
| 1970s | [spell](https://www.cs.dartmouth.edu/~doug/spell.pdf), Unix | A list of about 30,000 words, rules for prefixes and suffixes | Nothing. |
| 1975 | Flesch-Kincaid grade (*secondary*: [Wikipedia](https://en.wikipedia.org/wiki/Flesch%E2%80%93Kincaid_readability_tests)), for the US Navy | Two averages: words per sentence, syllables per word | Nothing. It gives a number. |
| About 1980 | [diction and style](https://retro11.de/ouxr/43bsd/usr/doc/usd/32.diction/rm1), Bell Labs | diction: about 450 phrases, "a data base". style: a dictionary of about 350 words, suffix rules, and counts of word classes, with about 95% accuracy | Nothing. diction puts brackets around the phrase. A second program, explain, gives a replacement when you ask. |
| Written in 1981, published in 1983 | [Writer's Workbench](https://archive.org/details/bstj62-6-1891), Bell Labs (Macdonald) | A set of programs around diction and style, for proofreading and for style. The standard comes from people: heads of department named the best technical writers, and these named their best documents, 28 in total. An editor chose 34 more for training texts. | Almost nothing. The user can store a personal correction, and the program applies it. |
| 1981 | Grammatik, home computers (*secondary*: [Wikipedia](https://en.wikipedia.org/wiki/Grammatik)) | A list of phrases, after Writer's Workbench | Nothing. |
| 1982 to 1988 | [EPISTLE](https://bitsavers.org/pdf/ibm/IBM_Systems_Journal/213/ibmsj2103E.pdf) and [CRITIQUE](https://aclanthology.org/A88-1027/), IBM | A dictionary of 100,000 words and a full grammar. It builds the tree of each sentence, and it finds over 100 kinds of errors. | Nothing. It proposes a correction and explains it. |
| Early 1990s | [AutoCorrect](https://www.wired.com/2014/07/history-of-autocorrect/), Microsoft Word | Static lists: corrections, exceptions, words never to suggest. An intern of 19 compiled and edited them. Later it became statistical. | **One word, without a question.** The space bar starts it. It is the first one found here that does this. |
| 1997 | The grammar checker of Word ([Dale and Viethen 2021](https://www.cambridge.org/core/product/E1B54FD65963E65D46EF440B5A13F186/core-reader)) | The team of EPISTLE, now at Microsoft. Full parsing, the first that was widely available. | It proposes a correction of a word or a construction. |
| 2003 | [Repetition detector](https://aclanthology.org/E03-1003/), ETS, for student essays | See section 3 | Nothing. It marks the repeated words. |
| 2003 to today | [LanguageTool](https://dev.languagetool.org/development-overview) | Word classes, then rules in [one XML file per language](https://github.com/languagetool-org/languagetool/blob/master/languagetool-language-modules/en/src/main/resources/org/languagetool/rules/en/grammar.xml). For English: 142,853 lines, 5,584 rule elements (counted here). "Rules describe what errors look like." | It proposes a replacement. |
| 2009, 2012, … | Grammarly, ProWritingAid, StyleWriter, PerfectIt ([Dale and Viethen 2021](https://www.cambridge.org/core/product/E1B54FD65963E65D46EF440B5A13F186/core-reader)) | Hand-made rules in most of them. StyleWriter checks 50,000 words and phrases. ProWritingAid has a report for [repeated words that are near each other](https://prowritingaid.com/art/345/How-to-use...-The-Repeats-Check.aspx). | They propose a word or a phrase. |
| 2020 | [GECToR](https://arxiv.org/abs/2005.12592), Grammarly | A Transformer, trained on 9 million synthetic sentence pairs and about 534,000 real ones. It gives each word one of 5,000 tags: keep, delete, append, replace. | It proposes small corrections. It does not write a sentence freely. |
| Today | [Marlowe](https://authors.ai/marlowe/), for novels | Compares a manuscript with thousands of published novels: plot, pace, characters | Nothing. It writes a report. The company says that it never writes a word of the book. |

Two markets, one mechanism:

- **What anybody can buy, and fiction:** thesaurus, Plotto, Grammatik, Word, Grammarly, ProWritingAid, AutoCrit, Marlowe. The tools for fiction add measures of repetition, pace and genre.
- **Academic and professional:** Writer's Workbench, EPISTLE, CRITIQUE, the ETS system, PerfectIt, StyleWriter. The difference is the standard (who chose the good texts), not the mechanism.

## 3. His two guesses

**Guess 1: rules and lists in static files, lexical analysis, counts of constructions, pronouns and prepositions, and a tool that can point out redundancy.**

- **Right** for the first generation, and for a part of the tools of today. diction is one file of phrases. style counts pronouns (4.7% in its own paper) and prepositions (10.5%). LanguageTool still has its knowledge in one file.
- **Right about redundancy**, with a surprise. A count alone does not find it. In the ETS study, the number of occurrences alone reached a score (F) of about 0.3, and "is it a pronoun" alone was almost useless (0.04). Seven measures together, with the judgement of people, reached about 0.9.
- **Not enough** after 1982. EPISTLE, CRITIQUE and Word 97 analyse the full sentence. After 2020, Grammarly uses a neural network. So "before AI" is not a clean border.

**Guess 2: more sophisticated systems, with categories, human review and hierarchy.**

- **Right**, and people are in more places than he guessed:
  - The standard of Bell Labs: 28 documents, chosen by people.
  - ETS: two expert graders marked 296 essays, and the program learned from them. Their agreement was low (kappa 0.5). Of the repeated words that one of them marked, the other marked 55 or 56 percent. In the 40 essays where both saw repetition, they mostly marked the same words.
  - The [Penn Treebank](https://aclanthology.org/J93-2004/): a program gives the word classes and the trees, and people correct them, at more than 3,000 words per hour.
  - [CoNLL-2014](https://aclanthology.org/W14-1701/): 1,414 student essays, corrected by hand by English instructors, with 28 categories of error.
  - AutoCorrect: an intern.
- **Hierarchy** is real too: the tree of a sentence (CRITIQUE, Word 97), and the groups of words in a thesaurus.

## 4. How many marks, and what the rules say

- [Grammarly Premium on ten published papers](https://pmc.ncbi.nlm.nih.gov/articles/PMC11327564/) in linguistics (2024): 3,400 marks, 340 for each paper (from 218 to 512). Of the 1,196 marks for correctness, 57 were true errors (4.8%).
- [CoAuthor](https://arxiv.org/abs/2201.06796) (2022), people who write with GPT-3: 11.8 requests in each session, 418 words, 72.3% of the suggestions accepted, and 72.6% of the text from the person.
- [Jakesch and others](https://arxiv.org/abs/2302.00560) (2023), 1,506 people: an assistant that preferred one opinion changed what they wrote, and also what they answered later in a survey.
- [Elsevier](https://www.elsevier.com/about/policies-and-standards/generative-ai-policies-for-journals): basic checks of grammar, spelling and punctuation need no declaration. Substantive changes to sentences or to the organization do.
- [Amazon KDP](https://kdp.amazon.com/en_US/help/topic/G200672390): a text that a tool created is AI-generated, "even if you applied substantial edits afterwards". A text that you created and a tool refined is AI-assisted, and needs no notice.

## 5. Measured here

**Two tools on draft 7** (5,694 words, links removed):

| Tool | Marks | Notes |
|---|---|---|
| The 1980 list: 440 patterns and 23 exceptions from [appendix 2 of the manual](https://retro11.de/ouxr/43bsd/usr/doc/usd/32.diction/ap2), matched by a short script written here | 39 | "which" 10, "very" 6, "one of the" 5, "make a" 4, "actual" 3, "all of" 3, and eight more with 1 each |
| The checker of macOS 26.5.1, British English | 35 | 33 for spelling, 2 for grammar. None was an error: names, foreign words, three rare words. |

**Accept everything.** The first replacement of each mark was accepted, and the checker ran again until it had no replacement.

- Round 1: 22 changes. Round 2: 0. The other 13 marks have no replacement.
- Canindé → Canine. Audálio Dantas → Audio Qantas. Claudionor → Claudio nor. *Hiato* → Haiti. Bandeira → Bandar. Combahee → Combat. Zanon → Canon. *Despejo* → Deeps.
- The two changes for grammar put two errors into correct sentences ("their praxis do not touch", "the tables off the food court").

**The process of this text**, from the first voice note (#1397, 11 December) to draft 7 (25 December):

- 80 messages from him about this piece, about 6,900 words in the English translation. Decisions by button are in the 80.
- Seven drafts. Between each two of them, sentence by sentence:

| Step | Same | Reworded | New | Removed | Blocks moved | Changes, sum of the last four |
|---|---|---|---|---|---|---|
| 1 → 2 | 36 | 42 | 256 | 193 | 24 | 515 |
| 2 → 3 | 19 | 21 | 428 | 295 | 19 | 763 |
| 3 → 4 | 350 | 36 | 79 | 101 | 52 | 268 |
| 4 → 5 | 419 | 11 | 29 | 51 | 33 | 124 |
| 5 → 6 | 195 | 88 | 129 | 179 | 38 | 434 |
| 6 → 7 | 176 | 91 | 148 | 149 | 66 | 454 |

- The whole process: the 268 sentences of draft 1, and 2,558 changes after it. That is about 2,800 for 80 messages, or 35 for each message. Word by word, the six steps have 16,549 words in and 14,402 words out. If one cycle replaces, adds or removes one word, that is about 32,000 cycles with draft 1, or about 400 for each message.
- The last step had two messages from him, with 83 words. Word by word, that step has 3,321 words in and 4,222 words out.
- Method: a sentence is "reworded" when at least 60 percent of its words match a sentence of the draft before. A block is a jump in the order. A sentence with ten changed words counts one time, so the sum is a floor. "New" means new against the draft before. It does not mean that the agent invented it: many are his own words from the log.
- Who the words of draft 7 come from: at least 60% from him, 22% research, 17% the agent ([draft-7-changes.md](draft-7-changes.md)). Each sentence has one source, and its words are counted. By number of sentences: 55%, 20% and 25%.

## 6. The comparison (inference)

1. **Order of magnitude.** One cycle of a checker is one mark and one human decision. For an agent, the same unit is one message of his and all the changes that answer it.

   | One message of his stands for | If a cycle can change a whole sentence | If a cycle can change one word |
   |---|---|---|
   | On average, in the whole process | 35 cycles | about 400 cycles |
   | In the last step (two messages) | 227 cycles | about 3,500 cycles |

   So one message stands for tens to thousands of cycles. His "1000" is inside this range, in the upper half. It is an example that holds, not a measurement. The numbers are net changes between saved drafts, so they are a floor. A block that moves counts as words out and words in, so the column of words is the generous one. Without the moves, the last step is still about 2,000 for each message.
2. **The size is not the only difference.** A checker alone reaches a point where it has nothing more to offer: here, after one round. A thousand rounds give the same text as one. A thousand cycles with a checker can end near a text like this only when the person writes between the cycles, and then the person is the source of the words.
3. **So the roles change.** With a checker, the person writes and the machine marks. With an agent, the machine also writes, and the person marks.
4. **What this does to the sentence in the second article** ("it is one loop at different speeds", article.md): it stays true for the loop of proposal and decision. It needs an addition: who brings the proposals. The section says it in the voice of the agent, and it does not change the published article.
5. **The risk is on the side of attention.** With a checker, each change has its own decision. With an agent, one yes can cover hundreds of changes. The marks around each new sentence in the working copy (#2116) are the answer to that, and they are the old dash of Aristarchus, turned to the machine.
6. **The count of words has a limit.** In Saramago's [*The History of the Siege of Lisbon*](https://en.wikipedia.org/wiki/The_History_of_the_Siege_of_Lisbon), a proofreader adds one word, "not", and the book tells another history.

Limits of the measurement: it is one text and one person. The checker of macOS is weak, and Grammarly was not run on this text, because the draft would go to an outside service. The number of messages has some messages about the title or the process. An agent also runs many internal steps for each turn, and these are not counted.

## 7. Not found, or not verified

- One of the two research runs (the consumer tools) ended without a report, so that part has only the sources that were opened here.
- **Found later the same day:** the policy of Springer Nature. The live site still answers 503 in a normal browser too, so this comes from the copy of the web archive: [Nature Portfolio, 3 December 2026](https://web.archive.org/web/20261203200941/https://www.nature.com/nature-portfolio/editorial-policies/ai). The page of [Springer](https://web.archive.org/web/20261213210849/https://link.springer.com/brands/springer/journal-policies) has the same framework. The policy goes by the level of risk and not by the type of tool. To polish the language with a language model is the lowest level: it is permitted, and disclosure is encouraged. The page does not name classic spelling checkers, so the sentence "nobody asks you to confess" keeps the source of Elsevier. It is not in the text.
- No study was found that counts how many suggestions of a classic checker a writer accepts in a real text. The nearest one is [R3](https://arxiv.org/abs/2204.03685) (2022, with people from Grammarly), with a language model behind it. In the first round it offered about 6 edits for each document, and people accepted about half. These two numbers come from a research agent and were not checked in the paper.
- The history of printers' correctors (Hornschuch, 1608) and of the first academic essay graders (Page, 1966) has only secondary sources here. They are not in the text.
- The default distance of the ProWritingAid report for repetitions is not public in its help pages.
