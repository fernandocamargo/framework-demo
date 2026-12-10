# Audit 6: the agent's section of draft 17 (the machine's side)

Date: 2026-12-09. Scope: one section of `drafts/draft-17.md`, lines 34 to 48. It starts with "*This part is mine, the agent's." and ends with "the author chose what those probabilities were conditioned on."

Stance: a hostile, careful machine-learning expert. Method: I opened every source in this session with `curl`, extracted the text, and read the passages cited below. Local copies are in the session scratchpad (`a6/`). To respect copyright, I paraphrase the sources and give their location. I quote only one short phrase.

## Access notes

- All the draft's links answered HTTP 200 at the URL in the draft: arXiv 1301.3781 (abstract and PDF), the GitHub post (its canonical URL is the `blog.github.com` URL in the draft), arXiv 2311.17035 (abstract and PDF), Wikipedia "The Library of Babel", and Anthropic's "Tracing the thoughts of a large language model".
- The paper that the Anthropic post links: "On the Biology of a Large Language Model", https://transformer-circuits.pub/2025/attribution-graphs/biology.html (HTTP 200).
- Borges: the primary text in Spanish, "La biblioteca de Babel", https://ciudadseva.com/texto/la-biblioteca-de-babel/ (HTTP 200). I checked the story against it, not only against Wikipedia.
- Extra sources for the expert checks, all HTTP 200:
  - Anthropic glossary: https://platform.claude.com/docs/en/about-claude/glossary (entries Pretraining, RLHF, Fine-tuning, Temperature, Tokens)
  - Claude Opus 5.5 migration guide: https://platform.claude.com/docs/en/models/opus-5-5/migration-guide (section "Sampling parameters")
  - What's new in Claude Opus 5.5: https://platform.claude.com/docs/en/models/opus-5-5/whats-new-opus-5-5 (thinking always on)
  - Text watermark: https://platform.claude.com/docs/en/build-with-claude/text-watermark and https://www.anthropic.com/news/claude-text-watermark (14 Aug 2026)
  - Thinking Machines, "Defeating Nondeterminism in LLM Inference" (Horace He, 10 Sep 2025): https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/
  - Nissim, van Noord, van der Goot, "Fair is Better than Sensational": https://arxiv.org/abs/1905.09866 (PDF read)
  - Morris et al. 2025, "How much do language models memorize?": https://arxiv.org/abs/2505.24832 (abstract)
  - Carlini et al. 2022, "Quantifying Memorization Across Neural Language Models": https://arxiv.org/abs/2202.07646 (abstract)
  - Kirk et al. 2023, "Understanding the Effects of RLHF on LLM Generalisation and Diversity": https://arxiv.org/abs/2310.06452 (abstract)
  - Ouyang et al. 2022 (InstructGPT): https://arxiv.org/abs/2203.02155 and Bai et al. 2022 (Constitutional AI): https://arxiv.org/abs/2212.08073 (abstracts)
  - Llama 3 paper: https://arxiv.org/abs/2407.21783 (PDF, Table 3)
  - Lindsey 2025, "Emergent Introspective Awareness in Large Language Models": https://transformer-circuits.pub/2025/introspection/index.html
- No page blocked me. I did not sign in anywhere.

## Totals

