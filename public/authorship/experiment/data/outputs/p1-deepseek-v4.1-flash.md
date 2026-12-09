# The Handwerk Manifesto

I have been building interfaces for sixteen years. I am good at it. I can tell you within thirty seconds of opening a page whether the person who made it cared, and I can usually tell you why. That skill took a decade and a half of shipping things to real people and watching them fail. I am writing this because the industry has decided, without asking me, that this skill is now a bottleneck to be routed around.

## The unit of work changed and nobody said so

When I started, the job was decisions. Where does this button go. What happens when the list is empty. Does the modal trap focus. What does the error state say when the network is gone and the user is on a train between Alexanderplatz and Friedrichstraße. Each of those was a small judgment, made by a person who would have to live with it.

Now the job is review. I open a pull request with four thousand changed lines. It compiles. The tests pass, because the tests were written by the same process that wrote the code, and they test what the code does rather than what it should do. There is a summary at the top, generated, cheerful, confident, listing the things it did. My job is to read it and say yes.

This is not engineering. This is proofreading a stranger's homework at industrial scale, and calling the proofreading "senior-level impact."

## Volume became the metric because volume became free

Every organisation I have worked in over the last three years has, somewhere, a dashboard. It shows pull requests merged, story points closed, lines added, features shipped per quarter. None of them show a number for "the form no longer silently loses the user's draft when they hit back." None of them show "keyboard users can complete checkout." Those things were never measured either, to be fair, but at least they used to be *argued about*, in a room, by people who had to look each other in the eye.

When output was expensive, you had to choose. The cost of writing code forced prioritisation, and prioritisation forced thought. Now that output is nearly free, the constraint has moved entirely to judgment — and we have no metrics for judgment, so we measure the thing that got cheap. We are optimising the one variable that no longer matters.

I have watched a team ship eleven features in a quarter and quietly break the focus management on their design system, so that every modal in the product became a trap for anyone not using a mouse. It never appeared on a dashboard. It appeared in a support ticket, six weeks later, from a customer who was polite about it, which somehow made it worse.

## The review is the worst place in the world to do design

There is a fantasy that the senior engineer becomes an editor: the agent produces, you curate, quality goes up because your taste is now applied to ten times more surface area. I have tried this. It does not work, and the reason is structural.

Design happens at the moment of decision, not at the moment of inspection. When I write a component, I am holding the whole thing in my head: the state machine, the transitions, the awkward case where the user has three tabs open and a stale token, the fact that the label will be translated into German and grow by forty percent. That model is what produces good code. Reviewing someone else's code — human or otherwise — gives you a flattened, after-the-fact view. You can catch that a thing is wrong. You cannot easily catch that a thing is *worse than an alternative you never saw considered*.

So the review becomes a filter for obvious defects, and everything subtler passes through. The codebase accumulates decisions nobody made. Six months later it is a building where every wall is load-bearing and no one knows why.

## Code you did not write is not refactorable, only replaceable

We told ourselves a comfortable lie: generate it now, clean it up later. But refactoring requires understanding, and understanding requires having built the thing or having read it closely enough to reconstruct the intent. When a module arrives fully formed from a process that cannot explain its reasoning beyond a fluent paragraph, you never develop that understanding. You develop *familiarity*, which feels like understanding and isn't.

The result is that the codebase stops being a place we maintain and becomes a place we regenerate. Each pass is plausible. Each pass is a little further from anything a human chose. And the cost of that drift doesn't show up in the sprint; it shows up in the incident, at 2 a.m., when the on-call engineer opens a file and finds a stranger's handwriting.

## We are eating the apprenticeship

This is the part that keeps me up.

Nobody is born with taste. Taste is empirical and slightly humiliating. You learn it by making a button that looks fine and watching a user miss it. You learn it by shipping a spinner that flickers and having someone tell you it makes them anxious. You learn it by spending three days on a scroll behaviour that nobody notices, and learning from that invisibility that good work is often silent. That loop — build, ship, feel the consequence, revise your instincts — is the entire mechanism. There is no shortcut and no substitute.

If agents do the building, the loop disappears. A junior who has never hand-written a state machine will not develop an intuition for when a state machine is wrong. A junior who has never spent an afternoon on a focus ring will not notice when it's missing. A junior whose whole job is approving generated diffs learns exactly one skill: how to approve generated diffs, faster.

In Germany we have a word for the alternative. *Handwerk.* You do not become a Tischler by signing off on chairs. You spend years planing wood, badly, until your hands know. We are currently dismantling the equivalent for software and calling it productivity, and in ten years we will look around and wonder where the seniors went. There will be plenty of people with ten years of tenure and no ten years of practice.

## Accountability got quietly outsourced

When something breaks now, the answer is often "the model did that." It is said without irony, in incident reviews, by adults. And it is technically true, which is the problem.

Accountability is the thing that made engineering a profession rather than a typing service. My name was on it. If it fell over, I explained why, in a room, to people who were inconvenienced. That pressure shaped every decision I made, in ways I didn't notice and now miss. It made me conservative where it mattered and brave where it was cheap. It made me *care*, in the specific sense of caring about the consequences rather than the artifact.

An agent has no consequences. It will not be embarrassed. It will not lie awake. It will not have to sit opposite the support lead and explain the eleven features and the broken modals. So the accountability migrates upward to whoever pressed the button, and that person is now accountable for more surface area than any human can hold, which means in practice they are accountable for nothing, because nothing can be held.

## I am not a Luddite, and that is the sad part

I use these tools. Every day. They are extraordinary at the things I never wanted to do: mechanical migrations across two hundred files, generating test scaffolding for a legacy module, translating a design token set, summarising a codebase I've just inherited, writing the eighth variation of a CSS grid I already understand. They make me faster at the parts of the job that were never the job.

The line I hold is simple and, I think, non-negotiable: **the agent may not make a decision I cannot defend.** Not "cannot explain" — I can always explain a generated paragraph. Defend. As in, stand behind, to a colleague, to a user, at 2 a.m. If I can't do that, the output is not mine and it does not go in.

That single rule costs me velocity. I am slower than the people around me and I can see it in the dashboards. I have made peace with it, mostly.

## What I want

I want us to stop pretending that throughput is quality with a lag. I want review budgets that assume review is the expensive part now, because it is. I want teams to be allowed to ship less and mean it more. I want juniors doing slow, unglamorous, hand-built work for two years, on purpose, the way we make any other craftsperson, and I want that to be a respected career path rather than a quaint inefficiency. I want a name on every decision, and a person who can be found when it goes wrong. I want the word "senior" to mean someone whose judgment was forged by consequences, not someone who has survived the most pull requests.

And I want us to say out loud what we all know: the thing we are building is used by people. Not users. People, with attention spans, and impairments, and bad connections, and a finite amount of patience for software that was generated quickly by something that will never have to use it.

I'll keep writing the boring parts by hand. It's the only way I know to still be good at this in five years.

*Kreuzberg, December.*
