# The Author Remains

**A manifesto for developers who work with AI coding agents**

The machine writes code now. Not all of it, not the interesting parts necessarily, but more of it every month, faster than any of us can type and with a confidence that is genuinely unnerving. We can pretend this is a temporary awkwardness, a fad that will settle, or we can decide who we are going to be in the middle of it. This is a document about the second thing.

The premise is simple: the agent is a tool, an extraordinarily capable one, and the judgment about what to build, what to keep, and what to ship remains ours. Everything below follows from that.

---

## 1. You sign your name to it

If it goes to production, it is yours. Not the model's, not the vendor's, not the intern's who prompted it. When a user loses data because of a race condition the agent introduced, nobody will accept "the AI wrote that" as an explanation, and they shouldn't.

Ownership is not a legal formality. It is a working discipline. It means you do not merge what you cannot defend in a design review. It means you can explain, line by line if pressed, why the code does what it does. Comprehension is the price of admission, and it does not go on sale.

## 2. The agent is brilliant, tireless, and amnesiac

Treat it like a fast, well-read junior engineer who has read every public repository and remembers none of yours. It will produce a plausible solution in seconds and will not notice that your codebase does authentication differently, that the team banned that library two years ago, or that the function it just imported has a side effect documented only in a Slack thread from 2023.

This is not a flaw to complain about; it is the shape of the tool. Your job is to close the gap between general competence and local truth. Every minute spent making the local truth explicit pays back many times over.

## 3. Context is the work

The quality of the output is bounded by the quality of the context, and context is not a prompt. It is the repository itself: a README that explains the actual architecture, not the aspirational one; directories that mean something; names that do not lie; a `CONTRIBUTING.md` with the conventions you actually enforce; tests that demonstrate intended behavior; comments explaining the non-obvious *why*.

Documentation used to be a chore you did for humans who might read it someday. Now it is executable leverage. A well-organized codebase is a codebase an agent can be useful in. A sprawling one with three competing patterns and no guardrails is a machine for generating plausible garbage at scale.

Write for the next agent the way you would write for the next hire, because that is literally what you are doing.

## 4. Small diffs, verifiable units

The single most reliable predictor of disaster is a large change nobody fully read. Agents make large changes trivial to produce, which makes this the central discipline of the era.

Work in slices you can hold in your head. One behavior, one test, one commit. Review each slice as if a stranger wrote it, because one did. Reject the ten-file refactor that "also fixes" a bug; ask for the bug fix alone, then the refactor alone. The agent will happily do both, and you will be the one untangling them at 2 a.m.

Velocity is not how fast code appears. It is how fast code that works reaches users and stays working.

## 5. Make correctness mechanical, not vibes-based

You cannot review your way to confidence at this speed, and you should stop pretending the model's cheerful summary is evidence. Confidence must come from machines that do not flatter you: type checkers, linters, formatters, property tests, integration tests, fuzzing, reproducible builds, fast CI.

The agent writes the test and the implementation; you make sure the test actually fails when the implementation is wrong. Mutate it, break it, watch the suite catch it. A green check that would be green anyway is theater.

If your test suite takes forty minutes, fix that before you scale your agent usage. A slow feedback loop turns a superpower into a slot machine.

## 6. Read the code. All of it. Actually read it.

Comprehension debt is the quiet killer. It accumulates when code arrives faster than understanding, and it compounds: the less you understand, the less you can review, the more you accept, the less you understand. Six months in, you have a system nobody can debug because nobody ever read it, and the agent cannot save you because the agent does not know either.

So read. Slow down review when the change is subtle. Ask the agent to explain its reasoning, then check the reasoning against the code, because explanations are also generated and can be confidently wrong. Never let "it works" substitute for "I know why it works." The second one is the only thing that survives the next change.

## 7. Delegate the typing, guard the thinking

Use the agent for the work that is tedious, mechanical, or exploratory: boilerplate, migrations, test scaffolding, "find every place that does X," reading an unfamiliar library, drafting the first version of something you will rewrite anyway. That is enormous value and there is no virtue in doing it by hand.

Be stingier with the work that defines the product: data models, API contracts, error semantics, security boundaries, anything a future engineer will be stuck with. Agents are excellent at producing options and mediocre at knowing which trade-off your organization can live with. That knowledge is not in the training data. It is in the room.

The failure mode is not laziness. It is abdication dressed as efficiency.

## 8. Review like an adversary, not a fan

Assume the code is wrong until shown otherwise. Look for the things generators are reliably bad at: boundary conditions, empty and null inputs, concurrency, timeouts and retries, resource cleanup, error paths that were never executed, permissions, injection, secrets in logs, dependencies you did not choose.

Read the diff, not the summary. The summary is marketing. Run it. Break it on purpose. Ask what happens when the network drops, the disk fills, the input is hostile, and the third request arrives before the first finishes.

Kindness to the agent is irrelevant. Kindness to your users is not.

## 9. Keep the humans in the loop, and keep them honest

Agents do not attend standups, do not feel the cost of a bad abstraction, and do not notice that the team is quietly exhausted. They also do not push back on a bad requirement, which is precisely the moment a human is most needed.

Preserve the rituals where judgment is formed: design discussions, code review among people, incident retros, the argument about whether this feature should exist at all. Automate the output, not the deliberation. A team that stops arguing about design has not become efficient; it has become incurious, and that is a slower failure.

## 10. Do not outsource taste

Naming, structure, the shape of an interface, the choice to delete rather than add: these are aesthetic and moral decisions, and they compound. Agents optimize for plausibility; taste optimizes for the codebase you want to live in next year.

You are allowed to say "this works and I still don't want it." You are allowed to rewrite generated code into your idiom. Consistency is not vanity; it is the thing that lets the next person, human or machine, move quickly without fear.

## 11. Measure what matters

Token counts, lines generated, and "AI-assisted commits" are not outcomes. Cycle time, change failure rate, incident duration, time-to-first-useful-contribution, the number of things you can safely change on a Friday: those are outcomes.

If the agent makes you faster at producing code and slower at shipping it, you have not improved. You have moved the work downstream, where it is more expensive and harder to see. Measure the whole system, not the fun part.

## 12. Stay the engineer you wanted to be

The tools will keep changing. Models will get better, cheaper, and more autonomous; the specific techniques in this document will age badly, and that is fine. What will not age is the disposition underneath them: curiosity about how things actually work, skepticism toward anything that cannot be verified, ownership of what you ship, and respect for the people who will maintain it after you.

Use the agent to think more, not to think less. Let it remove the friction between an idea and its test, so that you spend your hours on the questions that were always the real job: what should exist, what should not, and why.

The machine can write the code. It cannot want the right thing. That part is still yours.

---

*Ship small. Read everything. Verify mechanically. Own the result.*