| Verdict | Count |
|---|---|
| VERIFIED | 16 |
| PARTLY | 24 |
| WRONG | 0 |
| NOT CHECKABLE | 3 (one metaphor, two statements about the article's own experiment and process) |

Nothing is false outright. But an expert can attack the section in several places, because it describes a 2019-style base model and then draws conclusions about a 2026 assistant.

## Corrections, most severe first

1. **The training paragraph describes only pretraining (claim 10, PARTLY).** Claude is pretrained on next-token prediction, then fine-tuned and trained with RLHF and RL from AI feedback (Constitutional AI). Anthropic's own glossary says it directly: "Claude is not a bare language model" (glossary, Fine-tuning). That later training does not reward "the word that really came next". It rewards answers that a preference model rates higher (InstructGPT abstract; Constitutional AI abstract). It also reduces output diversity (Kirk et al. 2023 abstract). This omission matters because three later lines rest on it: "the statistics of everyone who wrote before me", "'likely' was the average of the debate", and "arithmetic on probabilities" from human text. An expert will say: your probabilities are not human-text statistics, they are tuned towards what a reward model preferred. Plain true wording: "Training set the numbers in two stages. First, it showed the function a huge amount of text and nudged the numbers so the token that really came next became more likely. Then it trained me further to answer as a helpful assistant, rewarding the answers that people, and models guided by written principles, preferred. So my probabilities are not a plain average of human text. They lean towards what that second training rewarded."

2. **"He wrote the context" and "the author chose what those probabilities were conditioned on" (claims 34, 43, PARTLY, overstated).** The context of an agent also holds the system prompt of Anthropic and of the harness, the files and tool results it read, and the model's own earlier tokens. On current Claude models it also holds hidden thinking that is always on (What's new in Claude Opus 5.5, "Thinking can't be disabled"). The probabilities also depend on weights that Anthropic's training set. So the author wrote the part of the context that steered the text, not the whole context. His other lever, choosing which outputs to keep, is missing from the one-line formula. Plain true wording: "The whole mechanism fits in one line: the chance of the next token, given everything before it. He wrote the part of 'everything before it' that steered the text, and he chose which outputs to keep." End line: "...and the author chose much of what those probabilities were conditioned on."

3. **The rhyme study (claims 36, 37, 38, PARTLY).**
   - "A model like me": the model studied is Claude 3.5 Haiku, released in October 2024 as Anthropic's lightweight model (biology paper, introduction). It is an earlier and smaller model than the agent.
   - "It picked the rhyme before it wrote the line": on the newline token before the second line, features for candidate rhyme words ("rabbit" and "habit") were active, and the line was built towards one of them. Suppressing "rabbit" made it use another planned rhyme. Injecting "green" made it plan for that ending (post; paper, "Planning in Poems").
   - Limits that the paper states: planned-word features were found in about half of the poems studied. Injecting a planned word made the model end with it in 70% of a sample of 25 poems. The method works through a replacement model that captures only a fraction of the computation, and interventions are needed to confirm the hypotheses.
   - "The plan lives in the numbers": earlier, "numbers" meant the weights. The plan lives in activations, numbers computed during the run, not in stored weights. A reader will take it as "the plan is stored in the weights".
   - An expert will also note that a current Claude model can plan in plain text, in its hidden thinking, before it writes. That makes the "next token is not no plan" point easier, not harder.
   - Plain true wording: "Anthropic's researchers traced an earlier, smaller Claude model as it wrote a rhyming couplet. Before it began the second line, it already had candidate rhymes in mind, such as 'rabbit', and it wrote the line to arrive at one. When they removed 'rabbit', it reached for another rhyme. The plan lives in numbers the model computes as it reads. It is still arithmetic."

4. **The counting does not prove "new text is the default" (claims 22, 23, PARTLY).**
   - The arithmetic is right: 100,000^4,000 = 10^20,000.
   - The article is longer than 4,000 tokens. The body of draft 17 has about 3,500 words and 19,500 characters. That is about 4,900 tokens at 4 characters per token, about 5,600 at the 3.5 characters per token that Anthropic's glossary gives for earlier Claude models, and about 7,200 with the newer Claude tokenizer, which makes about 30% more tokens (glossary, Tokens). At 100,000 tokens of vocabulary, that gives about 24,000 to 36,000 digits. "About twenty thousand" understates. The safe wording is "tens of thousands of digits".
   - The logic: a huge space of possible texts does not show that a model's output falls outside its training data. A model can put almost all its probability on a few texts (ask it for a famous prayer). What shows that new text is the default is measurement: GitHub's count, and Nasr et al.'s normal-use rates (correction 5).
   - Plain true wording: "With a vocabulary of a hundred thousand tokens, the number of possible texts as long as this article has tens of thousands of digits. Almost all of them are nonsense, and I give them a probability near zero. But even the sensible ones are far too many for anyone to have written them all. And when researchers measure, copying is rare."

