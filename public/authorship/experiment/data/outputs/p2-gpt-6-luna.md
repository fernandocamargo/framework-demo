# The Codebase Is the Harness

I’ve been thinking about what it would mean to stop treating AI coding agents as clever interns who need a longer handbook.

The industry’s answer so far has been to build more instruction around them: Markdown files, skills, hooks, prompts, checklists, conventions, policies. We explain the repository, explain the task, explain the tools, explain what not to touch, explain how to check the work. Then we ask a probabilistic system to remember all of it, interpret it consistently, and behave as though instructions were guarantees.

They aren’t. A paragraph that says “always validate this” does not validate anything. A checklist that says “don’t change the public API” cannot stop an agent from doing it. A prompt can guide behavior. It cannot turn guidance into an invariant.

I want to try a different idea: make the codebase itself the agent’s harness.

That means treating the surrounding machinery of software development as something we can design in code. The agent should not have to infer its authority from prose. It should receive a small, well-defined input. It should have a narrow set of operations. It should return an output with a shape the system can check. The work should sit inside contracts that tools already understand, and feedback should arrive continuously from the TypeScript language server, linters, tests, and other deterministic machinery.

This is not a claim that code can replace judgment. It is a claim that judgment should be spent where it matters. Humans should design the machinery. Agents should express business requirements inside it. The system should handle the plumbing.

## From instructions to boundaries

A human can read “this module may update a customer’s address, but it must not alter billing preferences” and understand the intent. An agent may understand it too. But understanding is not enforcement.

A boundary in code is different. If the operation is given a typed input containing only an address, and it has access only to an address-update function, the billing preference is outside its reach. The constraint no longer depends on the agent remembering a sentence. It is part of the shape of the work.

I want more of our agent-facing process to look like that. Instead of asking an agent to explore an entire repository and behave carefully, give it a defined task boundary. Instead of asking it to follow a house style from memory, make the project’s existing components and types the path of least resistance. Instead of asking it to report “done” in a particular format, accept only an output that conforms to a contract.

This is not about putting every thought into a schema. It is about using code where code can carry a guarantee. A paragraph is a poor substitute for a function signature. A warning is a poor substitute for a capability boundary. A checklist is a poor substitute for a check that runs.

There will still be places where prose is the right tool: explaining the purpose of a feature, naming a design principle, describing a trade-off. But when an instruction can be turned into a constraint, we should consider doing so. The point is not to eliminate writing. It is to stop mistaking writing for control.

## The software factory runs on contracts

Imagine that a feature request enters a system as a small typed object. It identifies the user need, the relevant domain, and the behavior that must change. The agent receives a context assembled for that task. It can modify a constrained surface. It returns a patch, a summary, and evidence. The system checks whether the patch compiles, whether the stated contracts hold, and whether the affected behavior passes its tests.

That picture is less dramatic than an agent autonomously rewriting a codebase. It is also more useful.

The goal is not to create a machine that can do anything. The goal is to create a process that can reliably do a bounded thing. We know how to build software systems that manage authority, validate inputs, reject invalid states, and preserve interfaces. We have spent decades developing those ideas for applications. There is no reason to exempt the agents working on those applications from the same discipline.

Small black boxes can be powerful when their boundaries are clear. A well-designed black box takes a known input, performs a defined operation, and produces an output that can be inspected. We already use this pattern in our own systems. We should use it to shape agent work too.

A contract might say which files or modules are relevant, what kind of change is permitted, which public behavior must remain stable, and what evidence counts as completion. It might expose a task-specific API rather than a whole set of shell commands. It might restrict a code-generation step to a well-typed configuration or a small function body. The exact design will vary. The principle is steady: give the agent enough power to make progress, and no more ambiguity than the task requires.

That is how I want to think about a software factory. Not as a conveyor belt where agents produce code and humans inspect the wreckage, but as a collection of carefully designed interfaces through which change can be made and verified.

## Let agents write the business logic

A lot of code is necessary but not distinctive. There is setup, translation, wiring, repetitive data handling, and boilerplate around the behavior we actually care about. These tasks consume attention while giving us little new insight into what the product should do.

I want humans to design the machinery that makes this work safe and consistent, and agents to express business requirements in small, constrained fragments.

That arrangement changes what a code review is for. Today, reviews often spend precious human attention tracing boilerplate, checking mechanical conventions, and looking for integration mistakes that a compiler or linter could catch every time. I want the compiler to catch the mechanical mistakes. I want the review to concentrate on the meaning: Does this rule express the policy we intend? Does this edge case belong in this flow? Is this the right behavior for the user?

The code an agent writes should make those questions easier to answer. Its scope should be small enough to understand. Its inputs and outputs should have names from the domain. Its surrounding framework should make invalid behavior difficult to express. The result should read like a decision about the product, not an archaeological record of every instruction the agent received.

