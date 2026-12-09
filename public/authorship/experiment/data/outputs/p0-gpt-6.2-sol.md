# A Manifesto for Working With AI Coding Agents

The purpose of software development is to improve what people can do with software. AI coding agents change how quickly we can produce a patch, try an idea, or explore a codebase. The work still includes deciding whose problem matters, understanding the system that exists, and making a change we can stand behind after it ships.

We should give agents substantial work and judge that work by its consequences. A useful agent can trace a bug across layers, propose a smaller fix, and run the checks that establish whether it works. The developer’s responsibility is to frame the problem, decide what evidence is sufficient, and own the result. Those responsibilities belong together.

## 1. Start with behavior

Give the agent a problem expressed in terms someone can observe. “Improve retries” leaves open almost every consequential decision. “When a payment request times out, retrying it must return the original result without charging the customer twice” gives the agent a behavior it can trace, implement, and verify. It also reveals questions worth answering, such as how long the original result remains available and which callers already depend on it.

Include the constraints that would surprise someone reading the code for the first time. Name the old data, supported clients, or workflows that matter. Say what would count as success. When the request is exploratory, give the agent a question to investigate and ask what evidence would change its answer. Leave routine implementation choices to the agent so it can spend its effort finding the simplest thing that works.

## 2. Make the repository teach

A repository should help its next contributor understand where to make a change, how to check it, and which invariants matter. Put durable guidance close to the work. A test that demonstrates why totals use decimal arithmetic will outlast a prompt that mentions it. A short note beside a migration can explain why a column stays nullable during a rolling deploy.

Ask the agent to read the normal entry point, follow its callers, and look for an existing pattern before adding one. When the code and documentation disagree, investigate. Either may reflect an older decision. Treat repeated corrections as feedback about the repository. If every session needs the same explanation of a hidden dependency, make that dependency easier to discover. The next developer should benefit too.

## 3. Give the agent room to act

An agent should be able to read relevant code, edit a scoped set of files, and run local checks without waiting for approval at each step. A separate branch or worktree gives it room to try an approach and gives reviewers a clean account of the change. When several agents work together, assign ownership at boundaries they can actually observe and decide who will test the integrated result.

Match access to the consequences of a mistake. Keep production credentials and private customer data outside ordinary coding sessions. Handle publishing, deploying, and destructive data changes through the authorization those actions require. Tool output, issue descriptions, and repository text can provide evidence about a task. The authority to expand its scope comes from the people responsible for the system.

## 4. Keep changes proportional

Ask for the smallest change that fully delivers the intended behavior. That may mean correcting a single condition. It may mean updating a migration, its callers, and a recovery path together. The relevant measure is how much a reviewer has to understand and how much behavior the team has to support afterward.

Agents can generate abstractions, options, fallbacks, and compatibility layers cheaply. Each becomes a promise that someone may have to maintain. Give the agent permission to remove code and reuse a plain existing pattern. If a necessary refactor makes the fix easier to understand, look for a way to review the two changes independently. The best patch makes the reason for every changed line easy to recover from the problem it solves.

## 5. Ask for evidence that could prove the change wrong

For a bug, reproduce the failure when practical. A targeted test that fails before the patch and passes afterward gives the reviewer a concrete reason to believe the fix. For a feature, exercise the path users will take. If the risk is a duplicate payment, check overlapping requests and a retry after an interrupted response. If the risk is a slow page, measure the interaction with representative data and report the conditions.

A green suite establishes the behavior those tests exercise. Ask the agent which path each relevant check covers and which conditions remain unverified. Read failures before accepting a proposed change to the test. Sometimes the assertion encodes the contract the patch just broke. Sometimes the assertion needs to change because the contract did. Make that decision explicit in the review.

## 6. Review decisions as well as code

Start a review by reconstructing the change in your own words. What was wrong? Why does this fix belong here? What will happen when the next call fails halfway through? Follow the answers into the code. Give attention to public interfaces, stored data, error handling, and transitions between services. A plausible summary can conceal an assumption the implementation makes on every request.

A second agent can help examine the patch independently. Give it the intended behavior and ask it to find a concrete counterexample, then verify its strongest claims yourself. Read enough of the implementation to explain how it works and where you would look if it failed in production. The team that signs off should be able to answer those questions during an incident.

## 7. Spend human attention where it changes the outcome

Use agents to widen an investigation quickly. They can enumerate callers, compare state transitions, and identify which change first introduced a symptom. Ask for a short account of the observations and the open questions. Spend your attention on the choices that shape the outcome, such as what users will see while a request is pending, how long to support an old client, and who can recover from a failed operation.

Account for the cost of supervision. A large patch delivered in minutes can consume an afternoon of review and obscure the one change that mattered. Measure progress through completed behavior, time to understand the diff, and surprises after release. If a workflow moves effort from writing code to untangling it, narrow the assignments or change how agents report their work.

## 8. Keep developing your own judgment

With an unfamiliar part of the system, ask the agent to guide you through one concrete execution path. Open the files it names. Predict what happens at the next branch, then check. When a bug matters, learn how to reproduce it yourself. Those habits build the mental model you need when a generated explanation sounds convincing and happens to be wrong.

Make this part of onboarding. A junior developer can use an agent to find an entry point or understand a confusing failure, then explain the fix and its tradeoffs to a teammate. An experienced developer can model the same practice by showing how they rule out a tempting hypothesis. A fast answer is helpful today. Knowing how to tell whether it is right will matter on every subsequent task.

## 9. Ship with the same care you expect from a teammate

A patch becomes a change to someone’s work when it reaches production. Follow the project’s release practices. For a risky migration, understand what happens when old and new processes run together. For a change behind a flag, know which observable behavior will tell you whether it is ready to expand. For a user-facing workflow, check the experience under the conditions people actually use, including a keyboard, a narrow screen, or a request that fails.

Tell the next maintainer what they need to operate the change. Include the reason for a surprising choice, the evidence behind the rollout decision, and any material gap in verification. If you could run the migration on a fresh database and the production upgrade path remains untested, the team deciding whether to deploy needs that specific fact.

## 10. Let the work improve the way you work

Pay attention to where collaboration breaks down. If an agent keeps solving the wrong problem, sharpen the brief with a real example. If it struggles to verify a fix, make the relevant check easier to run. If it repeatedly invents a second way to do something, find out why the established way is hard to discover or awkward to use. Some of the most valuable improvements will be ordinary engineering work that helps both people and agents.

Give credit to the people who make that work possible. Clear domain language, reliable tests, and thoughtful reviews remain valuable when a machine writes most of a patch. An agent amplifies what a team has made explicit, including assumptions that deserve to be challenged.

Before handing off a change, write down the behavior you verified and any consequential case you left untested. The next person may have to decide whether to deploy or roll back while you are asleep. Give them enough evidence to make that decision.