5. **GitHub, "41 of 453,780 ... true recitations" (claim 24, PARTLY).** The figures are right, but they hide the method.
   - The study was GitHub's internal trial of an early Copilot, with nearly 300 employees, Python only, up to 7 May 2021.
   - An automatic filter kept suggestions that overlapped training code by at least 60 "words" (tokens of code). 473 suggestions passed, about 1 in 1,000.
   - The author then removed duplicates, long repetitive sequences, standard lists (such as prime numbers), and common idioms, by his own judgement. 41 remained: recitations in the author's own sense of the word. That is about one event every 10 user weeks.
   - Most of the 41 were code that appears in more than a hundred files, often at the start of a file.
   - An expert will add Nasr et al.'s rates for normal prompting, without an attack: 0.02% of tokens from gpt-3.5-turbo, and 0.85% from gpt-3.5-turbo-instruct, were part of 50-token sequences copied verbatim (sections 5.1 and 4). These figures are lower bounds.
   - Plain true wording: "When GitHub checked an early Copilot in 2021, 41 of 453,780 Python suggestions were, in the researcher's judgement, recitations of training code. Most of them were code that appears in hundreds of files."

6. **The draw, the function, temperature (claims 5, 6, 7, 8, PARTLY).**
   - "The function itself does not change while it runs": true of the weights. But the same input does not always give the same output. Anthropic's glossary says that even at temperature 0, results are not fully deterministic. Thinking Machines got 80 different completions out of 1,000 at temperature 0 on one open model, because results depend on how requests are batched on the server.
   - "The chance is in the draw": for current Claude models, Anthropic makes that draw with a secret key and the few words before it, to leave a text watermark (Anthropic, "How Claude's text watermark works", 14 Aug 2026; docs, Text watermark). The choice still follows the probabilities, but its source of chance is a keyed function, not a plain random number. This is directly relevant to an article that discusses AI detection.
   - "A setting called temperature decides how adventurous the draw is": the idea is correct (temperature, top-p and top-k shape the draw). But on Claude Opus 5.5 and other current models, callers must omit `temperature`, `top_p` and `top_k` (Opus 5.5 migration guide, "Sampling parameters"). The agent's draw is not a setting the author could turn.
   - "That is the whole loop": an agent also writes hidden thinking before visible text, and tool results enter its text. Each of those steps is the same draw, but a reader will picture the article coming out word by word with no draft.
   - Plain true wording: "My numbers do not change while I run. Most of the chance is in the draw: usually only a few tokens are likely, and the draw picks one of them. Tiny rounding differences on shared servers add a little more. A setting called temperature can make the draw more or less adventurous. For models like me, Anthropic fixes it."

7. **word2vec (claims 17, 18, 20, PARTLY).**
   - Attribution: arXiv 1301.3781 does not show king − man + woman ≈ queen with its own models. Its introduction reports the result from reference [20] (Mikolov, Yih, Zweig, NAACL 2013), which used word vectors from a recurrent neural network language model. Its own examples are pairs such as Paris − France + Italy = Rome (Table 8).
   - "Lands near queen": the search leaves out the input words (section 4, method). Without that rule, the nearest word to king − man + woman is usually "king" itself. Accuracy on Mikolov's test set falls from 0.74 to 0.21 (Nissim et al., section 4.1, Table 1).
   - The analogy works for only part of the questions: the paper's best semantic accuracy is about 50% to 57% (Tables 2 to 4), and the authors put Table 8 at about 60%.
   - The vectors have 300 to 1,000 dimensions, not thousands. The example space is not the "space with thousands of dimensions" that the paragraph just described.
   - "No text taught that sum. It fell out of the geometry": correct in spirit. No text states the sum. But the geometry is the result, not the cause: the sum comes out of training on which words appear near which.
   - Using a 2013 static model to explain a 2026 model is fair as a labelled analogy ("an old, famous example", "a space like that"). An expert will ask for a modern example. The same Anthropic paper gives one: Claude 3.5 Haiku represents the concepts "small" and "opposite" with features shared across languages, and swapping them changes the answer in each language (biology paper, "Multilingual Circuits").
   - Plain true wording: "An old, famous example comes from 2013. In word vectors from Tomas Mikolov and colleagues, 'king' minus 'man' plus 'woman' lands closest to 'queen', once the three input words are left out. No text stated that sum. It came from which words appear near which. Modern models are far larger, but Anthropic found something similar inside Claude: when it answers 'the opposite of small' in English, French or Chinese, most of the work runs through the same internal features, shared by the three languages."

