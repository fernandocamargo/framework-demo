# Notes: from criticism to proposals

**Source:** voice note #2336, and the post that he sent after it, #2337. Both on 2026-12-27, in the curator session. The full translation, the flagged words and the original are in the owner log [cut, 3 words: safety].

**Status:** he decided on a revision of the published essay (#2338). The draft is draft-10.md, with its [changes](draft-10-changes.md). The essay online is not changed.

**His reason:** the essay has much criticism, and maybe not so much proposal.

## His points

1. **The framework is already a proposal, beyond programming.** It is a proposal about reality. With contracts, much simpler models can do much more, and such models already exist as open source.
2. **A smaller model still.** A model knows a very wide universe. Train a very simple one a little on the framework, and a tiny part of its capacity may be enough for the same work.
3. **Models that run at home.** People could have their own models on their own machines. He sees this first in development, and thinks that it applies to everything. The energy is still a problem, and he says so. But there would be much less demand for the cloud, which uses resources like water, and nobody would need the computing power that "only big empires have".
4. **Models for one craft.** Artists, for example, could create their own model, only for illustration or design. It does not need to know mathematics, physics or history. It can be as niche as they need.
5. **Popular hardware.** The discussion to start: not the speculation around NVIDIA, but how to make the hardware popular. Not everybody needs a power plant at home. A community invests, shares the price and the maintenance, and has full autonomy. It is not a product and it is not for sale. It answers a demand that is legitimate, and it gives resources back to the people who produced the knowledge, so that they can continue: to make a living, or for passion.
6. **The process and the result.** He thinks that his friend got it wrong. The friend has a bit of a fetish for the process and the tool, and most people care about the result. They want the capacity to do more in quality, not in quantity. His own case: he had his idea about eight years ago. Without a language model he would probably have died before he built it, because he needed many more hands.
7. **The 15-year-old.** A kid at home made his own version of Playwright in Blood, a new language, with much less memory. The point is not that the kid is right. The kid had the idea, and many experienced people did not. Many people would be happy to leave this kid out. It could be his daughter tomorrow, with an idea that shakes the world and nobody to listen.

## Limits that he set

[cut, 16 words: the privacy of another person]
- The author of the port is a minor. Use only what he made public himself: his name, the post and the project. Link the post. Add no other personal details.

## What the published essay already has (suggested)

| Point | Passage in the essay | What it gives |
|---|---|---|
| 5 | "Freedom's Waiting": the ceramics factory in Neuquén, and "We only needed to organise" | The example is there. The proposal is what comes after it. |
| 3, 4, 5 | "Freedom's Waiting": how to make the models "democratic and popular" | The essay asks for it and does not say how. |
| 7 | "This Is Not Normal": Leidecker, on sampling and the light in the head of a 12-year-old | A direct bridge to the 15-year-old. |
| 7 | "Endscape": "who could not speak before, and can now?" | The kid is one answer to the last question of the essay. |
| all | "Endscape": "I do not know how to do it" | A revision would have to agree with this sentence, or mark the change. |

## Where the new points and older texts pull apart (suggested, his to decide)

- **Water.** The essay compares the water of AI with the irrigation in Brazil, and AI is the smaller number. Point 3 says that the cloud uses water "absurdly". Both can be true, but a reader will put them side by side.
- **Who owns the simple models.** In #1501 the companies keep the models and give the simple ones almost for free, as an exchange. In point 5 a community owns the machine. These are two proposals. They can also be two steps.
- **The theft.** A small model that starts from an existing open model still comes from the same taken work. A model that artists train only on their own work does not. Point 4 is the stronger case, if it is possible to build it from zero.

## Evidence

**Point 1 has a counted result of his own**, from the contracts experiment, 16 December 2026 (scoreboard):

- Two open models of middle size, gpt-oss 20B and qwen3-coder 30B. With contracts they passed 23 of 24 runs in full. As plain agents they passed 4 of 24.
- The limits: four tasks of one service. On three harder tasks, no run passed in full.
- The models ran on rented machines. It is not a proof for a laptop at home.
- With the more capable everyday models, a small pilot found no difference in quality. So the gain is for the simpler models, and that is his point.
- The experiment is about the Go framework. A text must not use it as proof for the React framework.

**Not checked yet.** Each of these needs a source before it goes into a text:

- Point 2: that a small model with a little training on the framework does the same work. The plan for a test exists (n2-adapter) and has no result. He read about this the day before, and the text that he read is not known.
- Point 3: the water and the energy of a model at home against the same work in a data centre. Shared machines can be more efficient for each answer. This is the first objection that a reader will have.
- Point 4: a model for one craft, trained only on work with permission. Look for real cases, and for how much data and money they needed.
- Point 5: communities that own their computers together. Look for real cases, and for cooperatives of energy or internet as older examples.

## The 15-year-old's port (point 7)

Read on 2026-12-27: [the post](https://x.com/thimorrowr/status/2136869712935924174) of 26 December [cut, 7 words: the privacy of another person] and [the repository](https://github.com/Thimorrow/bloodwright). [cut, 14 words: the privacy of another person] The name is Bloodwright.

**What he made, in his own words and numbers:**

- It has its own browser driver, test runner and MCP server, for Chromium, Firefox and WebKit. The tests stay in TypeScript, with the import of `@playwright/test`. He worked on it "over the past few days".
- His benchmark: 32 TypeScript tests that start no browser, 20 runs each, warm cache.

| | Playwright | Bloodwright | Difference |
|---|---:|---:|---|
| Time | 2,258 ms | 523 ms | 4.3 times faster |
| Memory of the runner | 348 MiB | 63 MiB | 82% less, about 5.5 times |
| Memory of the MCP server | 134 MiB | 5 MiB | about 27 times less |

- With real browsers the difference is smaller. In the README, a suite of six tests takes 633 ms against 1,134 ms with one worker, and 629 ms against 925 ms with two.
- He ran 190 of Playwright's own test files, unedited. In the view that the page of the project shows first, 3,482 of 3,523 tests passed.

**How to say it right:**

- "10 times less memory", from the voice note, fits neither number. Use 82% less for the runner, or 27 times less for the MCP server, and say which one.
- They are his own measurements. Nobody else checked them, as far as these pages show.
- He is honest about the limits, and the text must be too. The README calls it alpha, "neither a finished product nor a complete port".

**What a reader can answer (suggested):**

- The community did listen to him. On the next day the post had about 12,900 views and 315 likes. So he is not an example of a person whom nobody heard. He is an example of what a kid can do when the gate is open. The daughter in the voice note is the other half: the one who may find it closed.
[cut, 48 words: the privacy of another person]

## Questions for him, only when he takes this up

1. Is it a revision, or the next piece?
2. In point 5, is "cooperatives" the word that he used? The recording is unclear there.
3. Does the text name the author of the port, or does it only link to the post?

[The file goes on here, with notes for the next revision. They come with it.]
