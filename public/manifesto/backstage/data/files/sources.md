# Sources for draft.md

All fetched on 2026-12-08. "Quoted" means the words in quotation marks in the draft were read on that page. Fetches went through a summarising reader, so re-check each quote against the page before publishing.

## The project (public)

- https://github.com/fernandocamargo/framework-demo : the framework's public repository. Read the local checkout's `README.md` (sections "One change, and what the reviewer reads", "How it works", "Principles", "Smaller models", "Known gaps and open questions"). Source of `+4 −1`, 84.7%, "reported success even when the check failed", and the list of undesigned parts. The anchor links (`#smaller-models`, `#one-change-and-what-the-reviewer-reads`) were derived from the headings, not clicked.

## History of code generation

- https://en.wikipedia.org/wiki/Macro_(computer_science) : assembler macro instructions in the mid-1950s; Timothy Hart, AI Memo 57 "MACRO Definitions for LISP", 1963. Read on the page. Wikipedia, so a secondary source.
- https://react.dev/learn/react-compiler/introduction : React Compiler. Quoted: "a new build-time tool that automatically optimizes your React app".
- https://svelte.dev/docs/svelte/overview : Svelte. Quoted: "uses a compiler".
- https://guides.rubyonrails.org/generators.html : Rails generators. Quoted: "create specific files in your application and allow automating boilerplate code".

## Compile-time code generation across languages

- https://doc.rust-lang.org/reference/procedural-macros.html : Rust Reference. Quoted: "run code at compile time that operates over Rust syntax".
- https://ziglang.org/documentation/0.13.0/#comptime : Zig documentation, comptime. Quoted: "whether an expression is known at compile-time". Read in the 0.13.0 page; the `#comptime` anchor was not clicked.
- https://github.com/dotnet/roslyn/blob/main/docs/features/source-generators.md : C# source generators design document. Quoted: "can add new source code to a compilation but may not modify existing user code". (Microsoft Learn's Roslyn SDK page, https://learn.microsoft.com/en-us/dotnet/csharp/roslyn-sdk/, also read: "compile time metaprogramming".)
- https://kotlinlang.org/docs/ksp-overview.html : Kotlin Symbol Processing. Read: processors inspect source and "generate new code from it"; they "can't modify the source code".
- https://docs.swift.org/swift-book/documentation/the-swift-programming-language/macros/ : Swift macros. The site returned an empty page to the reader; the quote "transform your source code when you compile it" and the additive rule were read in the book's source, https://raw.githubusercontent.com/swiftlang/swift-book/main/TSPL.docc/LanguageGuide/Macros.md.
- https://docs.scala-lang.org/scala3/guides/macros/macros.html : Scala 3 macros. Quoted: "treat programs as data" (bold in the original).
- https://wiki.haskell.org/Template_Haskell : Template Haskell. Quoted: "compile-time metaprogramming facilities".

## Close cousins

- https://github.com/xmolecules/jmolecules : jMolecules. Quoted: "express architectural abstractions in Java code". ArchUnit rules "allow to verify relationships between DDD building blocks".
- https://github.com/xmolecules/jmolecules-integrations : the ByteBuddy plugin. Quoted: "boilerplate code required by JPA". The page does not say "at build time" in those words; the draft does not claim it.
- https://spring.io/projects/spring-modulith : Spring Modulith. Read: verification of modular arrangements, documentation snippets, "observing the application's behavior on the module level". "Builds a model from the code" is the owner's wording, not quoted from the page. The events chapter exists in the reference (https://docs.spring.io/spring-modulith/reference/) but was not read.
- https://quarkus.io/guides/writing-extensions : Quarkus extension guide. Quoted: "As much as possible favor doing work at build time". Only the first half of the page was read.
- https://encore.dev/docs/ts : Encore.ts. Quoted: "generates the runtime wiring for you"; read: "Encore reads all of it into the application model".
- https://ash-hq.org/ : Ash framework. Quoted: "Model your domain, derive the rest."
- https://alchemy.run/ : Alchemy. Quoted: "Infrastructure as Effects. A single, type-safe TypeScript program for your cloud." Footer credits Functionless Corp. This is my best guess at the "alchemy" the owner meant; see owner-questions.md.

## Agent side