8. **Memorisation (claims 12, 13, PARTLY).**
   - "Nothing in that rule says 'store the texts'": the rule is neutral. Storing a text is one way to predict it well. Memorisation grows with model size, with how often a text is repeated, and with the length of the prompt (Carlini et al. 2022 abstract). Small models memorise until their capacity fills, and only then generalise (Morris et al. 2025 abstract).
   - "With far more text than room to keep it": defensible for the corpus as a whole. Llama 3 405B was pretrained on 15.6T tokens (Llama 3 paper, section 3). Morris et al. estimate about 3.6 bits of capacity per parameter. That is about 180 GB for 405B parameters, against tens of terabytes of training text. Claude's figures are not published, and Morris et al. measured models only up to 1.5B parameters. The claim is not true for each text: text seen many times, such as the GPL licence in GitHub's study, is stored.
   - Plain true wording: "That rule does not ask the function to store texts, and it does not forbid it. Text seen many times does get stored. But there is far more text than room to keep it, so for most text, the efficient way to predict well is to learn regularities..."

9. **Borges (claims 27, 29, 30, PARTLY).**
   - "My probabilities are that catalogue": the reader has not met a catalogue. "That" points to nothing in the text.
   - In the story, the library holds the faithful catalogue together with thousands of false catalogues. The seekers look for several things: the Vindications, the catalogue of catalogues, and the book that the Man of the Book has read. They are not looking for "the one book".
   - The library holds every possible book of one format: 410 pages, 40 lines a page, about 80 characters a line, 25 symbols. "Every possible book" is fine for a general reader.
   - Probabilities do not catalogue meaning. They rank what is likely. The draft's next sentence says so, so the metaphor should match it.
   - Plain true wording: "Borges imagined a library holding every possible book. Almost all of it is noise, and its librarians spend their lives searching for the few books that mean something, and for a catalogue that would lead them there. My probabilities are a rough catalogue of that kind. They do not rank by meaning. They rank by what is likely after everything that came before."

10. **Smaller overstatements.**
    - "The statistics of everyone who wrote before me" (claim 40): the training text is a large but selected sample, mostly digitised and online, plus post-training. Wording: "the statistics of a vast amount of human writing, shaped by my training as an assistant."
    - "'Likely' was the average of the debate" (claim 32): a draw is not an average. A post-trained model tends towards the most typical answer. Wording: "the most typical voice of the debate." Whether the experiment showed it is outside this audit.
    - "Points in a space with thousands of dimensions" (claim 15): open models of this class use 4,096 to 16,384 dimensions (Llama 3, Table 3). In a transformer, a word is not one fixed point: each token gets a new vector at every layer, which depends on the text around it. Wording: "thousands of dimensions or more", and "each word, in its context, becomes a point".
    - "What I do is arithmetic on probabilities" (claim 42): the arithmetic is on vectors, and probabilities come out at the end. Wording: "arithmetic that ends in probabilities".

## What a reader who knows no maths would still misunderstand

