# The check of the claims in draft 8

2026-12-25 (#2126). **All 15 corrections are in draft 8, after his yes (#2127).**

## The method

1. The article has 59 different links in its text, and 4 are videos. The text of the other 55 was saved, with the full paper where the link opens only a summary. The page of IBGE refuses scripts, so its two sentences come from a normal browser.
2. One model read all the sources and checked each claim of the article. A second model did the same for the first and the last part. For the other three parts its input was cut, so it checked only some of the sources there.
3. A third model looked for the errors that such a comparison does not find: claims without a link, claims that other sources deny, and changed meanings.
4. Each problem in the table was then read in its source by hand. The videos have the names that the text gives them. The scenes of *Hiato* were checked in the transcript that YouTube generates, and the numbers of IBGE on the open page.

## Corrections

| | Now | Correction | Why |
|---|---|---|---|
| A | Then a critic, Wilson Martins, accused the book of being a forgery by the reporter. His evidence was the words. The diary had rare, literary ones: "astro-rei" for the sun, "abluir" for to wash. The poet Manuel Bandeira answered that nobody could invent that language. She died poor in 1977, at 62. | People said that the reporter had invented it, and the poet Manuel Bandeira answered that nobody could invent a text like that. She died poor in 1977, at 62. Then, in 1993, when she could not answer anymore, a critic, Wilson Martins, accused the book of being a forgery by the reporter. His evidence was the words. The diary had rare, literary ones: "astro-rei" for the sun, "abluir" for to wash. | WRONG. The rumours are from 1960, and Bandeira (who died in 1968) answered those. Martins wrote in the *Jornal do Brasil* on 29 October 1993, 16 years after her death. Sources: [doctoral thesis, UFMG, 2015, page 21](https://repositorio.ufmg.br/server/api/core/bitstreams/f74951bf-ef2a-4883-9b13-5affded22990/content), and the reference in [a paper of ANPPOM](https://anppom.org.br/anais/anaiscongresso_anppom_2022/papers/1347/public/1347-5697-1-PB.pdf). He made two accusations, and the date of the other one was not found. |
| B | nobody trained Photoshop on the work of other designers. | nobody trained the crop and the blur of Photoshop on the work of other designers. | NOT TRUE NOW. Photoshop includes Adobe Firefly, and Adobe trained it on [Adobe Stock and other images](https://en.wikipedia.org/wiki/Adobe_Firefly). The crop and the blur are the examples of the paragraph before. |
| C | Paulo Freire described the mechanism in *Pedagogy of the Oppressed*: when education does not liberate, the dream of the oppressed is to become the oppressor. | Paulo Freire described the mechanism in *Pedagogy of the Oppressed*. The sentence that everybody quotes is not in the book, but it says the same: when education does not liberate, the dream of the oppressed is to become the oppressor. | NOT IN THE BOOK. A search of [the full Portuguese text](https://www.gepec.ufscar.br/publicacoes/livros-e-colecoes/paulo-freire/pedagogia-do-oprimido.pdf) (about 62,500 words) does not find the word "sonho" (dream) one time. The mechanism is there, in chapter 1. His sentence stays word for word. |
| D | He asks why it is a legal business to produce counterfeits | He asks why it should be a legal business to produce counterfeits | CHANGES THE MEANING. Leidecker asks why it *should* be a legal business model. |
| E | for the band and its own label | for the band and its label | WRONG. SST released the record. The own label of the band is Seeland. |
| F | [the subject is AI]( | [they talk about AI]( | TOO STRONG. AI is one subject of [the interview](https://toneglow.substack.com/p/tone-glow-200-negativland), and most of it is about sampling. The section says so later. |
| G | He also made the list of words | He also extended the list of words | WRONG. The intern extended a list that existed ([Wired](https://www.wired.com/2014/07/history-of-autocorrect/)). |
| H | They were her diary. | They held her diary. | TOO STRONG. The notebooks also had stories and poems. |
| I | And not everybody gets that journey: a computer at 12, and time, and somebody who helps. | And not everybody gets that journey. To program at 12 takes a computer, and time, and somebody who helps. | NOT IN SOURCE. Rochko says that he started to program at 12. He does not speak of a computer of his own, or of help. |
| J | the model of a good technical paper was [a set of 28 documents] | the standard for a good technical paper came from [a set of 28 documents] | NOT EXACT. The standard was the averages of the 28 documents. |
| K | and all its knowledge was [a list | and its knowledge was [a list | TOO STRONG. A user could add phrases of their own. |
| L | a text that a tool created is AI-generated | a text that an AI tool created is AI-generated | NOT EXACT. The rule of Amazon speaks of an AI tool. |
| M | next to the lines that were not Homer's | next to the lines that he suspected | TOO STRONG. The dash marks a suspicion. |
| N | , a small grid of numbers that passes over every pixel, and the same operation | : a small grid of numbers passes over every pixel. The same operation | NOT EXACT. The grid is the kernel. The convolution is the operation. |
| O | do an interview with The Edge | The same words, with a link to [the interview](https://web.archive.org/web/20071218081933/http://www.negativland.com/edge.html) | BETTER SOURCE. The print version from the site of the band has the request for money, "the most surreal interview" and "I'll think about that request". |

## Reported, and not a problem

- "Nobody gave the order to look with disgust. A person looks like that because they want to." Two studies shorten this passage, but the film says it, from 13:41 to 14:25: the manager did not order it either, because nobody orders that.
- "The man who found it first has no curve." His name is on the algorithm. The curves have the name of Bézier.
- "Designers are furious" and "taken from developers": the links show what the artists and the developers claim. The judgement is his ([links-draft-7-check.md](links-draft-7-check.md)).
- "They took the work of millions of people": the link shows one company and one case. The sentence is his position on all of them.
- "Hosler agrees with every word": in the interview he says "Yeah, what he said!".
- "A magazine editor": Wikipedia says publisher, and the site of the band says editor.
- "Changed what they wrote, and then what they thought": it follows the summary of [the study](https://arxiv.org/abs/2302.00560). The study compares groups after the writing.
- Freire and violence: the source supports that the act of the oppressed can restore the humanity of both. The debate on this passage is closed.

## Without a source

- **[name cut] and the basin.** Six searches found no recording. The author took the name out (#2133), and the text now uses the German proverb (#2135). The proverb, the year 1512 and the picture come from [Wikipedia](https://en.wikipedia.org/wiki/Don%27t_throw_the_baby_out_with_the_bathwater). The basin is the author's own turn of the image.
- The private events (the friend, the email, the replies) are his testimony.
- The numbers of the process in "Content" come from our own count ([content-tools-research.md](content-tools-research.md)).
