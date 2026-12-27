# The human is not in the loop. The human is the centre.

### We were promised centaurs

*This manifesto was written by humans and agents. The idea is mine.*

When these models got good, I grieved. First desperate, then in denial, then plainly pissed. Then I looked again.

**I have never felt so empowered by AI. Never.** An idea I first [prototyped eight years ago](https://github.com/fernandocamargo/architecture) became [real](https://github.com/fernandocamargo/framework-demo) this year, because of AI. So this is not a manifesto against modernity. I am not here to [break the loom](https://en.wikipedia.org/wiki/Luddite).

My complaint is another one. We embraced this in such a hurry that we do it in a very goofy way.

## The goofy way

A model writes code. We write Markdown asking it, please, not to do the thing. Then it opens a pull request (a proposed change, waiting for a human to approve it). We read it, and we find the thing.

We took engineers with skills crafted over decades and made them babysitters to a genius who has read everything and built almost nothing.

The good version of human plus machine has a name: the [centaur](https://en.wikipedia.org/wiki/Advanced_chess). The human head decides, and the machine legs run. Cory Doctorow named the bad version, [the reverse centaur](https://pluralistic.net/2025/12/05/pop-that-bubble/): a human "[conscripted into acting as an assistant to a machine](https://ethicsunwrapped.utexas.edu/ai-ethics-enshittification-comes-for-ai)". The machine creates. The human checks, at the machine's pace, and takes the blame.

We were promised centaurs, and we organised ourselves as the horse's rear.

## Who pays

I pay for my own subscription, and I ask an ordinary question: how long will this price exist? In January 2025 the chief executive of OpenAI said the company was [losing money](https://techcrunch.com/2025/01/05/openai-is-losing-money-on-its-pricey-chatgpt-pro-plan-ceo-sam-altman-says/) on its $200-a-month plan. Whatever the intention, [a price below cost](https://en.wikipedia.org/wiki/Millennial_lifestyle_subsidy) buys a habit, and [the habit is what gets billed later](https://en.wikipedia.org/wiki/Enshittification). So I want my skill to live in a place I own, not in a place I rent.

## The screws and the poetry

A model is a statistical expression of probability. Somebody has to supply the reality.

So I do not understand why the industry's great project is to hand it our most human traits. Memory: everything you ever saw and tried. Sensitivity: [the thing you feel and cannot explain](https://en.wikipedia.org/wiki/Tacit_knowledge). [Taste](https://www.businessinsider.com/taste-new-core-skill-ai-debate-memes-2026-2): the sense to name something, to split a problem into layers, to feel that an API is wrong. In my experience, the model knows every trick in the books. It rarely invents the next one.

And we work backwards. We ask the machine for the design, the names and the judgment, and we keep for ourselves the checking of semicolons.

"Human in the loop" is the wrong ambition. The loop belongs to the machine, and the human is [a checkpoint that gets tired](https://en.wikipedia.org/wiki/Ironies_of_Automation). The human should *design the loop*.

## The codebase is the harness

A harness is everything we put around a model so it does useful work. Today, most of it is [prose](https://agents.md/).

My idea: instead of *telling* the agent how we do things here, I build a place where things can only be done that way. Think of a blank page and a good form. On a blank page anyone can write anything, so somebody has to read everything. On a good form, the date field accepts only a date.

The agent writes a small fragment: this button adds one unit. A [build step](https://en.wikipedia.org/wiki/Macro_(computer_science)) writes the plumbing around it. A compiler checks the contract, in seconds, always with the same answer.

**An instruction is a request. A contract is a wall.**

A model can ignore a request. It cannot ship past a wall, because the build does not have bad days.

The pieces are small on purpose. People keep only [a few things in mind at once](https://pmc.ncbi.nlm.nih.gov/articles/PMC2864034/), so the plumbing goes out of sight and the next decision stays in view.

None of this is new. Since 1998, Erlang's community has split its servers into [a generic part the framework owns and a specific part you write](https://www.erlang.org/doc/system/design_principles.html), and those contracts have barely changed since. A whole community agreed on them, and then mostly consumed them.

## The math

Writing code became cheap. [Reading did not](https://en.wikipedia.org/wiki/Baumol_effect). [GitHub](https://github.blog/ai-and-ml/generative-ai/agent-pull-requests-are-everywhere-heres-how-to-review-them/) says it: "Throughput has scaled exponentially. Human review capacity hasn't."

[Somebody signs](https://simonwillison.net/2025/Feb/3/a-computer-can-never-be-held-accountable/) for what ships. I put my name on software, and with it, frankly, my ass. No person can sign for [a thousand pull requests a day](https://www.faros.ai/blog/ai-software-engineering). So the queue grows, or the signature becomes a ritual.

There is a third option: **make the thing a human must read small enough to read.**

[diagram: inversion | Humans design the machinery, the build is the gate, the reviewer reads the decision.]
The human appears twice, at the start as designer and at the end as the one who signs, and never as a spell-checker in the middle.

If the build writes the plumbing, nobody reviews plumbing. [What is left in the diff is the decision](https://github.com/fernandocamargo/framework-demo#one-change-and-what-the-reviewer-reads). A person can sign for that and still sleep.

And the skill lives in *our* codebase, as code we own, on whatever model we can afford.

It is [a demo](https://fernandocamargo.github.io/framework-demo/). It has not scaled, and it may still fail. I do not think I am wrong about the direction.

## A hope

The fear is that twenty years of scars are now worth one subscription. I felt it. Then I built the machinery *with* the models, and every decision I learned the hard way had somewhere to go. Not into a prompt that a model may or may not read. Into a contract that every model has to pass.

Do not spend your scars on reviews. Spend them on machinery. Take the thing you correct in every pull request and make it impossible to write.

Use the machine. Use it a lot. I do. [Give it the screws. Keep the poetry.](https://wist.info/maciejewska-joanna/81891/) And own [the place where the skill lives](https://en.wikipedia.org/wiki/Tools_for_Conviviality).
