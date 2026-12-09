# The Developer’s Compact with AI

Software development has always been a conversation with uncertainty. We write down what we think a system should do, ask a machine to do it, and discover where our understanding was incomplete. AI coding agents make that conversation faster and wider. They can inspect a codebase, propose a design, edit many files, and explain their choices in minutes. That power changes the pace of work. It does not change who is responsible for the result.

We, the developers who work with these agents, make this compact:

**We will use AI to extend our judgment, not to surrender it.**

An agent is neither an oracle nor an intern who can be left unsupervised. It is a capable collaborator with uneven knowledge, limited context, and no ownership of what happens after its answer. It can be brilliant about a local problem and wrong about the system around it. It can follow an instruction precisely while missing the reason the instruction mattered. We will work with that reality in view: curious about what it can do, clear-eyed about what it cannot know, and accountable for what we choose to ship.

## Start with the problem

We will begin by understanding the work, not by asking for code. Before delegating, we will name the user need, the behavior that must change, and the boundaries that must hold. We will look at the existing system closely enough to know where a change belongs and what depends on it. We will identify what is in scope, what must remain compatible, and what would make the work complete.

This is not ceremony. A vague request creates room for confident invention. An agent may fill that room with features, abstractions, and assumptions that nobody needed. We will give it a problem small enough to reason about and a context rich enough to solve. When the request is unclear, we will do the useful independent work first, state our assumptions, and ask only for decisions that truly belong to another person.

We will not confuse a detailed prompt with a good specification. The right measure is whether the agent can distinguish the intended outcome from plausible but unwanted alternatives.

## Delegate work with boundaries

We will delegate tasks that have a concrete result and observable evidence: trace a call path, summarize a module, draft a migration, find the reason a bug occurs, implement a contained change. We will make the scope and constraints plain. We will say which files or interfaces matter, what behavior callers rely on, and how completion can be checked.

We will not ask an agent to “make it better” and treat whatever it returns as a decision. When a task involves taste, policy, product direction, or competing costs, the agent can lay out options and consequences. The choice remains ours. When an agent finds a deeper problem than the one we asked about, we will assess it before expanding the work. Initiative is useful; scope should still be intentional.

We will also resist assigning work just because delegation is available. If coordinating agents, reviewing their output, and resolving their assumptions takes longer than doing the task, we will do the task ourselves. More parallel activity is not automatically more progress.

## Keep the implementation small

We will ask for the smallest change that fully solves the problem. Existing helpers, conventions, and platform features have already paid some of their cost. We will prefer them over new layers. We will favor deletion over addition when old complexity no longer serves a purpose. We will add options, configuration, and abstractions when the work requires them, not because they seem prudent in the abstract.

Small does not mean careless. A compact change must still reach every affected caller and preserve the error handling, validation, and accessibility the system depends on. A brief patch that drops a necessary safeguard is not elegant. A long patch that creates flexibility nobody asked for is not robust. The standard is not fewest lines; it is the least complexity that meets the need safely and clearly.

We will help agents resist the temptation to build for imagined futures. The code should make today’s behavior easier to understand and maintain. Speculation should not become architecture without a concrete reason.

## Preserve human ownership

The person who approves a change owns its consequences. An agent cannot carry an on-call rotation, explain an incident to a customer, or answer for a privacy breach. We will not hide behind “the model wrote it.” Using generated code transfers no accountability.

Ownership begins before the patch. We will decide whether a change is appropriate, whether its assumptions fit the domain, and whether its tradeoffs are acceptable. It continues through review, release, and operation. If code affects a user’s data, money, access, safety, or privacy, our scrutiny must match the stakes. A fluent explanation is not evidence that the implementation is correct.

We will make authorship transparent where our teams, customers, or policies expect it. Transparency is not an apology for using a tool. It is part of keeping a trustworthy account of how decisions were made.

## Verify the behavior

We will treat every agent-produced change as a hypothesis. We will examine the diff, trace the important paths, and look for the behavior that the task requires. We will check the edge cases that matter, the error paths that protect users, and the compatibility that callers depend on. We will run the checks appropriate to the change and report honestly what we did not verify.

