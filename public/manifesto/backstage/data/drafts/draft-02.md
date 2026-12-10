# The human is not in the loop. The human is the centre.

*Draft 2, 2026-12-08. First person, for review. [verify] marks what I must confirm before this goes out.*

## I have never felt so empowered

Let me start with the part that people will not expect from an article like this one.

I have never felt so empowered by AI. Never.

Eight years ago [verify] I wrote the first prototype of an idea: a web screen as a folder of small files, where each file declares one thing and a machine writes the rest. I rebuilt it many times, in many repositories. It never became real. The idea was fine. The amount of work was not humanly reasonable for one person with a job.

This year it became real. It is [public](https://github.com/fernandocamargo/framework-demo), it runs, and it exists because of AI. The models wrote a large share of it with me [verify]. I say this with gratitude and without irony.

So this is not a manifesto against modernity. I am not here to break the loom.

My complaint is another one. We embraced this technology in such a hurry that we are doing it in a very goofy way. A way that is not advantageous to many people, except the owners of the AI empires.

This article is about a less goofy way. I think it is good news, and I think it puts us, the humans, back where we belong. Not "in the loop". In the centre.

## The goofy way

Here is the standard workflow of 2026, described honestly.

A model writes code. To make it write the right code, we write Markdown: instruction files, skills, rules, a paragraph in capital letters asking it to please not do the thing. Then it opens a pull request (a proposed change, waiting for a human to approve it). Then we read the pull request, and we find the thing.

We took engineers with skills crafted over decades and gave them a new job: nanny to a very smart kid fresh out of university. The kid has read everything and built almost nothing. He has not yet lived through the nuances that make a decision both technically sound and pragmatic. And pragmatic is the word that matters, because we do this for profit, and the organisations we work for need to keep their revenue momentum.

There is a name for the good version of human plus machine. After losing to Deep Blue, Garry Kasparov proposed a kind of chess where each player uses a computer, and the first match was played in 1998. A human-plus-computer team is called a [centaur](https://en.wikipedia.org/wiki/Advanced_chess). The human head decides, and the machine legs run. In a 2005 freestyle tournament, the winner was not a grandmaster. It was an amateur who was an expert in chess software.

Hold on to that result. The winner was the person who knew how to *organise* the machine.

There is also a name for the bad version. Cory Doctorow calls it the reverse centaur: a human "conscripted into acting as an assistant to a machine" [verify the wording in his 2026 book]. A machine head on a human body. On the human whose job is to check a model's output, [he wrote](https://pluralistic.net/2024/04/23/maximal-plausibility/): "The human in the loop isn't just being asked to spot mistakes – they're being actively deceived." The model's errors are the most plausible errors possible. That is what a model is.

Look at the standard workflow again. The machine creates. The human checks, at the machine's pace, and takes the blame. We were promised centaurs, and we organised ourselves as the horse's rear.

## Who pays, and for how long

Now the part about money, which engineers avoid and should not.

I pay for my own subscription. I am not an organisation with a contract and a negotiated price. I am an ordinary person with a credit card, and I ask an ordinary question: how long will this price exist?

We have seen this film. In the 2010s, a ride across the city or a dinner delivered to your door cost less than it cost to provide, because venture capital paid the difference. The New York Times said goodbye to it in 2021 under the title "Farewell, Millennial Lifestyle Subsidy" ([summary and sources](https://en.wikipedia.org/wiki/Millennial_lifestyle_subsidy)). The subsidy ended when money stopped being cheap. The habit stayed, and the price went up.

The signs for AI are public, and they come from the companies themselves:

- In January 2025 the chief executive of OpenAI said the company was losing money on its $200-a-month plan. "I personally chose the price," [he wrote](https://techcrunch.com/2025/01/05/openai-is-losing-money-on-its-pricey-chatgpt-pro-plan-ceo-sam-altman-says/), and he "thought we would make some money".
- In July 2025 Anthropic [added weekly limits](https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/) to its coding plans.
- In April 2026 GitHub tightened Copilot's individual plans and paused new sign-ups, [saying](https://simonwillison.net/2026/Apr/22/changes-to-github-copilot/): "Agentic workflows have fundamentally changed Copilot's compute demands."

I do not know the real cost of the computation I use. Nobody outside those companies does, and I will not invent a number. But when the sellers say the flat price does not cover the heavy user, and the agentic workflow is by definition the heavy user, the direction is not hard to guess.

[diagram: subsidy | The stages of a subsidised price. Stages only, no numbers.]
A price below cost buys a habit, and the habit is what gets billed later.

Cory Doctorow has a [word](https://en.wikipedia.org/wiki/Enshittification) for the general pattern, coined in 2022: platforms are first "good to their users", then they abuse those users for their business customers, then they take the value for themselves. I am not saying this is happening. I am saying it would be naive to design my whole way of working as if it could not.

There is a second doubt, quieter and stranger. In August 2025, Anthropic changed its consumer terms: chats and coding sessions on the personal plans would be used to train models unless the user opted out. The business plans [were not affected](https://www.techcrunch.com/2025/08/28/anthropic-users-face-a-new-choice-opt-out-or-share-your-data-for-ai-training/) [verify the current terms]. Read that as an ordinary person. The organisation pays and keeps its data. The individual pays, and by default also teaches.

And it is not only the code. Every time I correct a model, I show it how a senior engineer decides. Every prompt file and every workflow I polish is a lesson in how the work is done. We are paying to train the models *and* the workflows. Maybe that is a fair trade. I only notice that nobody asked us to price it.

This is old political economy with new hardware. The Luddites of 1811 are remembered as people who hated machines. The record says they were "[not opposed to the use of machines per se](https://en.wikipedia.org/wiki/Luddite)". They attacked manufacturers who used machines to get around the labour practices of the time. Brian Merchant's *Blood in the Machine* (2023) retells that story for our century. In 1974, Harry Braverman described [how management uses technology](https://en.wikipedia.org/wiki/Labor_and_Monopoly_Capital) to reduce its need for skilled labour: the skill moves from the worker into the system, and the system has an owner.

So the question was never "machine or no machine". It is: where does the skill go to live, and who owns that place?

My answer is the rest of this article. The skill should live in *our* codebases, as code we own, that runs on any model, cheap or expensive, rented or local.

## More automation needs more human, not less

In 1983 a psychologist named Lisanne Bainbridge published five pages called "[Ironies of Automation](https://en.wikipedia.org/wiki/Ironies_of_Automation)". She studied industrial plants, not software. The central sentence could have been written this morning:

> "the more advanced a control system is, so the more crucial may be the contribution of the human operator"

Her ironies are simple. When you automate most of a job, the human is left with the parts the designer could not automate, which are the hardest. The human now only watches, and watching for rare failures is the thing people do worst. And the skill needed for the emergency decays, because nobody practises it any more.

Replace "operator" with "code reviewer" and read it again.

There is a deeper reason why the human cannot be removed. In 1966 Michael Polanyi put it in one line: "[we can know more than we can tell](https://en.wikipedia.org/wiki/Tacit_knowledge)". A senior engineer knows that this cache will hurt in six months, and cannot fully say why. That knowledge came from building things and watching them break. You cannot write it all in a Markdown file, because you cannot tell it all. The smart kid from university has read every book and has none of it.

But you can do something else with tacit knowledge. You can *build it into a tool*. A carpenter's jig carries what the carpenter knows about the cut. The apprentice uses the jig and makes the right cut, without the lecture.

Ivan Illich had a word for the right kind of tool. In 1973 he called it [convivial](https://en.wikipedia.org/wiki/Tools_for_Conviviality): a tool that lets its user exercise autonomy and creativity, as opposed to a tool that turns the user into its operator. I want AI to be a convivial tool. Today, by default, it is not. We operate it.

"Human in the loop" is the wrong ambition. The loop belongs to the machine, and the human is a step in it, a checkpoint that gets tired. The ambition should be that the human *designs the loop*.

## The idea: the codebase is the harness

A *harness* is everything we put around a model so it does useful work: the instructions it reads, the tools it may use, the checks that run after it. Today, most of it is prose.

This is what I wrote to Matt Pocock:

> I've been experimenting with the idea of turning the codebase itself into the agent's harness. I think code generation can fundamentally invert how we think about software factories. Much of the machinery we're building around agents today (Markdown files, skills, hooks, etc.) could actually be expressed in code. Small black boxes with strictly typed contracts defining what agents receive, what they're allowed to do and what they're expected to deliver, with the TypeScript language server and linters providing continuous, deterministic feedback rather than relying on the agent following instructions.
>
> Humans design the machinery, agents express the business requirements in small, constrained fragments, and the framework takes care of the plumbing. As a nice side effect, humans get to review business logic rather than endless boilerplate.

In plain terms: instead of *telling* the agent how we do things here, I build a place where things can only be done that way.

Two analogies, for anyone who never wrote a framework.

**The building code.** A city does not hand every builder a letter asking them, kindly, to make the stairs safe. It has a code: the step has this height, the wire has this thickness. An inspector checks it with a ruler, and the ruler does not have opinions. That leaves the architect free to argue about what matters: what the building is for.

**The form.** Think of a paper form and a blank page. On a blank page a clerk can write anything, so somebody has to read everything. On a good form, the date field accepts only a date. Most mistakes become impossible to write, and the person who reads it goes straight to the one field that needs judgment.

My framework is a form for screens. A screen is a folder of small files: what the parent passes, what the buttons do, which messages exist, how the flow moves. Here is one, illustrative and simplified:

```ts
// handlers.ts: the whole file
export const addOne =
  ({ async: { setStock }, id, stock }) =>
  () =>
    setStock(id, stock.count + 1);
```

That is the fragment. It says: this button adds one unit. It receives what it needs by name, and it imports nothing.

Before the app runs, a build step reads the file and writes the plumbing around it, in this spirit:

```ts
// written by the build, never by you (simplified)
const mutation = useMutation({
  mutationFn: products.setStock,
  onSuccess: () => queryClient.invalidateQueries({ queryKey: products.keys.all }),
});
const handlers = {
  addOne: addOne({ async: { setStock: mutation.mutateAsync }, id, stock }),
};
```

The cache, the invalidation, the loading and error states: a person decided them once, inside the machinery. That is the jig.

Some vocabulary, once. A *typed contract* is a description, checked by the compiler, of what a piece of code receives and returns. A *language server* is the program behind the red squiggles in your editor. A *linter* checks for patterns the team forbids. They answer in seconds, and always with the same answer. So when the author, human or model, steps outside:

```text
handlers.ts:2  Property 'setStok' does not exist on type 'Async'. Did you mean 'setStock'?
handlers.ts:1  A handlers file may not import a client. Name the operation in async.ts.
```

**An instruction is a request. A contract is a wall.**

A model can ignore a request, because following prose is a matter of probability. It cannot ship past a wall, because the build does not have bad days. In my own small trials with open-weight models, the models "[reported success even when the check failed](https://github.com/fernandocamargo/framework-demo#smaller-models)". I was not surprised. I was glad there was a check.

And the tool I use for this is very old. *Code generation* means a program writes code so you do not have to. Assemblers had macros in the mid-1950s, and they were proposed for Lisp [in 1963](https://en.wikipedia.org/wiki/Macro_(computer_science)). Web developers use it daily: [React Compiler](https://react.dev/learn/react-compiler/introduction) is "a new build-time tool", [Svelte](https://svelte.dev/docs/svelte/overview) "uses a compiler", [Rails](https://guides.rubyonrails.org/generators.html) has generated boilerplate for a generation of developers. We point it at faster pages and less typing. Almost nobody points it at the thing everyone is trying to build: a factory where agents produce software with little supervision. For that, we went straight to natural language.

I think that is backwards. Code is a better interface between humans and machines than human language. It has a grammar, and a compiler that says no.

## The math that does not close

Now the argument I consider the strongest, and it is arithmetic.

Writing code became cheap. In 1865 William Stanley Jevons observed that when steam engines used coal more efficiently, England burned more coal, not less ([Jevons paradox](https://en.wikipedia.org/wiki/Jevons_paradox)). Cheap code works the same way. We did not get the same software with less effort. We got much more code.

GitHub's own [report for 2026](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/) says it plainly:

> "By September 2026, more than 40% of pull requests on GitHub started with an agent's first draft, up from 17% in March."

That was 110 million pull requests in one month, which by my division is more than three and a half million a day. GitHub adds: "It is a floor, since not all agent use may be detected."

Reading did not become cheap. In the 1960s the economists William Baumol and William Bowen noticed that some work does not speed up: a Schubert string quartet takes [the same four musicians and the same time](https://en.wikipedia.org/wiki/Baumol_effect) as it did in the 19th century. Careful reading of code is a string quartet. The reviewer has the same eyes, and the same hours, as before.

GitHub [again](https://github.blog/ai-and-ml/generative-ai/agent-pull-requests-are-everywhere-heres-how-to-review-them/), in May 2026: "Throughput has scaled exponentially. Human review capacity hasn't." A vendor study from 2025, across more than ten thousand developers, found that teams with high AI adoption merged 98% more pull requests and that their review time went up 91% ([Faros AI](https://www.faros.ai/blog/ai-software-engineering); they sell tools in this market, so read it with that in mind).

[diagram: funnel | Many agent sessions, one queue, one reviewer.]
Generation scaled and review did not, so the queue either grows or gets waved through.

There is a slide from an internal IBM training in 1979, [made famous](https://simonwillison.net/2025/Feb/3/a-computer-can-never-be-held-accountable/) decades later:

> "A computer can never be held accountable. Therefore a computer must never make a management decision."

Somebody signs for what ships. If production breaks at three in the morning, the model does not get the call. A person does. I put my name on software, and with it, frankly, my ass.

No person can sign for a thousand pull requests a day. It is not a matter of discipline or of better review tools. It is not mathematically doable. So one of two things happens. The human becomes the bottleneck, and the cheap code waits in a queue. Or the human stops really reading, and the signature becomes a ritual. I called code review "a bit of a farce" in a message at work, and I meant the second case: senior hours spent on what a linter settles in seconds, then an approval for the business logic because we are tired.

Adding a second model to review the first one helps with volume. It does not help with the signature.

There is a third option, and it is the point of everything above: **make the thing a human must read small enough to read.**

[diagram: inversion | Humans design the machinery, the build is the gate, the reviewer reads the decision.]
The human appears twice, at the start as designer and at the end as the one who signs, and never as a spell-checker in the middle.

If the plumbing is written by the build, nobody reviews plumbing. If the contract is checked by the compiler, nobody reviews the contract. What is left in the diff is the decision. The README of my demo walks through [one example](https://github.com/fernandocamargo/framework-demo#one-change-and-what-the-reviewer-reads): a product change of `+4 −1` lines, in one file, where every line is about what the product should do.

A person can sign for that. A person can sign for many of those in a day and still sleep.

That is what I mean by the centre. The human designs the machinery, where decades of scars become a jig. The human signs the decision, which is small enough to understand. Everything between those two points can be as automated, as fast and as cheap as the market allows.

And here the money argument returns, as good news. A small, checked fragment needs less model. In one round on my demo, a small model wrote 84.7% of the lines that five features added, while larger models wrote the briefs and checked the result ([details and caveats](https://github.com/fernandocamargo/framework-demo#smaller-models)). The samples are small and the supervision was not free. But if it holds, the day the subsidy ends is a bad day, not the last day. The skill is in the codebase, and the codebase runs on whatever model I can afford.

## Not only the web, and not my invention

The pattern works wherever two things are true: the work is expressed in code, and the ecosystem lets a program write or check code *before* runtime. Most serious languages have that door. Rust has [procedural macros](https://doc.rust-lang.org/reference/procedural-macros.html), which "run code at compile time". Zig has [comptime](https://ziglang.org/documentation/0.13.0/#comptime). C# has [source generators](https://github.com/dotnet/roslyn/blob/main/docs/features/source-generators.md), Kotlin has [KSP](https://kotlinlang.org/docs/ksp-overview.html), Swift has [macros](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/macros/), Scala has [macros](https://docs.scala-lang.org/scala3/guides/macros/macros.html) that "treat programs as data", and Haskell has [Template Haskell](https://wiki.haskell.org/Template_Haskell).

A backend colleague asked if I was proposing a fifteenth standard. No. Nothing crosses languages or replaces Spring. It is a thin convention layer inside one codebase, about the inside of each service: the observability, telemetry, migrations, retries and notifications that every endpoint repeats today. Services declare, and the platform applies.

The JVM already has close cousins. [jMolecules](https://github.com/xmolecules/jmolecules) lets you "express architectural abstractions in Java code"; its [build plugin](https://github.com/xmolecules/jmolecules-integrations) writes the "boilerplate code required by JPA", and ArchUnit rules verify the result. [Spring Modulith](https://spring.io/projects/spring-modulith) verifies and documents the modules of an application. [Quarkus](https://quarkus.io/guides/writing-extensions) tells extension authors: "As much as possible favor doing work at build time." Elsewhere, [Encore](https://encore.dev/docs/ts) reads typed declarations and "generates the runtime wiring for you", [Ash](https://ash-hq.org/) says "Model your domain, derive the rest", and [Alchemy](https://alchemy.run/) describes infrastructure as "a single, type-safe TypeScript program".

The agent world is moving the same way. [DSPy](https://dspy.ai/): "Program, don't prompt, your LLMs." [TypeChat](https://github.com/microsoft/TypeChat) "replaces prompt engineering with schema engineering". [BAML](https://github.com/BoundaryML/baml) calls itself "the programming language for agents". [Outlines](https://github.com/dottxt-ai/outlines) "guarantees structured outputs during generation". Even Claude Code's [hooks](https://code.claude.com/docs/en/hooks-guide) exist so that some actions happen "rather than relying on the LLM to choose to run them". These tools constrain what a model *says*. I am trying to constrain what it *builds*.

Where does it not hold? I owe the experts an honest list.

- **Notebooks and exploratory data science.** The point is not knowing the shape of the answer yet. A contract written before the exploration is a guess with a compiler attached.
- **Runtime-only environments.** When the program is assembled while it runs, there is no earlier moment to hook into.
- **Infrastructure.** The declaration can be typed, but the world drifts. No contract stops someone from changing a resource by hand.
- **Embedded, games, machine learning.** The plumbing fits. The hard part does not: an interrupt that arrives late, a jump that feels wrong, a model that is statistically worse. None of those is a type error.

So the honest claim is: any field where the repeated part is large, the rules are known, and there is a moment before runtime to enforce them. That is still a lot of software.

And the idea has failed before. Microsoft's Software Factories (Greenfield, Short, Cook and Kent, 2004; the term comes from [Hitachi in 1969](https://en.wikipedia.org/wiki/Software_factory)) and the OMG's [Model-Driven Architecture](https://en.wikipedia.org/wiki/Model-driven_architecture) of 2001 promised what I am promising: design higher, generate the rest. The recorded problems were vendor lock-in, scarce specialists and generated code that was hard to adapt. [Martin Fowler](https://martinfowler.com/bliki/ModelDrivenArchitecture.html) saw the CASE tools of the 1980s coming back. My reading is that they moved the source of truth out of the code, into diagrams. I keep it in ordinary TypeScript files, on ordinary libraries. It may still fail. It would at least fail differently.

## What it costs

The other side is not stupid, so here it is at full strength.

Prose is cheap. An instruction file takes ten minutes, and my machinery took far longer [verify]. Some knowledge has no type: why a decision was made, what the product is for, when to stop and ask. Markdown is the right tool for that, and I use it for that. [AGENTS.md](https://agents.md/), [skills](https://code.claude.com/docs/en/skills), [Spec Kit](https://github.com/github/spec-kit) and [Kiro](https://kiro.dev/docs/specs/) are useful, and they travel between repositories, which my machinery does not. And models keep improving: a wall built for today's weakness may be tomorrow's inconvenience.

My position is narrower than "prose is bad". Whatever *can* be a contract should not be a paragraph.

The costs of my way are real too:

- **Debugging generated code.** The bug can be in code nobody wrote.
- **Leaky abstractions.** The day a screen needs what the machinery did not foresee, the author meets the machinery. If that happens weekly, the design has failed.
- **Learning curve.** "It is just a folder of files" is what every framework author says.
- **Lock-in.** Fragments depend on the build that completes them, and one person maintains that build. I generate calls to well-known libraries, not to a runtime of my own, which limits the damage and does not remove it.
- **In-place rewriting.** The designers of C#, Kotlin and Swift decided that generated code may be added and never silently rewritten. My plugin rewrites. They may be right.

And much is unproven. It has not scaled beyond a demo and one page at work. The smaller-model result is a hypothesis. Nobody has yet worked in it without me in the room, which is the test that counts. The repository lists what is not designed yet.

## A hope, not a complaint

I could be wrong about the framework. Frameworks are cheap to be wrong about.

I do not think I am wrong about the direction, and the direction is hopeful.

The fear in our community is that experience stopped mattering: that twenty years of scars are now worth one subscription, and that the future of a senior engineer is to approve diffs until the diffs stop asking. I understand the fear. I felt it.

Then I built the machinery *with* the models, and I felt the opposite. Every decision I ever learned the hard way had somewhere to go. Not into a prompt that a model may or may not read. Into a contract that every model, every colleague and every future version of me has to pass.

That is not a smaller role. It is the role the centaur had in 1998: the head.

So here is what I would ask of you, whether you write frameworks or have never opened one.

If you are experienced: do not spend your scars on reviews. Spend them on machinery. Take the thing you correct in every pull request and make it impossible to write.

If you are starting: do not be afraid of the wall. A good contract is the most patient teacher you will ever have. It tells you what is wrong, in seconds, without sighing.

And to all of us: use the machine. Use it a lot. I do. But own the place where the skill lives.

We spent seventy years teaching compilers to say no. It would be a strange moment to stop listening, and a stranger one to start paying rent for a polite maybe.