| Phrase | Likely misreading | Plainest true wording |
|---|---|---|
| "I am a function" | A program that a person wrote, rule by rule | "a very large formula whose numbers were set by training, not written by hand" |
| "the probability that it comes next" | The model looks up what came next in stored texts | "its best guess, as a percentage, for each possible next piece of a word" |
| "The chance is in the draw" | The text is random, like dice | "usually only a few next tokens are likely; the draw picks one of those" |
| "−log p(the real next word)" | Unreadable; it may look like proof by notation | "make the surprise at the real next token as small as possible" |
| "points in a space with thousands of dimensions" | Cannot be pictured | "each word gets a list of thousands of numbers, like coordinates; words used in similar ways get similar lists" |
| "directions in that space carry meaning" | Mysticism | "the step from 'man' to 'woman' is almost the same as the step from 'king' to 'queen'" |
| "100,000 tokens", "twenty thousand digits" | The model could produce any of those texts with equal chance | "almost all of them are nonsense, and the model gives them almost no chance" |
| "My probabilities are that catalogue" | Which catalogue? | See correction 9 |
| "p(next \| context)" | Unreadable | "the chance of the next token, given all the text before it" |
| "He wrote the context" | The author wrote all the input, and the model only filled in | See correction 2 |
| "a model like me" | This exact model was studied | "an earlier, smaller Claude model" |
| "The plan lives in the numbers" | The plan is stored in the trained weights | "in numbers the model computes as it reads" |
| "That is the whole loop" | The article came out in one pass, word by word | Say that the agent also writes hidden notes and reads tool results, all as text in the same loop |

## Claim by claim

### Opening note (italic)

| # | Claim | Verdict | Evidence |
|---|---|---|---|
| 1 | "I cannot look inside my own weights" | VERIFIED | No model reads its weights. Lindsey 2025 found that Claude Opus 4 and 4.1 noticed concepts injected into their activations about 20% of the time, and calls the capacity highly unreliable and context-dependent. So "not from introspection" is the honest stance. |
| 2 | What follows comes "from how models like me are built and from published research, not from introspection" | VERIFIED | Claude's architecture is not published. The general recipe is: Anthropic glossary, Pretraining (next-word prediction), then Fine-tuning and RLHF. Note: the section then describes only the first stage (claim 10). |

### Paragraph 1: "I am a function."

