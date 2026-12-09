I am a frontend developer in Berlin, and I am tired of spending my attention on machinery that should have become invisible years ago. I want to think about what a product means, how it behaves, and whether someone can use it. Instead, I increasingly find myself maintaining elaborate arrangements for persuading an agent to produce code I can safely accept.

The industry has discovered a machine that can generate software, and our response has been to give it more reading material.

We write Markdown files explaining the architecture. We add skills explaining the conventions. We install hooks reminding the agent to read the skills. When it misses something, we add another instruction. Each failure leaves behind another paragraph, until the repository contains a second, less reliable description of how the first repository is supposed to work.

I understand how we got here. I have written those instructions myself. They are quick to add, easy to share, and useful when the alternative is repeating the same explanation every morning. But I keep coming back to an uncomfortable question: how much of this guidance could become an actual property of the software?

If I can describe an invariant precisely enough to punish an agent for violating it, I should consider expressing it somewhere a machine can check.

That is the direction I want to pursue. I want to turn the codebase itself into the agent’s harness.

I imagine small units with explicit inputs, narrow capabilities, and a defined result. The surrounding application owns the plumbing. The agent receives a business requirement and implements the fragment that belongs inside that boundary. The TypeScript language server supplies immediate feedback. Linters enforce architectural rules. Tests exercise behavior. Runtime validation checks information entering from the outside.

I want the easiest path through the repository to produce a change that fits.

Frontend development gives me plenty of reasons to want this. A request to add a cancellation flow can spread across routing, permissions, fetching, loading states, analytics, error handling, and half a dozen components. The actual decision might occupy twelve lines. I still have to inspect hundreds, because every repeated piece of infrastructure offers another opportunity for a subtle mistake.

An agent makes that repetition cheap to produce. It also makes it abundant. I can generate three plausible implementations before lunch and spend the afternoon discovering that they disagree about which layer owns the error state. The typing speed has improved. My capacity to hold accidental complexity in my head has stayed roughly where it was.

I want to change the shape of the work.

Suppose I need a customer to be able to cancel a subscription. I want to supply a contract that makes the relevant facts available: the subscription’s state, the customer’s permissions, the applicable cancellation policy. I want a defined set of outcomes. I want the framework to handle execution, persistence, pending states, and delivery of the result to the interface.

Then I can ask the agent to express the cancellation rule.

When I review the change, I want to see the decision. Can this customer cancel now? What happens to the remaining period? Which conditions require a different outcome? I want the product conversation and the code review to concern recognizably the same thing. That is a much better use of human judgment than checking whether another promise chain clears another loading flag.

The contract matters because it gives the work a shape before generation begins. A function that receives an unrestricted application context can reach almost anything. A function that receives three domain values and one specific capability has a smaller world to understand. I can reason about that world. I can test it. I can explain it to the next person.

I use the phrase “black box” to describe a boundary I can depend on. I still expect to open the box and read the implementation. Its usefulness comes from knowing what can cross its edges: which information enters, which effects are available, and what the result means. Inside that space, the business logic should remain plain enough to inspect.

I take TypeScript seriously here, including its limitations. Types can encode relationships, distinguish valid states, and make missing cases visible. They cannot establish that a cancellation policy is fair or that a developer has understood the requirement. An assertion can silence the compiler. A careless escape hatch can dissolve the contract. The design has to account for those possibilities.

That means the harness needs authority. Import restrictions need enforcement. External data needs validation. Sensitive effects need real capability boundaries. The agent’s permitted changes need a defined scope, with checks it cannot casually rewrite to make its own output pass. I would never treat an erased type annotation as a security boundary. Each guarantee needs an enforcement mechanism capable of providing it.

I want continuous feedback because it shortens the distance between a decision and its consequences. An editor diagnostic can tell the agent that an outcome is missing while it is still working on the function. A focused test can expose a misunderstood edge case before the change expands. I would rather spend effort improving those signals than repeatedly composing instructions to be careful.

There is an inversion here that interests me more than code generation itself. Much of software engineering has involved humans expressing both the business requirement and the machinery needed to carry it. Generation gives me a reason to separate those responsibilities more deliberately. Humans can design the machinery as a product of its own. Agents can implement bounded pieces of application behavior within it.

I expect that to demand better engineering from me. I will have to decide where state belongs, which effects are legitimate, how failures are represented, and which details a feature should never need to know. Those decisions are easy to postpone when every feature can improvise its own solution. A constrained extension point makes the quality of the surrounding architecture painfully visible.

I welcome that pressure. If every second requirement needs an exception, I have learned something about my framework. If a capability is too broad, I need to narrow it. If the contract forces business logic into awkward shapes, I need to improve the contract. I refuse to make “the agent should have followed the instructions” my permanent explanation for a badly designed environment.

I also know the temptation this creates. I could spend six months building an elegant internal platform that makes one ordinary feature strangely difficult. I have seen enough frontend architecture to recognize how quickly a useful convention can become a private religion. Every new abstraction should earn its place through actual repetition, and every boundary should justify the friction it introduces.

I would start with one recurring piece of work. One form flow. One permission decision. One operation with familiar inputs and outcomes. I would build the narrowest complete path, run real requirements through it, and watch where people struggle. The framework would grow from evidence. I want to discover a useful vocabulary for the application while keeping the cost of changing my mind low.

This also changes what I expect from review. A passing build is evidence about compatibility. A passing test is evidence about the cases someone thought to test. I still need a person to ask whether the behavior makes sense, whether the requirement omitted someone, and whether the interface communicates honestly. The harness should free attention for those questions and make their answers easier to locate.

Accessibility belongs in this machinery wherever it can be made structural. Shared controls can carry keyboard behavior, focus handling, labels, and error relationships. Async operations can expose consistent states that interfaces must address. I want the accumulated knowledge of the team embedded in the components and contracts people use every day. Relearning it through review comments is an expensive habit.

I want this approach to make engineering more accessible to my colleagues, too. A well-designed boundary gives a newcomer a manageable place to work. A readable business rule gives a product colleague something concrete to challenge. The people designing the machinery must remain answerable to the people using it. Otherwise I have merely moved the confusion into a layer with fewer maintainers.

My ambition is modest in the practical sense and large in its consequences. I want generated changes to contain less incidental code. I want deterministic feedback to catch more mechanical mistakes. I want human review to concentrate on consequential decisions. Above all, I want the structure of the application to carry more of the knowledge required to change it safely.

I leave the universal framework out of this ambition; I would begin with one useful boundary.

The risk is freezing our mistakes into the machinery. I want to keep it small enough to question, understand, and change.