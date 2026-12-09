# Make the Codebase the Harness

I’m a frontend developer in Berlin. The pull request I dread opening is the one where a two-sentence product decision has become four hundred lines of plausible TypeScript. Somewhere in those lines is the answer to a question a customer actually cares about. Can I cancel my order? Will I get my money back? Before I can see what we decided, I have to read through a new hook, a cache update, some loading states, and a test that knows too much about how the hook works. The agent produced the diff in minutes. Understanding it is still my afternoon.

The industry has responded by giving the agent more things to read. A Markdown file explains which hook to use. A skill describes the approved sequence of steps. A correction from the last pull request becomes another instruction. I’ve written my share of these. Every time I write “always use this function,” I’m describing a property I wish the codebase had.

I want to give the codebase that property. I want to make the codebase itself the agent’s harness.

## Invert the software factory

The factory I keep seeing has an agent at the centre, surrounded by instructions that tell it how to assemble software. Give it a ticket and it reconstructs the process from examples, conventions, and whatever it finds in the repository. The next ticket asks it to reconstruct much of that process again. We call this automation and then employ people to verify that the reconstruction came out the same way twice.

I want humans to build the machinery once and maintain it as part of the application. An agent should be able to take a particular business requirement and express it in a small fragment of code. The surrounding system should already know how to invoke that fragment, supply its inputs, execute the effects it requests, and present the result. The valuable output of the agent is the rule we needed to express.

By machinery I mean the code that already carries our decisions about routing, data fetching, rendering, persistence, and errors. Much of it is sitting in our repositories today. We keep asking agents to copy the right pieces into the right places. I want those pieces composed in advance, with a place to put the business decision and a clear contract for what belongs there.

## Make the business decision easy to find

Suppose a customer can cancel a paid order until it ships. The first question I want answered in review is when the right to cancel ends. The warehouse may have a `packing` status. Does that count as shipped? Does the answer change for a partial shipment? Somebody has to settle those questions. They belong close to the code that expresses the answers.

I’d give the cancellation fragment a typed order state and the facts the decision requires. Its result would say whether cancellation is available and, where relevant, give a reason the application can display. The order screen would already know how to show the action, label it for assistive technology, and handle a request in flight. The server would check the current order state when the request actually arrives. A parcel can ship between the moment the customer sees the button and the moment they click it.

Now consider the next ticket. Orders being packed can be cancelled if the warehouse has yet to confirm the handover. I want that change to read like the decision we made. If the fragment needs a fact it never received before, the contract change makes that visible. If the handover is confirmed while the cancellation is in flight, a focused test can show what the customer sees. When I open the pull request, I can ask whether we’ve interpreted “confirmed” correctly. That question is worth my afternoon.

## Make the rules executable

A contract is useful when it reaches the agent at the moment it makes a decision. A TypeScript language server can surface the available fields, identify an unhandled order state, and show where a return value fails to fit. A linter can flag an import that crosses a package boundary. The compiler can identify the callers affected by a change. These checks can run during editing and again in CI. The feedback points to a line the agent can change while it still has the problem in mind.

Permissions need their own enforcement. TypeScript tells me what an interface exposes. I need the runtime to control what the code can actually touch. A decision function can be pure. A fragment that requests an effect can return a typed command for the framework to execute. The application can then check authorisation and handle retries in the place that owns the operation. If I need to restrict what the agent itself can read or run while editing, I need a tool or process boundary that enforces those limits.

I still want prose for the reasons behind those choices. A comment can explain why a warehouse event has legal or operational significance. An example can show what we promised a customer. I want that prose close to the decision. When a rule can be checked mechanically, I want the check to run every time, including on changes I write myself.

## Spend human attention on things that need it

A compiler can tell me I handled every order state. I have to decide whether the resulting experience makes sense. If cancellation has failed, can the customer tell whether the order is still coming? Does focus land somewhere useful when the confirmation closes? Does the wording make it sound as if a refund has already been issued? I want time to sit with those questions.

I also want to know when a fragment has exposed a gap in the machinery. If the design system makes it hard to describe a specific error, that deserves a change in the design system. If every screen needs its own workaround for stale data, the framework has given us somewhere to look. I can review a shared change with the people who understand its consequences, and the next person implementing a feature gets the result through the ordinary entry point.

This is also how I want engineers to learn the system. A junior developer reading a small cancellation rule can trace it back to a real conversation about customer expectations. They can challenge it, test it, and see it work. Reading six nearly identical implementations can teach you how to conform to a repository. Reading a visible decision can teach you how to take responsibility for one.

## Keep the machinery answerable to the work

I’d start with a change my team has already made three times. I’d look at what we repeated and what we had to think about each time. The repeated parts are candidates for the machinery. The decisions that kept changing belong where we can see them. Then I’d use the resulting contract on a fourth change and see how much of the review is actually about the feature.

The design can earn its keep in ordinary work. Can someone find the rule from the screen where it applies? Can they predict which tests should change? Can they add a new order state and get useful feedback about which decisions need revisiting? A short diff that sends reviewers through five layers of indirection has moved the cost. I want to count the time it takes to understand the change, including the time spent by whoever has to debug it six months later.

A contract also needs to change when the business changes. If a team keeps reaching for escape hatches, I want to read those cases together. They may tell us that a boundary has been drawn around an assumption we’ve outgrown. Revising that boundary is engineering work. It deserves an explicit decision, an owner, and attention to the callers who now depend on it. That is a better use of my time than correcting the same mechanical mistake in a succession of unrelated reviews.

## Own the decisions

I’m unhappy with a version of this industry that can produce code faster every month and still leaves people scrambling to understand what went into production. I want to use that capacity to build places in the codebase where a decision has a name, a bounded set of consequences, and a person who can explain why we made it.

That gives me a different ambition for my own job. I want to spend more time deciding what the application owes the customer and building the machinery that makes those obligations possible to honour. I want an agent to be able to express a requirement in code, get precise feedback, and hand me a change I can understand well enough to put my name on. When a customer asks why they couldn’t cancel their order, I want the answer to come from a decision we remember making.

I leave the choice of framework to the people who maintain it. A bad rule gains reach when it becomes infrastructure, and the people who give it that reach own the consequences.