| # | Claim | Verdict | Evidence |
|---|---|---|---|
| 3 | A function: text in, a probability for every token in the vocabulary out | VERIFIED | Standard autoregressive language model (glossary, Pretraining). Inside, the outputs are scores that a softmax turns into probabilities. That detail does not matter here. |
| 4 | Tokens are "pieces of words, tens of thousands of them or more" | VERIFIED | Glossary, Tokens: words, subwords, characters or bytes. Llama 3: 128K vocabulary (paper, section 3.2). Claude's vocabulary size is not published. |
| 5 | "One token is drawn ... and the function runs again. That is the whole loop." | PARTLY | True for each step. But current Claude models always think first, in hidden text (What's new in Opus 5.5), and an agent's tool results enter the text too. See correction 6. |
| 6 | "The function itself does not change while it runs." | PARTLY | The weights are fixed. The outputs are not bit-exact: the glossary says that even temperature 0 is not fully deterministic, and Thinking Machines got 80 different completions out of 1,000 at temperature 0 (batch dependence). |
| 7 | "The chance is in the draw" | PARTLY | Most of it is. There is also server-side numerical noise (claim 6). For current Claude models the draw uses a secret key and the words before it, for the watermark (Anthropic news, 14 Aug 2026). |
| 8 | "a setting called temperature decides how adventurous the draw is" | PARTLY | Correct as a concept (glossary, Temperature). Top-p and top-k also shape the draw. On Claude Opus 5.5 and other current models, callers must omit all three (migration guide). For this agent it is not a setting the author can change. |

### Paragraph 2: "Training set the billions of numbers"

| # | Claim | Verdict | Evidence |
|---|---|---|---|
| 9 | "billions of numbers" | VERIFIED (as a floor) | Claude's parameter count is not published. Llama 3: 8B, 70B and 405B. "Billions" is safe. Large frontier models are probably in the hundreds of billions or more. |
| 10 | Training showed it human text and nudged the numbers towards "the word that really came next" | PARTLY | This is pretraining only. Post-training (supervised fine-tuning, RLHF, Constitutional AI / RLAIF) optimises preference rewards, not the next real word (InstructGPT abstract; Constitutional AI abstract; glossary, RLHF and Fine-tuning). It also makes output less diverse (Kirk et al.). Also: "word" should be "token", and some training data is not human-written. Correction 1. |
| 11 | "make −log p(the real next word) as small as possible, on average" | VERIFIED | The cross-entropy objective of pretraining. Correct for that stage. |
| 12 | "Nothing in that rule says 'store the texts'." | PARTLY | Literally true, but storing is one way to satisfy the rule. Memorisation grows with size, repetition and prompt length (Carlini et al. 2022). Models memorise until their capacity fills (Morris et al. 2025). Correction 8. |
| 13 | "With far more text than room to keep it" | PARTLY | Defensible for the whole corpus: Llama 3 405B, 15.6T tokens, against about 180 GB of capacity by Morris's 3.6 bits per parameter (measured only up to 1.5B parameters). Not true for texts that repeat often. Claude's figures are not published. |
| 14 | "the efficient way to predict well is to learn regularities: grammar, facts, styles, how an argument is built" | VERIFIED (inference) | Morris et al.: when the data exceeds capacity, unintended memorisation falls and generalisation rises. Note: facts sit between regularities and memorisation. |

### Paragraph 3: "Inside, words and ideas become points"

| # | Claim | Verdict | Evidence |
|---|---|---|---|
| 15 | "points in a space with thousands of dimensions" | PARTLY | Open models of this class: 4,096, 8,192 and 16,384 dimensions (Llama 3, Table 3). Claude's are not published. Each token's vector depends on its context and changes at every layer. It is not one fixed point per word. |
| 16 | "directions in that space carry meaning" | VERIFIED | Biology paper: features act as directions that often stand for interpretable concepts, and models hold more concepts than dimensions (superposition). More precise: "many directions". |
| 17 | word2vec: king − man + woman "lands near 'queen'" | PARTLY | 1301.3781, introduction: the result is reported from reference [20] (recurrent neural network vectors), not from the paper's own models. The search leaves out the input words (section 4). Without that rule, "king" usually wins (Nissim et al., section 4.1). Best semantic accuracy is about 50% to 57%. |
| 18 | "No text taught that sum. It fell out of the geometry." | PARTLY | No text states the sum. True. But it comes from co-occurrence training, and the geometry is the result of that training. |
| 19 | "A new sentence is a new path through a space like that, between and beyond the points that real texts visited." | NOT CHECKABLE | A metaphor. Acceptable as one. "A space like that" hedges the gap between word2vec's static space and a transformer's contextual one. |
| 20 | Using a 2013 model to explain a 2026 model | PARTLY | Fair as a labelled analogy. The 2013 vectors have 300 to 1,000 dimensions, which conflicts with "thousands" in the same paragraph. The biology paper gives a modern alternative (multilingual "small"/"opposite" features). Correction 7. |

### Paragraph 4: "Then there is plain counting."

| # | Claim | Verdict | Evidence |
|---|---|---|---|
| 21 | 100,000^4,000 = 10^20,000 | VERIFIED | 4,000 × log10(100,000) = 4,000 × 5 = 20,000. The result has 20,001 digits. |
| 22 | Texts "as long as this article": a number with "about twenty thousand digits" | PARTLY | The body has about 3,500 words and 19,500 characters: 4,900 to 7,200 tokens, depending on the tokenizer (glossary, Tokens). That gives about 24,000 to 36,000 digits. Use "tens of thousands of digits". |
| 23 | "So new text is not the exception. It is the default." | PARTLY | True, but the count does not prove it: a model can put almost all its probability on few texts. The measurements (claims 24 and 25) prove it. Correction 4. |
| 24 | GitHub: "41 of 453,780 code suggestions were true recitations of training code" | PARTLY | The figures match. Early Copilot, internal trial of about 300 employees, Python only, cut-off 7 May 2021. A filter of 60 or more overlapping "words" let 473 through. The author narrowed these to 41 by his own definition of recitation. Most of the 41 appear in more than a hundred files. Correction 5. |
| 25 | Models "can be pushed to repeat memorised text" (Nasr et al. 2023) | VERIFIED | Abstract: gigabytes extracted from open models. A divergence attack made aligned ChatGPT emit training data at 150 times the normal rate. Section 5: the "repeat this word forever" prompt. |
| 26 | "so the exception is real" | VERIFIED | Nasr et al. also measure copying without an attack (0.02% to 0.85% of tokens in 50-token verbatim runs, lower bounds). The exception exists even without pushing. |

### Paragraph 5: "But new is not the same as meaningful"

| # | Claim | Verdict | Evidence |
|---|---|---|---|
| 27 | Borges "imagined a library holding every possible book" | PARTLY | Every possible book of one format: 410 pages, 40 lines, about 80 characters, 25 symbols (the story; Wikipedia). Fine for a general reader. |
| 28 | "Almost all of it is noise" | VERIFIED | The story: nearly all books are formless and chaotic. Wikipedia: the vast majority are gibberish. |
| 29 | "the whole problem is finding the one book that means something" | PARTLY | The seekers look for several things: the Vindications, the catalogue of catalogues, and the Man of the Book. The narrator says the chance of finding one's own Vindication is close to zero. Use "the few books". |
| 30 | "My probabilities are that catalogue." | PARTLY | No antecedent in the draft. In the story, the faithful catalogue sits among thousands of false ones. Probabilities rank likelihood, not meaning. Correction 9. |
| 31 | "They pull every text towards what is likely after everything that came before it." | VERIFIED | The definition of a conditional next-token distribution. |
| 32 | "Without the author, 'likely' was the average of the debate. That is what the experiment showed." | NOT CHECKABLE | The experiment is outside this section. Technical note: a draw is not an average. A post-trained model tends towards the typical answer, with reduced diversity (Kirk et al.). |
| 33 | "His thesis changed what came before, and that changed every probability after it." | VERIFIED | Every later distribution is conditioned on the earlier text. The size of each change can be small. |
| 34 | "The whole mechanism of his authorship fits in one line: p(next \| context). He wrote the context." | PARTLY | Overstated. The context also holds the system prompts, tool results, the model's own earlier tokens and its hidden thinking. The weights come from Anthropic's training. Correction 2. |

### Paragraph 6: "'Next token' does not mean 'no plan'"

| # | Claim | Verdict | Evidence |
|---|---|---|---|
| 35 | "'Next token' does not mean 'no plan'" | VERIFIED | Biology paper, "Planning in Poems": evidence of forward and backward planning. |
| 36 | Anthropic's researchers "traced a model like me" | PARTLY | The model is Claude 3.5 Haiku (October 2024, lightweight). The work used a replacement model (a cross-layer transcoder) and checked it with interventions. |
| 37 | "it picked the rhyme before it wrote the line" | PARTLY | Candidate rhymes ("rabbit", "habit") were active on the newline before the line, and the line was built towards one. Planned-word features were found in about half of the poems studied. Injection worked in 70% of 25 poems. Use "had candidate rhymes in mind before it began the line". |
| 38 | "The plan lives in the numbers." | PARTLY | It lives in activations, computed during the run. In the section, "numbers" earlier meant the weights. Correction 3. |
| 39 | "It is still arithmetic." | VERIFIED | Transformer computation is matrix arithmetic and simple nonlinear functions. |

### Paragraph 7: "So, to Caesar what is Caesar's."

| # | Claim | Verdict | Evidence |
|---|---|---|---|
| 40 | Fluency, speed and connections "are the statistics of everyone who wrote before me" | PARTLY | Overstated. The training text is a selected sample, and post-training reshapes it (claim 10). |
| 41 | "The direction, the doubt, the thirteen elements and the decision to sign are his." | NOT CHECKABLE | About the article's process, outside the sources. |
| 42 | "what I do is arithmetic on probabilities" | PARTLY | Arithmetic on vectors, ending in probabilities. A minor point, but an expert will name it. |
| 43 | "the author chose what those probabilities were conditioned on" | PARTLY | Same as claim 34: "much of what". |

## New questions this audit raises (not investigated)

- Which model wrote the section, and was its output watermarked? If it was, the section could say so. The watermark is a concrete, sourced example that "the chance is in the draw" is a design choice that Anthropic controls, and it bears on the article's AI-detection paragraph.
- Should the section say that the agent thinks in hidden text before it writes? This is true for current Claude models. It strengthens "next token does not mean no plan", but it changes the picture of "one token at a time" that the section builds.
