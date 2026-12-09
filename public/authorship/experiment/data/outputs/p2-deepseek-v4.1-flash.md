# The Codebase Is the Harness

I've been building web software in this city for long enough to remember when the hard part was the code. Now the hard part is the paperwork around the code. Every team I talk to has a `.cursor/rules` folder, a `CLAUDE.md`, three skills, a hooks directory, a prompt library, a vector store full of architecture docs, and a Slack channel where people argue about whether the agent should read `AGENTS.md` before or after `CONTRIBUTING.md`. We have invented an entire genre of technical writing whose only reader is a stochastic process that will skim it, half-remember it, and confidently ignore the part that mattered.

I think we took a wrong turn. We are trying to make agents reliable by explaining ourselves better. But explanation is not enforcement. A paragraph of Markdown telling an agent "never call the payments API directly" is a wish. A TypeScript type that makes the payments API unreachable from that module is a fact. We keep choosing wishes.

So here is what I've been building instead, and what I increasingly believe is the right shape for this industry: turn the codebase itself into the agent's harness.

## Instructions are suggestions. Compilers are not.

The core problem with the Markdown-industrial complex is that it produces advice at generation time and feedback at review time, with nothing in between. The agent writes two thousand lines, you read them on Friday, and you find out on Monday that it invented a fourth state for an enum that has three. The loop is too long and the signal is too soft.

Meanwhile, we already own machinery that gives feedback in milliseconds, deterministically, without a model in the loop. The TypeScript language server knows whether a value satisfies a contract. ESLint knows whether a boundary was crossed. `tsc --noEmit` is a truth machine. It does not get bored, it does not lose the thread after forty thousand tokens, and it does not decide that today is a good day to be creative about nullability.

I don't want to write better prompts. I want to write interfaces that make the wrong thing not compile. That is a much stronger guarantee, and it costs less to maintain, because the interface is also the thing the human reviewer reads.

## The inversion

The usual model is: human writes a ticket, agent writes code anywhere in the repo, human reviews everything. The context is unbounded, the blast radius is unbounded, and the review is unbounded. That is why it feels bad. You are not reviewing software. You are auditing a stranger's stream of consciousness.

The inverted model is: the human designs the machinery, the agent fills in small constrained fragments, and the framework does the plumbing.

Concretely: instead of telling an agent "implement the invoice reminder feature," I give it a function signature, an input type, an output type, a set of allowed effects, and a test suite that encodes the business rules. The agent implements the body. It cannot touch the router, the database client, the auth middleware, or the deploy config, because those are not in scope. Not "out of scope" as a heading in a prompt. Out of scope because the harness hands it a module with three imports and a type parameter.

The agent stops being an engineer with commit access and becomes a very fast, very literal contractor with a tightly scoped work order. That is a demotion, and it is the best thing that could happen to it.

## What a black box looks like

I keep coming back to a shape like this:

```ts
export const remindOverdueInvoices = defineTask({
  input: InvoiceBatch,
  output: ReminderPlan,
  effects: [readInvoices, queueEmail],
  invariants: [
    "never remind the same invoice twice in 24h",
    "never remind a paid invoice",
    "cap at 200 emails per run",
  ],
  impl: async (batch, ctx) => {
    // the agent writes this part
  },
});
```

The `defineTask` call is the contract. `input` and `output` are schemas, not prose. `effects` is a closed set of capabilities the framework injects; anything else is a type error. `invariants` become generated property tests and runtime guards, not bullet points. And `impl` is the only line the agent is allowed to touch.

Everything valuable about this is structural. The agent cannot send an email outside `queueEmail`. It cannot read a table it wasn't granted. It cannot return something that isn't a `ReminderPlan`. If it tries, the language server tells it, in the editor, in the same second, in language it is extremely good at consuming. We are finally speaking the model's native tongue: types and errors, not vibes and headings.

The framework owns the boring parts. Retries, wiring, dependency injection, logging, idempotency keys, transaction boundaries, pagination, rate limits, the twenty lines of glue that every feature needs and no feature is about. Humans wrote that once. Agents never see it again.

## What humans do now

We design the machinery. We decide what a capability is, who can use it, what an invariant means, where the seam between two domains should fall. We write the contracts and we write the tests that pin the business rules down. This is the actual senior work, and it is the work we kept claiming we wanted more time for.

And then we review business logic. Not boilerplate. Not another `try/catch` that logs and rethrows. Not a fourth variation of a fetch wrapper. We read a forty-line function that calculates a late fee and we argue about whether the grace period should be calendar days or business days. That is a conversation worth having. That is the conversation I got into this job for.

The diff gets small. The diff gets *meaningful*. Review stops being endurance and starts being judgment.

## What agents do now

They express requirements in small, constrained fragments. They translate "if the invoice is more than fourteen days overdue and the customer is not on a payment plan, remind them, but not on weekends" into a function body that typechecks, passes the invariants, and fits in one screen.

This plays to what these models are genuinely good at: local reasoning inside a well-specified box. It stops asking them to hold an entire architecture in their head, which they cannot do, and which we should have stopped asking of humans too.

## The uncomfortable parts

I'm not going to pretend this is free. Types don't capture everything. "Should this be a reminder at all" is a product question, not a type. Some invariants are expensive to express and some are impossible; there will always be a residue that lives in review, and I'd rather be honest about that than build another layer of fake certainty.

There's also a real risk of over-constraining. If the box is too small, the agent can't do the job, and you get the worst outcome: a harness so rigid that humans bypass it and the types become decoration. The craft is in sizing the box. Too big and you're back to auditing stream-of-consciousness. Too small and you've automated nothing.

And yes, someone has to build the framework. Someone has to decide that capabilities are first-class, that effects are declared, that tasks are the unit of work. That's a real upfront cost, paid by people who understand the domain. I think it's the highest-leverage code in the repo, and I think we've been underinvesting in it because writing prompts feels faster than designing interfaces.

It isn't faster. It just fails later, in review, where it's more expensive.

## What I'm asking for

Stop writing documentation for a reader that doesn't read. Start writing contracts for a compiler that does.

Make the harness part of the codebase, versioned and tested like the codebase. Let the type system, the linter, and the test runner be the thing that keeps the agent honest, because they are the only things in this stack that are deterministic. Treat prompts as a last resort, not the architecture.

Give agents small boxes with sharp edges. Give humans the machinery and the business logic. And let the plumbing, finally, be nobody's job.

That's the software factory I want to work in. I think we can build it, and I think we're most of the way there — we just keep calling it a prompt instead of an interface.