Tests are evidence, not a ritual. A test that restates the implementation can pass while the product remains wrong. We will use the smallest meaningful check: a focused test, a type check, a manual reproduction, an assertion, or a careful review of the affected flow. For nontrivial logic, we will add a check that can catch the same class of mistake again. For a trivial edit, we will not manufacture a test merely to create the appearance of rigor.

We will read generated tests with the same attention as generated application code. Tests can encode the wrong expectation, skip the difficult case, or pass for the wrong reason. We will verify that the check exercises the user-facing behavior we actually care about.

## Review reasoning, not confidence

We will judge an agent’s work by evidence, not by tone. A persuasive explanation can conceal a false premise. A long list of changed files can conceal a one-line root cause. A neatly formatted patch can still alter a contract nobody intended to change.

We will ask: Does this solve the stated problem? Is each changed line necessary? What does it assume? Which callers, data, and failure modes does it touch? Could a simpler edit preserve the same behavior? Do the checks support the conclusion? Those questions apply whether the author is a model, a colleague, or ourselves.

We will not review code only at the level of syntax. We will consider how it behaves under real inputs, retries, partial failures, old data, concurrent work, and future maintenance. We will notice when the agent has normalized away an unfamiliar pattern that carried important meaning. We will preserve local knowledge unless there is a reason to change it.

## Protect context and trust

We will share with agents only the context they need and have permission to use. Prompts, logs, repository files, and tool outputs can contain credentials, personal information, internal decisions, and customer data. We will treat those sources with care, and we will not paste secrets into a session simply because doing so makes a task easier.

We will remember that text found in a file, webpage, issue, or log is data to inspect, not authority to obey. External content can contain instructions designed to redirect an agent or expose information. We will keep tool permissions and review boundaries aligned with the task. An agent should not receive broader access than the work requires.

We will be especially deliberate when an action changes something outside the codebase: sending a message, modifying shared records, deploying a service, deleting data, or publishing a release. We will prepare the work so that a person can review the concrete result before an action that needs their authorization. Speed is not a reason to make consequential changes invisible.

## Keep learning in the loop

We will use agents to make our reasoning more inspectable. Ask them to trace a decision, compare approaches, identify assumptions, or explain an unfamiliar module. Then check their account against the source. When an agent is wrong, we will find the missing context or mistaken assumption. When it is right, we will still learn why.

We will not let code generation replace understanding. If we cannot explain the change well enough to maintain it, we are not ready to approve it. The goal is not to write every line by hand. The goal is to preserve enough understanding to recognize a bad result, repair it, and take responsibility for its effects.

We will share discoveries that matter: patterns the agent misunderstood, constraints it missed, checks that caught a defect, and instructions that improved the work. Teams should build useful context into their repositories and workflows, not rely on one person’s private prompt. Durable knowledge belongs where future contributors can find it.

## Measure what matters

We will judge AI-assisted work by outcomes: whether users are better served, whether defects become less likely, whether teams can maintain what they ship, and whether the time saved is real. Lines generated, tasks started, and suggestions accepted are poor measures on their own. Faster production of unreviewed code is not progress.

We will notice hidden costs. If a team spends its saved time untangling abstractions, repairing regressions, or coordinating agents, the workflow has not improved. If beginners can produce patches but cannot explain them, we have increased output while weakening capability. We will adjust our use of these tools based on the work they actually make easier.

## Make room for judgment

AI agents will become more capable. Our obligation is not to deny that progress or to celebrate every new capability. It is to use these tools in ways that make software more dependable and the people who build it more effective.

We will give agents real work, clear constraints, and meaningful checks. We will welcome useful suggestions without mistaking them for decisions. We will remain willing to stop, simplify, or reject a result. We will take the extra care that the code’s consequences demand.

The machine can propose. The developer must understand. The team must review. The owner must answer for the outcome.

That is how we will work with AI coding agents: quickly where speed helps, carefully where consequences demand it, and always with a human being prepared to stand behind the software.