This is not a demand that all business logic be tiny. Some domains are complex, and the correct model may be large. But the agent should make changes within structures that expose the domain clearly. If a function requires the agent to know about a dozen unrelated systems just to update one business rule, that is a design problem for us to solve. We should not paper over it with another page of repository instructions.

## Deterministic feedback, continuously

An agent works by prediction. A compiler does not. A linter does not. A test does not guarantee that the product is correct, but it can give a stable answer to a stable question.

The more useful the feedback loop, the less we need to rely on the agent’s self-assessment. “I believe this is safe” is not evidence. “This patch type-checks, satisfies the relevant checks, and changes only the intended contract” is better. A failure should appear while the agent is working, not after a human has spent time deciphering a diff that never had a chance to merge.

That is why I care about the language server and static analysis. Types are not merely documentation. They can narrow the set of possible mistakes. A discriminated union can make contradictory states unrepresentable. A function signature can make a missing prerequisite visible. A lint rule can prevent a known bad pattern from recurring. Tests can turn a business expectation into a repeatable check.

None of these tools is magic. Types can encode the wrong assumption. Linters can become noisy. Tests can preserve a bug. Contracts can be overbuilt until they bury the thing they were supposed to clarify. The answer is not to turn every preference into a rule. The answer is to choose the rules that buy us durable feedback and keep them close to the code they govern.

Good feedback should be local and actionable. If a task contract is broken, the agent should learn which part and why. If a permitted change grows beyond its boundary, the system should make that visible. If a result is incomplete, the output contract should say so. Deterministic feedback does not make the agent smarter; it makes its mistakes cheaper to find.

## A different role for the human

This inversion gives human engineers a more demanding job.

We must design the harness well. We need to decide where boundaries belong, which capabilities are appropriate, what counts as a valid result, and which behaviors deserve explicit tests. We need to understand the business domain well enough to build contracts that represent it honestly. We need to keep those contracts usable as the product changes.

That work is not glamorous. It is also where much of the long-term leverage lives.

A prompt can be copied to the next task. A boundary in a shared API can protect every task that uses it. A good type can make a whole class of mistakes impossible. A clear test can guide an agent, a human, and a future maintainer without depending on anyone’s memory. The harness compounds when it captures real knowledge in forms the tools can enforce.

The agent’s role becomes more focused too. It does not need to be the architect, product manager, reviewer, shell operator, and release engineer all at once. It needs to understand the requirement, make a bounded change, and provide evidence. We can grant broader authority when a task requires it, but that should be a considered design choice. Trust should come from a good track record within clear limits, not from a vague impression that the model seems capable.

## Don’t automate the uncertainty away

There is a danger in this idea. We could build a maze of task runners, wrappers, schemas, and policies that is harder to use than the codebase it was meant to help. We could encode every imaginable rule and turn development into form-filling. We could pretend that a typed contract settles a product question that humans have not answered.

I do not want that.

The harness should stay small enough that engineers can understand it and change it. It should support the work instead of becoming the work. If a plain function signature does the job, use a plain function signature. If a conventional test already expresses the requirement, do not invent a new framework around it. The machinery should earn its place by removing friction, reducing repeated mistakes, or making results easier to review.

And it must expose uncertainty instead of hiding it. If the requirement is ambiguous, the agent should be able to say so. If a change exceeds the task boundary, the system should make the boundary visible. If a check cannot establish a claim, we should not present a green run as proof. Human judgment remains essential precisely because software is full of decisions that cannot be reduced to validation rules.

## The factory we should build

I want a development environment where the important constraints are expressed in the same medium as the software they protect. A system where an agent can start with a well-shaped request, work inside a well-shaped context, and receive feedback that does not depend on persuasion. A system where generated code is ordinary code, subject to the same contracts, interfaces, and review as code written by a person.

That would change the economics of software work. We could spend less time repeating instructions and more time improving the systems that make good work easy. We could review more business logic and less glue. We could make each correction strengthen the harness, so the next task begins from better foundations. We could measure progress in fewer invalid states and clearer boundaries, not in how many lines an agent produced.

The agent boom has encouraged us to think the scarce resource is the agent’s ability to generate. I think the scarcer resource is the quality of the environment in which generation happens. A capable model pointed at a poorly bounded task can produce a lot of plausible waste. A modest model working inside a clear contract can make a small, useful change that is easy to trust.

So I want us to stop treating the repository as a pile of files the agent must learn to navigate by reading ever more instructions. The repository can be an active part of the process. Its types can define what work fits. Its APIs can define what actions are possible. Its checks can say whether the result meets the contract. Its tests can describe the product behavior that matters.

Humans should design that machinery. Agents should express the business requirements in constrained fragments. The framework should take care of the plumbing. Then a software factory might produce something more valuable than code: changes that are understandable, bounded, and reviewable—and a codebase that gets better at receiving the next one.

Skipped: citations, repository research, and implementation details, as requested.