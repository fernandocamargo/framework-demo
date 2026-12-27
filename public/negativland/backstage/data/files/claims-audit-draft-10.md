# The check of the claims in draft 10

2026-12-27 (#2341). **All 16 corrections are in draft 10, after his yes (O and P: #2344, the other 14: #2345).**

It covers the new passages (draft-10-new.md). The rest of the text is draft 9, which is online. Its check is in [claims-audit-draft-8.md](claims-audit-draft-8.md) and the later files.

## The method

1. Each source was read again: papers, pages, posts and READMEs. For the thread on the library, the reading also covered the model page, the transcripts and the draft of the article in the public repository of its author.
2. Two auditors, from two different companies, checked the new passages. The first had all the sources, and only the long page of Mitsua Likes was cut. The second had the long ones cut (the paper on energy, phi-1, the article on Schönau).
3. Each problem in the table was then read in its source by hand. The auditors also reported points that are not problems. They are below.

## Corrections

| | Now | Correction | Why |
|---|---|---|---|
| A | They deleted 87.5% of its specialised neurons, and they trained nothing. What was left, with a single example of maths to look at, solved 16 of 24 problems that it had never seen. It is very early, as the thread says, and these are their own numbers. Then they asked it for a poem of six lines about a bakery at midnight. | They deleted 87.5% of its specialised neurons, and they did not train it again. One example of maths decided which neurons could stay. What was left solved 16 of 24 new problems. With three other examples, it solved 7, 8 and 10, and with no example, 5. It is very early, as the thread says, and these are [their own numbers](https://github.com/ParkingSoman/Cale_Experimentation/blob/main/demos/checkins/week4_programmable_pruning/x_article.md). Then they asked another cut for maths for a poem of six lines about a bakery at midnight. | WRONG. The text joins two different small models. The one with 16 of 24 saw one example (`math_6b_k1`). The one that got stuck on the poem saw 16 (`6b_math`). CHERRY-PICKED too: 16 is the best of four single examples. |
| B | I am a developer who writes essays, so I know the feeling. | I am a developer who writes essays, so I know the feeling. The cut that they made for creative writing finished the poem. | INCOMPLETE. The same test has a second result, and it helps the idea: the specialist for writing did it. |
| C | They ran the grid for 29 years. This year they [leased it](https://www.solarserver.de/2026/06/30/schoenauer-ews-verpachten-stromnetz-an-badenova/) to a bigger operator, a public one, because it had become too hard for a small one. | They ran the grid for 29 years. From January 2027, a bigger operator [leases it](https://www.solarserver.de/2026/06/30/schoenauer-ews-verpachten-stromnetz-an-badenova/), a public one, because it had become too hard for a small one. | WRONG. They announced the lease in June 2026. It starts on 1 January 2027. |
| D | So the citizens collected 5.7 million marks, | So the citizens collected 5.7 million marks, with help from all over Germany, | NOT EXACT. taz says that they got the money thanks to support from the whole country. |
| E | Researchers at Stanford took [about a million real questions](https://arxiv.org/abs/2511.07885), of the kind that people bring to a chatbot, and gave them to models that can run on a good laptop. Together, those models gave a good answer to almost 89 of every 100. The best one alone, to about 71. | Researchers from Stanford and Together AI took [about a million questions](https://arxiv.org/abs/2511.07885), half of them from real conversations with a chatbot, and gave them to models that can run on a very good computer at home. For almost 89 of every 100, at least one of those models had a good answer. The best one alone, for about 71. | NOT EXACT. Only half of the questions come from real conversations. "Together" sounded like one system, and the number counts the questions that at least one model could answer. The study used an Apple desktop, and no laptop. |
| F | In the same study, a laptop gets less out of each watt than a data centre does, with the same model. | In the same study, the home computer gets less out of each watt than a data centre does, with the same model. | WRONG. The machine was a Mac Studio, a desktop. |
| G | And a good laptop is a privilege. | And a computer like that is a privilege. | It follows from E and F. |
| H | If every question went to the smallest model that can answer it, the study says, the energy could fall by up to 80%, in the best case. | If every question went to the smallest model that can answer it, and not to the biggest one in the cloud, the study says, the energy could fall by 80% in theory, and by 40% to 65% in a more realistic case. | MISLEADING. 80.4% needs a perfect choice for every question, and it compares with a cloud that always uses the biggest model. |
| I | a common kit of 32 gigabytes of memory cost [about 120 dollars](https://wccftech.com/roundup/memory-crisis/) in the United States. In December 2026, it costs 684. The factories prefer to make memory for the data centres of AI. | a common kit of 32 gigabytes of memory cost, on average, [about 120 dollars](https://wccftech.com/roundup/memory-crisis/) in the United States. In the middle of December 2026, it cost 684. The factories [prefer to make memory for servers](https://www.trendforce.com/presscenter/news/20260930-13258.html), because AI pays better. | NOT EXACT. Both prices are averages, and the second one is from 14 December. The sentence on the factories had no source. |
| J | Inside the contracts, 6 of 8. | Inside the contracts, with a program that checks the work and asks for repairs, 6 of 8. | INCOMPLETE. The setup with 6 of 8 has the contracts and also this loop. The plain agent has no loop. |
| K | The expensive models got everything right in both ways, and there the contracts only made it cheaper. | The big commercial models got everything right in both ways, and there the contracts only made the work cheaper, faster and shorter. | NOT EXACT. Two of those four models are everyday ones. The time and the number of lines also fell. |
| L | it did better than models ten times its size, | it did better than most models ten times its size, | NOT EXACT. One model of 16 billion, WizardCoder, did better in the same test. I found this one. The two auditors did not. |
| M | a group in Berlin [collects pledges] | a group around a non-profit in Berlin [collects pledges] | NOT EXACT. The group is a coalition, and the non-profit in Berlin looks after it. |
| N | By their own numbers, a shared server makes about three times more text than a machine at home, with the same electricity. | By their own estimate, a shared server would make about three times more text than a machine at home, with the same electricity. | NOT EXACT. No server exists yet, and the page calls most of its figures estimates. |
| O | He also says that it is experimental, and that not everything works yet. | With a real browser, the difference is much smaller, and the memory is almost the same. [He publishes that too](https://github.com/Thimorrow/bloodwright), and he says that it is experimental, and that not everything works yet. | INCOMPLETE. A hostile reader finds this in his README: 342 MiB against 345 with a real browser. It is also to his credit. |
| P | thousands saw his post in one day. | his post had thousands of views in one day. | NOT EXACT. X counts views, and not people. |

## Reported, and not a problem

- "Each on a single graphics card": the README does not say it, but [the public record of the pilot](https://github.com/fernandocamargo/contracts-experiment/blob/main/records/pilot-2.md) does. Each model ran on its own A40 pod.
- "Blood, a very new language": its repository on GitHub dates from 12 December 2026.
- "He wrote it in a few days": his post says it, and the repository starts on 25 December.
- "In Japan": [Automaton](https://automaton-media.com/en/nongaming-news/japan-first-certified-ethical-ai-image-generation-model-is-released-with-the-concept-of-a-cute-vtuber-at-art-school/) reports the model as the first of its kind in Japan.
- "And the water goes with the energy": the paper that the essay already links ([Making AI Less Thirsty](https://arxiv.org/abs/2304.03271)) counts the water for the cooling and for the electricity.
- "In Neuquén": the source is in "Freedom's Waiting", earlier in the essay.
- "Eight graphics cards": they were A100, the kind for data centres. The sentence is still true.
- "GPT-3.5 wrote a part of its textbooks": it wrote all the synthetic ones. The rest came from the web.

## Not checked

- Nobody repeated the experiments of the thread, of phi-1 or of Bloodwright. The text says whose numbers they are.
- The memories, the plans and the opinions are his.

## Again on the day of the release

- The article "The Library of Circuits": if it is out, the link in A must go to it, and its numbers must be read again. The link now goes to a draft in the author's repository.
- The counter of the group in Berlin. It was still at zero on 27 December.
- The price of memory, if the page has a newer month.