- https://dspy.ai/ : DSPy. Quoted: "Program, don't prompt, your LLMs."
- https://github.com/microsoft/TypeChat : TypeChat README. Quoted: "replaces prompt engineering with schema engineering"; read: validation against the schema and repair.
- https://github.com/BoundaryML/baml : BAML. Quoted: "the programming language for agents".
- https://github.com/dottxt-ai/outlines : Outlines. Quoted: "guarantees structured outputs during generation".
- https://agents.md/ : AGENTS.md. Quoted: "a simple, open format for guiding coding agents".
- https://code.claude.com/docs/en/skills : Claude Code skills. Read: a `SKILL.md` file with instructions, loaded when relevant.
- https://code.claude.com/docs/en/hooks-guide : Claude Code hooks. Quoted: "rather than relying on the LLM to choose to run them".
- https://github.com/github/spec-kit : GitHub Spec Kit. Read: specification, then plan, tasks and code.
- https://kiro.dev/docs/specs/ : Kiro specs. Read: `requirements.md`, `design.md`, `tasks.md`.

## Ancestors

- https://en.wikipedia.org/wiki/Software_factory : Greenfield, Short, Cook and Kent, *Software Factories*, Wiley, 2004; the term at Hitachi in 1969. The article carries a "needs citations" tag. The book itself was not read.
- https://en.wikipedia.org/wiki/Model-driven_architecture : MDA, OMG, 2001; criticisms (vendor lock-in, scarce specialists, forward generation hard to adapt). Secondary source.
- https://martinfowler.com/bliki/ModelDrivenArchitecture.html : Fowler on MDA: a revival of CASE tools, no jump in abstraction. Paraphrased, not quoted.

## Looked for, not used

- https://x.com/infinterenders : not readable (HTTP 402), and two searches found no mirror or quoted post. No tone was taken from it.
- Kotlin compiler plugins, Unreal's code generation, Terraform's plan step, Prisma, GraphQL Code Generator: not verified, so not named in the draft.

## Private sources (not linked in the article)

