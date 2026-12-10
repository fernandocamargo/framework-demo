# The codebase is the harness

*Draft 1, 2026-12-08. First person, for review. Numbers marked [verify] need my confirmation.*

## Why I am doing this

I maintain a pricing dashboard at work. It grew into a medium-complexity app without ever having an architecture. People change it, agents change it, and every change decides again how to fetch data, where to keep state and how to show an error. I called it a time bomb in a message to a manager, and I stand by the word.

At some point I had to admit something uncomfortable: I could not honestly answer for how that codebase behaves. Not in a sane way.

The industry's answer, right now, is more Markdown: instruction files, skills, rules, a paragraph in capital letters asking the model to please not do the thing. Then we review the pull request and find the thing.

I wanted to try another answer. It is a React framework, [public and still a working draft](https://github.com/fernandocamargo/framework-demo), and it is also an experiment about agents. This article is about the experiment.

## The idea: the codebase as the agent's harness

A *harness* is everything we put around a model so it does useful work: the instructions it reads, the tools it may call, the checks that run after it. Today most of it is prose.

This is what I wrote to Matt Pocock about it:

> I've been experimenting with the idea of turning the codebase itself into the agent's harness. I think code generation can fundamentally invert how we think about software factories. Much of the machinery we're building around agents today (Markdown files, skills, hooks, etc.) could actually be expressed in code. Small black boxes with strictly typed contracts defining what agents receive, what they're allowed to do and what they're expected to deliver, with the TypeScript language server and linters providing continuous, deterministic feedback rather than relying on the agent following instructions.
>
> Humans design the machinery, agents express the business requirements in small, constrained fragments, and the framework takes care of the plumbing. As a nice side effect, humans get to review business logic rather than endless boilerplate.

In plain terms: instead of telling the agent how we do things here, I build a place where things can only be done that way. The rules are the shape of the code.

In my framework a screen is a folder of small files, and each file declares one thing: what the parent passes, what the buttons do, which messages exist, how the flow moves. A build step reads those files and writes everything around them. Whoever writes the file, a person or a model, never sees the plumbing, so they cannot get it wrong.

## Code generation is old, and that is the point

*Code generation* means a program writes code so you do not have to. *Build time* is when that program runs: before the app starts, on your machine or in CI. *Runtime* is when the app is in front of a user. A *macro* is the smallest version of the idea: a piece of code that the compiler replaces with other code.

None of this is new. Assemblers had macro instructions in the mid-1950s, and Timothy Hart proposed macros for Lisp in 1963 ([history](https://en.wikipedia.org/wiki/Macro_(computer_science))). Programs have written programs for about seventy years. It is the least fashionable technology I could have picked, which I count as a feature.

Web developers use it every day, often without noticing. [React Compiler](https://react.dev/learn/react-compiler/introduction) is "a new build-time tool that automatically optimizes your React app". [Svelte](https://svelte.dev/docs/svelte/overview) "uses a compiler" to turn components into JavaScript. [Rails generators](https://guides.rubyonrails.org/generators.html) "create specific files in your application and allow automating boilerplate code", and have for a long time.

But look at what we point it at: faster renders, smaller bundles, less typing. Almost nobody points it at what everyone is now trying to build, a *software factory*: a setup that produces other software with as little supervision as possible. For that job we went straight to natural language.

I think that is backwards. Code is a much better interface between humans and machines than human language. It has a grammar, a type checker and a compiler that says no. A sentence in a Markdown file has none of that. The model reads it, agrees with it, and then does what it was going to do anyway.

## Contracts beat instructions

Here is the smallest example I can give. It is illustrative, not copied from the repository.

A row in a product list has a plus button. The author of that row writes one small function:

```ts
// handlers.ts: the whole file
export const addOne =
  ({ async: { setStock }, id, stock }) =>
  () =>
    setStock(id, stock.count + 1);
```

That is the fragment. It receives what it needs by name and imports nothing: no data client, no cache, no hooks.

At build time, a plugin reads the file and writes something in this spirit around it:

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

The cache key, the invalidation and the loading and error states are decided once, by a person, inside the machinery.

Now the part that matters. A *typed contract* is a description, checked by the compiler, of what a piece of code receives and returns. A *language server* is the program behind the red squiggles in your editor: it checks the code as it is typed. A *linter* checks for patterns the team forbids. Together they answer in seconds, and always with the same answer.

So if the author asks for something that does not exist:

```text
handlers.ts:2  Property 'setStok' does not exist on type 'Async'. Did you mean 'setStock'?
handlers.ts:1  A handlers file may not import a client. Name the operation in async.ts.
```

An instruction is a request. A contract is a wall. A model can ignore the first, because following prose is probabilistic. It cannot ship past the second, because the build does not have bad days.

I have a small piece of evidence for why this matters, from [my own repository's notes](https://github.com/fernandocamargo/framework-demo#smaller-models). In a few trials with small open-weight models, the models "reported success even when the check failed". The specification stated the contract in words, and one model missed it anyway. Only the checks count.

The agent tooling already knows this. Claude Code's [hooks documentation](https://code.claude.com/docs/en/hooks-guide) says hooks exist so that certain actions always happen "rather than relying on the LLM to choose to run them". I am only asking how far that sentence goes.

## Humans design the machinery, agents fill the fragments

The machinery is where experience lives: how a request is retried, when a cache entry dies, what a user sees while waiting, what happens when two people edit the same record. A person decides them once, and the build applies them everywhere.

The fragments are where the business lives: this button adds one unit, this flow asks before it discards a draft. They are small, typed and boring on purpose.

The top rule for the machinery: we do not reinvent the wheel. React Router, TanStack Query, XState and React Hook Form do the real work. The framework is glue, written at build time.

What changes for the everyday developer, human or not:

- You write a few lines in the file that owns the decision.
- The editor tells you what you can receive, and stops you when you ask for something else.
- The mistakes a reviewer used to catch are caught before a reviewer exists.

For the reviewer, the demo's README walks through [an example change](https://github.com/fernandocamargo/framework-demo#one-change-and-what-the-reviewer-reads) of `+4 −1` lines in one statechart file, where the diff is the product decision and nothing else. Code review as we practice it today is a bit of a farce. We spend senior hours on things a linter settles in seconds, then approve the business logic because we are tired. I would like the reverse.

There is a side effect I am still measuring. A smaller scope needs a smaller model. In one round of runs on the demo, a small model wrote 84.7% of the lines that five features added, with larger models writing the briefs and checking the result ([details and caveats](https://github.com/fernandocamargo/framework-demo#smaller-models)). The samples are small, the supervision was not free, and I treat it as a hypothesis.

## Not a web trick: any field with build-time code

My claim is this: the approach works wherever two things are true. The work is expressed in code, and the ecosystem lets a program write or check code at some moment before runtime. Build time, compile time and macro expansion all count.

Most serious languages qualify, each with its own door:

- Rust's [procedural macros](https://doc.rust-lang.org/reference/procedural-macros.html) "run code at compile time that operates over Rust syntax".
- Zig's [comptime](https://ziglang.org/documentation/0.13.0/#comptime) makes "whether an expression is known at compile-time" a core concept of the language.
- C# [source generators](https://github.com/dotnet/roslyn/blob/main/docs/features/source-generators.md) "can add new source code to a compilation but may not modify existing user code".
- Kotlin's [KSP](https://kotlinlang.org/docs/ksp-overview.html) inspects your source and generates new code from it.
- Swift [macros](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/macros/) "transform your source code when you compile it".
- Scala 3 [macros](https://docs.scala-lang.org/scala3/guides/macros/macros.html) "treat programs as data", and [Template Haskell](https://wiki.haskell.org/Template_Haskell) adds "compile-time metaprogramming facilities" to GHC.

Note what the designers of C#, Kotlin and Swift all chose: generated code may be added, never silently rewritten. My Vite plugin rewrites files in place, and that is a cost I come back to below.

A backend colleague asked if this was a fifteenth standard. It is not. Nothing crosses languages or replaces Spring. It is a thin convention layer inside one codebase, on top of the stack the team already uses. It is about the inside of each service: the observability, telemetry, migrations, retries and notifications that every endpoint repeats today. Services declare, and the platform applies.

Now the challenge, because "any field" is the kind of sentence I would attack in someone else's article.

**Where it holds well.** Product code with a lot of repeated plumbing and a strong static toolchain: web frontends, service backends, mobile apps.

**Where it holds partly.**

- *Infrastructure*: the declaration can be typed, but the world it describes drifts. A contract cannot stop someone from changing a resource by hand in a console.
- *Embedded*: code generation is at home there, but the hard failures are timing and hardware. No type checks an interrupt that arrives late.
- *Game engines*: the plumbing fits. Whether a jump feels right does not.
- *ML pipelines*: you can type the shape of the data and the steps. You cannot type whether the model is good, because that is a statistical property, measured and never proved.

**Where it mostly does not hold.**

- *Notebooks and exploratory data science*: the point is not knowing the shape of the answer yet. A contract written before the exploration is a guess with a compiler attached.
- *Runtime-only, dynamic environments*: when the code is assembled while it runs (plugins loaded by users, heavy runtime metaprogramming, a spreadsheet), there is no earlier moment to hook into. The feedback arrives when the user arrives.

So the honest version is narrower than my enthusiasm: any field where the repeated part is large, the rules are known, and there is a moment before runtime to enforce them. That is still a lot of software.

## Prior art and close cousins

I did not invent this.

**Same pattern, other ecosystems.**

- [jMolecules](https://github.com/xmolecules/jmolecules) lets you "express architectural abstractions in Java code". Its [ByteBuddy plugin](https://github.com/xmolecules/jmolecules-integrations) translates those annotations into the "boilerplate code required by JPA", and ArchUnit rules verify the relationships. Declare, generate, verify: the closest cousin I know.
- [Spring Modulith](https://spring.io/projects/spring-modulith) builds a model of your modules from the code, verifies the arrangement, documents it and observes the application at module level.
- [Quarkus extensions](https://quarkus.io/guides/writing-extensions) follow one line I could have written: "As much as possible favor doing work at build time."
- [Encore](https://encore.dev/docs/ts) lets you declare infrastructure as typed objects in application code, reads them into an application model and "generates the runtime wiring for you".
- [Ash](https://ash-hq.org/), in Elixir: "Model your domain, derive the rest."
- [Alchemy](https://alchemy.run/): "Infrastructure as Effects. A single, type-safe TypeScript program for your cloud." A cousin in spirit more than in mechanism.

**The agent side, moving the same way.**

- [DSPy](https://dspy.ai/): "Program, don't prompt, your LLMs", with tasks as typed signatures.
- [TypeChat](https://github.com/microsoft/TypeChat) "replaces prompt engineering with schema engineering", validates the answer against your types and repairs it.
- [BAML](https://github.com/BoundaryML/baml) calls itself "the programming language for agents".
- [Outlines](https://github.com/dottxt-ai/outlines) "guarantees structured outputs during generation".

These constrain what a model *says*. I am trying to constrain what it *builds*, with the same instinct: types over adjectives.

**The contrast.** [AGENTS.md](https://agents.md/) is "a simple, open format for guiding coding agents". [Skills](https://code.claude.com/docs/en/skills) are Markdown instructions loaded when relevant. [GitHub Spec Kit](https://github.com/github/spec-kit) and [Kiro](https://kiro.dev/docs/specs/) organise work as written specifications, plans and tasks. All useful, all prose: the agent is asked, not prevented.

**The ancestors that failed.** Microsoft's Software Factories (Greenfield, Short, Cook and Kent, Wiley, 2004; the term itself goes back to [Hitachi in 1969](https://en.wikipedia.org/wiki/Software_factory)) and the OMG's [Model-Driven Architecture](https://en.wikipedia.org/wiki/Model-driven_architecture) of 2001 promised roughly what I am promising: design at a higher level, generate the rest. MDA's recorded problems are vendor lock-in, scarce specialists and generated artifacts that were hard to adapt by hand. [Martin Fowler](https://martinfowler.com/bliki/ModelDrivenArchitecture.html) saw a revival of the CASE tools of the 1980s and did not see the promised jump in abstraction.

My reading: they moved the source of truth out of the code, into diagrams and models. I keep it in ordinary TypeScript files, in an ordinary editor, on top of ordinary libraries. It may still fail. It would at least fail differently.

## Against the euphoria

Now the part that may cost me some invitations.

There is a euphoria about adapting to modern times, and it is pushing engineers to give up, almost blindly, skills that took decades to craft. In exchange we get to nanny a very smart kid fresh out of university. The kid has read everything and built almost nothing. He has not yet lived through the nuances that make a decision both technically sound and pragmatic.

Pragmatic is the word that matters. We do this for profit, the organisations we work for need to keep their revenue momentum, and "the model felt confident" is not a line anyone wants to sign in an incident report.

I am not against the kid. I use him every day, and he wrote a good share of this framework under supervision [verify]. My complaint is about the job we gave ourselves. If experience is the scarce thing, put it in the machinery, where it applies to every change. Not in a review queue, where it applies to one diff at a time until the reviewer gives up.

The steelman, because the other side is not stupid:

- Prose is cheap and immediate. You can write an instruction file in ten minutes. A contract like mine took me months [verify].
- Some knowledge has no type: why a decision was made, what the product is for, how to talk to a customer, when to stop and ask. Markdown is the right tool for that, and I use it for that.
- Skills travel across repositories. My machinery lives in one.
- Models keep getting better. A wall built for today's weaknesses may be tomorrow's inconvenience.

All true. My position is narrower than "prose is bad": whatever *can* be a contract should not be a paragraph. The rest can stay in Markdown, and it will be a much shorter file.

## What it costs, what is unproven, what comes next

The costs are real.

- **Debugging generated code.** When the build writes the plumbing, the bug can be in code nobody wrote. Source maps help. They do not make it pleasant.
- **Leaky abstractions.** The day a screen needs something the machinery did not foresee, the author meets the machinery. If that happens weekly, the design has failed.
- **Learning curve.** A newcomer has to learn my conventions on top of React. "It is just a folder of files" is what every framework author says.
- **Lock-in.** Fragments depend on the build that completes them. I generate calls to well-known libraries, not to a runtime of my own. It is still a dependency on a project that one person maintains.
- **The MDA lesson.** Generation that cannot be adjusted gets abandoned. An escape hatch has to exist, and each use of it is a hole in the wall.

What is unproven:

- That it scales beyond a demo and one page built at work, which took a couple of hours [verify].
- That smaller models hold up on larger features. My own notes show one that did not.
- That other people can work in it without me in the room. This is the test that counts, and it has not run.
- The parts not designed yet. The repository lists them: telemetry, request cancellation, offline use.

What comes next: close the gaps, ask people who build libraries for a living to break it, and try the same pattern on a backend, where the JVM cousins suggest most of the parts already exist.

I may be wrong about the framework. I am fairly sure about the direction: we spent seventy years teaching compilers to say no, and it would be a strange time to stop listening.