- The owner log (#901 area, #949) and the announcement replies in `research/announcement-2026-12-07/`, for his reasons and wording. No colleague, employer or internal name is in the draft.

---

# Added for draft-2.md (2026-12-08)

Same method and same warning: fetched through a summarising reader, so re-check each quote on the page before publishing. Draft 2 reuses the draft 1 sources above.

## Humans at the centre

- https://en.wikipedia.org/wiki/Ironies_of_Automation : Lisanne Bainbridge, "Ironies of Automation", *Automatica* 19(6), 1983, pp. 775–779 (five pages). The ironies (leftover tasks, skill decay, hard monitoring) read on the page. The quoted sentence, "the more advanced a control system is, so the more crucial may be the contribution of the human operator", is NOT on the Wikipedia page; a search found it in scanned copies of the paper (https://gwern.net/doc/sociology/technology/1983-bainbridge.pdf) and in IEEE Spectrum. I did not open the PDF myself: check the wording there.
- https://en.wikipedia.org/wiki/Advanced_chess : Kasparov's advanced chess, first event June 1998 in León; "centaur" for a human-plus-computer team; the 2005 freestyle tournament won by "an amateur player – expert in chess software". Read on the page. "After losing to Deep Blue" follows the page (the idea came after the 1997 rematch).
- https://pluralistic.net/2024/04/23/maximal-plausibility/ : Cory Doctorow. Quoted: "The human in the loop isn't just being asked to spot mistakes – they're being actively deceived." Read on the page, with his description of reverse centaurs.
- Reverse centaur definition, "conscripted into acting as an assistant to a machine": from search summaries of his writing and his 2026 book *The Reverse Centaur's Guide to Life After AI*. NOT read at a primary source. Marked [verify] in the draft.
- https://simonwillison.net/2025/Feb/3/a-computer-can-never-be-held-accountable/ : the IBM slide, 1979 internal training. Slide text read on the page (in capitals there). Provenance: shared by an X user in 2017, original lost in a flood, IBM's archive could not find it. So the attribution rests on one person's account.
- https://en.wikipedia.org/wiki/Tacit_knowledge : Michael Polanyi, *The Tacit Dimension*, 1966, p. 4. Quoted: "we can know more than we can tell".
- https://en.wikipedia.org/wiki/Tools_for_Conviviality : Ivan Illich, 1973. Read: a convivial tool "allows its user to exercise their human autonomy and creativity". The draft paraphrases.

## Political economy

- https://en.wikipedia.org/wiki/Luddite : began 1811 in Nottinghamshire. Quoted: "not opposed to the use of machines per se". Brian Merchant's *Blood in the Machine* (2023) is only in the page's further reading; the book was not read, and the draft says only that it retells the story.
- https://en.wikipedia.org/wiki/Labor_and_Monopoly_Capital : Harry Braverman, 1974. Read: managerial strategies reduced the use of skilled labour. "The skill moves into the system, and the system has an owner" is my gloss, not a quote.
- https://en.wikipedia.org/wiki/Millennial_lifestyle_subsidy : definition, and the New York Times piece "Farewell, Millennial Lifestyle Subsidy", 8 June 2021. The NYT article itself could not be fetched; search results name Kevin Roose as its author (not confirmed, so the draft names no author).
- https://en.wikipedia.org/wiki/Enshittification : Doctorow, formalised November 2022 (the draft says 2022). The three stages read on the page; only "good to their users" is quoted.
- https://techcrunch.com/2025/01/05/openai-is-losing-money-on-its-pricey-chatgpt-pro-plan-ceo-sam-altman-says/ : OpenAI losing money on the $200 plan. Quoted: "I personally chose the price", "thought we would make some money".
- https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/ : Anthropic's weekly limits for Claude Code, announced July 2025. The article gives no dollar figure for heavy users' cost, and the draft gives none.
- https://simonwillison.net/2026/Apr/22/changes-to-github-copilot/ : GitHub Copilot individual plans, April 2026: tighter limits, paused sign-ups. Quoted (GitHub's words as relayed there): "Agentic workflows have fundamentally changed Copilot's compute demands."
- https://www.techcrunch.com/2025/08/28/anthropic-users-face-a-new-choice-opt-out-or-share-your-data-for-ai-training/ : Anthropic's consumer terms, August 2025: chats and coding sessions on Free, Pro and Max used for training unless the user opts out; business plans and the API not affected. A Malwarebytes article of September 2026 seems to say this changed again; not checked. Marked [verify the current terms] in the draft.
- No credible public figure was found for the real cost of inference against a subscription's price. Developer blogs give "5x" or "50x" with no source; not used. The draft says plainly that I do not know the number.

## The review bottleneck

- https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/ : GitHub Octoverse 2026 (28 October 2026; the URL redirects to blog.github.com, where it was read). Quoted: "By September 2026, more than 40% of pull requests on GitHub started with an agent's first draft, up from 17% in March."; "That is 110 million in September alone"; "It is a floor, since not all agent use may be detected." "More than three and a half million a day" is my division of 110 million by 30. Note: these are pull requests *started* by agents on all of GitHub, not per team and not merged.
- https://github.blog/ai-and-ml/generative-ai/agent-pull-requests-are-everywhere-heres-how-to-review-them/ : GitHub Blog, 7 May 2026. Quoted: "Throughput has scaled exponentially. Human review capacity hasn't."
- https://www.faros.ai/blog/ai-software-engineering : Faros AI, "AI Productivity Paradox", July 2025: over 10,000 developers, 1,255 teams; high-adoption teams merge 98% more pull requests, review time up 91%. A vendor's own telemetry; the draft says so. A larger 2026 Faros figure (441%) was seen only in secondary coverage and is not used.
- https://en.wikipedia.org/wiki/Jevons_paradox : William Stanley Jevons, *The Coal Question*, 1865.
- https://en.wikipedia.org/wiki/Baumol_effect : Baumol and Bowen, 1960s, the string quartet example. "The same four musicians and the same time" is my paraphrase.
- There is no good public number for agent pull requests per day *per team or per company*. The owner's "hundreds to thousands of PRs per day" is kept only as "a thousand pull requests a day" in a hypothetical sentence.

## From the owner, not from a public source

- "Eight years ago I wrote the first prototype", "the models wrote a large share of it", "my machinery took far longer": his own history (#952 and the earlier projects). Marked [verify].
- "A bit of a farce" for code review: his message to a manager (owner log, around #901).

## Diagrams

- `diagrams/funnel.jsx`, `diagrams/inversion.jsx`, `diagrams/subsidy.jsx`: written to `diagrams/RULES.md`. Each is one line, parses as JSX (checked with esbuild), has unique text ids and no numbers. Not rendered, and not run through the doc's validator: look at each one before it goes out. In `subsidy`, placing "AI coding plans, now" at the third stage is my inference from the 2025 and 2026 limit changes above.

---

# Added for draft-3.md (2026-12-08)

Draft 3 is draft 2 plus the owner's audio message (owner log #954, a machine transcript in pt-BR, not reviewed). His opinions and experience from the audio are stated as his, with no public source: the stages of grief, "pair programming with an entire army", the train, rarely being surprised by a creative proposal from a model, agents and API ergonomics, the gold rush of process, disposable code, the mirror, "pushing it down the throat", "burn a fortune in tokens".

- https://wist.info/maciejewska-joanna/81891/ : Joanna Maciejewska, post on X, 29 March 2024. Quoted: "I want AI to do my laundry and dishes so that I can do art and writing". Read on a quotations site, and a search found the same wording on Upworthy with the embedded post. The original X post was not read.
- "Taste is a new core skill", Greg Brockman (president of OpenAI), X, 16 February 2026: from a search summary only; the article it came from returned 404. Marked [verify the wording] in the draft. I do not know if this is the person the owner had in mind.
- https://react.dev/learn/your-first-component : React documentation. Quoted: "a React component is a JavaScript function" (the sentence goes on: "that you can sprinkle with markup").
- https://legacy.reactjs.org/docs/render-props.html : React's legacy documentation. Quoted: "a function prop that a component uses to know what to render".
- https://en.wikipedia.org/wiki/Unix_philosophy : Doug McIlroy, 1978, Bell System Technical Journal foreword. Quoted: "Make each program do one thing well." (The form "do one thing and do it well" is from Peter Salus, 1994.)
- https://martinfowler.com/bliki/Yagni.html : YAGNI, "You Aren't Gonna Need It", from Extreme Programming (Kent Beck and Chet Hendrickson).
- *The Pragmatic Programmer* (Hunt and Thomas, 1999; https://en.wikipedia.org/wiki/The_Pragmatic_Programmer): authors and year confirmed. No specific passage about delivery over developer comfort was found. Marked [verify the passage] in the draft.
- "To trade gold for mirrors" as a Brazilian expression from colonial history: the owner's reference; no source was looked up. See owner-questions.md.
- The two `<Table>` snippets are illustrative, written for the article.

## Added for #970

- Mango Media, "The Science of Easing in Motion Design", dated 03/05/2026 on the page: https://nonsense-that-works-despite-all-known-laws-of-logic.mango-media.eu/en/blog/the-science-of-easing-in-motion-design. Opening line, read in the built-in browser on 2026-12-08: "Easing is one of those design decisions that people feel long before they can name it." The page renders with JavaScript (a plain fetch returns only its title) and has an interactive "Easing Lab" that compares curves. Quoted in draft 3 as "people feel long before they can name it" (under 15 words).
- Greg Brockman, X post of 2026-02-16, "taste is a new core skill", and the debate after it: https://www.aol.com/news/taste-core-skill-techies-debate-090001304.html (Business Insider, syndicated).

## Added for #983

- Palantir's 22-point manifesto (April 2026), a summary of Alex Karp and Nicholas Zamiska's *The Technological Republic*, as reported by TechCrunch on 19 April 2026: https://techcrunch.com/2026/04/19/palantir-posts-mini-manifesto-denouncing-regressive-and-harmful-cultures/ (read in the built-in browser on 2026-12-08). Quotes used, as TechCrunch gives them: "is not whether A.I. weapons will be built"; "postwar neutering of Germany and Japan"; "have produced wonders"; "have proven middling, and worse, regressive and harmful". Not read: the post on X itself. Other coverage: Fortune (2026-04-22), Al Jazeera (2026-04-21), Euronews (2026-04-22), Engadget.


## Added for "Why that small?" (2026-12-20, checked again on 2026-12-26)

An independent reader opened every link and compared each claim with its source. One line was wrong and four were too strong, and all five are corrected: [the check](claims-audit-why-small-2026-12-26.md).

- https://pmc.ncbi.nlm.nih.gov/articles/PMC2864034/ : Nelson Cowan, "The Magical Mystery Four", *Current Directions in Psychological Science*, 2010. "A central memory store limited to 3 to 5 meaningful items in young adults". The limit shows when rehearsal and grouping are blocked. The whole article was read.
- https://pmc.ncbi.nlm.nih.gov/articles/PMC4159388/ : Ma, Husain and Bays, "Changing concepts of working memory", *Nature Neuroscience*, 2014. The other side of the argument: a limited resource that is shared among all the things in mind, and not a fixed number of places. Both sides accept a limit. The abstract and parts of the article were read.
- https://www.gutenberg.org/ebooks/41568 : Alfred North Whitehead, *An Introduction to Mathematics* (1911), the start of chapter 5, "The Symbolism of Mathematics". The quotation is word for word. The sentence after it in the text is a paraphrase of the next sentence of the book. It is a philosophical remark, and not an experiment.
- https://doi.org/10.14279/depositonce-8052 : Parasuraman and Manzey, "Complacency and Bias in Human Use of Automation: An Attentional Integration", *Human Factors*, 2010, in the open copy of the Technical University of Berlin. The journal is at https://doi.org/10.1177/0018720810376055. Abstract: complacency "cannot be overcome with simple practice". It appears when people do several tasks at once, and the experience of a failure of the automation reduces it.
- https://pmc.ncbi.nlm.nih.gov/articles/PMC8358584/ : Grinschgl and others, 2021. Three experiments with one copying task. Offloading makes the task faster, and it can hurt the memory of what was offloaded, in the same session. People who knew that a test would come lost almost nothing. So the text says "can".
- The paper dolls rest on software reuse, and not on psychology. No source.
