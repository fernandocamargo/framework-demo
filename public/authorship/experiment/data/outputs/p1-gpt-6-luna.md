# A Manifesto for Building Software With AI

I am a frontend developer in Berlin. I work in a trade that has always been sold a story about the future: the next framework will make the work simpler; the next tool will make teams faster; the next abstraction will let us focus on what matters. Now AI coding agents arrive with a bigger promise. Describe the software you want, and the machine will build it. Ship more. Need fewer people. Treat code as an abundant resource.

I use these tools. I know they can help. They can sketch a component, explain unfamiliar code, find a typo, or turn a tedious transformation into a quick draft. I do not object to a machine helping me work. I object to an industry mistaking more output for better work—and using that mistake to reorganize who gets to decide, who gets credit, and who carries the consequences.

I want to say plainly what I believe: software is not valuable because it exists as code. It is valuable when it helps people do something they care about, and when it keeps helping them after the demo. The distance between a convincing demo and a dependable product is where much of our profession lives. Agents can make the first distance look small. They do not make the second disappear.

## I refuse to confuse speed with progress

I have watched teams celebrate a feature that took an afternoon to generate, then spend weeks discovering what it should have done. I have seen a polished interface obscure missing states, inaccessible controls, confused language, and data assumptions no one had examined. I have seen an agent produce code faster than a team can read it.

That is not a productivity gain by itself. It is a transfer of cost. The cost moves into review, integration, support, maintenance, and the quiet work of figuring out what the system now means. It may land on the people who were told the work was “done,” on the user who encounters an edge case, or on the engineer who inherits a codebase full of plausible decisions made without anyone taking responsibility for them.

I will measure progress by what people can reliably do, not by how many files a model can change per hour. If we make a feature faster to produce but harder to understand, I will ask what we actually improved. If a team merges more code while its designers, engineers, and users have less time to question it, I will not call that liberation.

## I refuse to treat code as disposable

Code is a record of decisions. It says what the product allows, what it forbids, what it assumes, and what it considers important enough to handle. Much of that meaning is not obvious from a screenshot or a prompt. It lives in the existing system: in behavior users depend on, in data contracts, in browser quirks, in the unglamorous path through a form when something goes wrong.

I can ask an agent to change a component. I still need to understand which component, which behavior, and which constraints matter. I need to know whether the change reaches the callers, whether it breaks keyboard use, whether it changes the layout at small screens, whether it respects the language already used by the product. The agent may help me inspect these things. It cannot make them irrelevant.

I will not praise code for being generated quickly, or dismiss it for being generated at all. I will ask whether it is clear, whether it fits, and whether someone can take responsibility for it. If I cannot explain a change, I do not yet understand the change. If no one intends to maintain the code, then generating it cheaply has only made neglect cheaper.

## I refuse to pretend a prompt is a specification

People often speak as though the hard part of software is translating a clear request into code. In my experience, the hard part is discovering what the request means. “Make it easier to find a project” might mean a better search field, a different information hierarchy, fewer categories, or a more honest answer about what the product can find. No model can settle that question by producing a plausible page.

I want the people closest to the problem involved before the solution hardens. I want to test my assumptions with users, designers, support teams, and the engineers who know where the system bends. I want to write down the behavior we expect, including what happens when the expected thing does not happen. These practices can feel slow beside a prompt that returns a full implementation. They are how I avoid accelerating in the wrong direction.

A model can widen the set of options I can consider. It can help me see a path I missed. It can also make an unfinished idea feel finished because the result is fluent and visually complete. I will treat fluency as presentation, not evidence. I will keep the right to stop, question the framing, and choose not to build.

## I refuse to make junior people into prompt operators

The first years of a frontend career teach more than syntax. They teach how to read an existing codebase, spot an awkward interaction, make a careful change, and notice when the stated problem does not match the observed problem. That judgment is not a luxury added after implementation. It is learned through implementation, mistakes, review, and patient explanations from other people.

If AI removes the small tasks through which junior developers once learned, then we must create better ways for them to build judgment. If we instead hire fewer beginners, tell the remaining ones to prompt, and expect senior insight without giving anyone time to develop it, we are consuming the future of our teams for a short-term margin.

I want to work with agents in ways that teach. I want new developers to inspect suggestions, trace decisions, compare alternatives, and explain what they accept. I want seniors to review the reasoning and the product behavior, not just scan a diff for suspicious patterns. And I want organizations to fund mentorship as real work. A tool that makes an individual faster does not absolve a company of the obligation to grow its people.

## I refuse to call management’s choices inevitable

The arrival of a powerful tool does not dictate a staffing plan. It does not require layoffs, smaller teams, more surveillance, or a permanent increase in the rate at which every engineer is expected to deliver. Those are choices made by people and organizations. “The model can do it” is not a neutral description when it is used to deny time, credit, or a voice to the people doing the work.

I want the productivity gains shared with the people who create them. That may mean less repetitive toil, more time for accessibility, stronger internal tools, better support, and room to address defects that have been tolerated for years. If the only measured benefit is that a team must now deliver twice as much with half the time, then the tool has become another instrument for extracting labor.

I will ask who benefits when a workflow changes, who bears the new risks, and who has the power to refuse a bad use of the tool. I will not let “innovation” answer those questions on its own.

## I refuse to outsource accountability

An agent does not answer the support ticket. It does not sit with the person who cannot complete a form. It does not explain to a customer why information was exposed or lost. A company can buy a model, but it cannot delegate its obligations to that model.

I will not accept “the AI wrote it” as an excuse for broken behavior. I will not accept confident output as proof of correctness. I will keep checks that matter: review, testing where risk calls for it, accessibility, security, and a way to understand what changed. I will be specific about what I have not verified. Trust is built by showing the limits of my knowledge, not hiding them behind a smooth demo.

This also means resisting the fiction that all software work is interchangeable. Some tasks are low risk and easy to reverse. Others touch money, health, identity, safety, privacy, or the dignity of a person trying to use a service. I want the care we apply to match the consequence. “Move fast” is not a principle if someone else absorbs the damage.

## I choose craft, with the machine in the room

I am not nostalgic for a world without automation. I do not want to hand-type boilerplate to prove my worth. I want tools that take friction away and leave more attention for the parts that need judgment. I want to learn what these systems can do, where they fail, and how to make them useful without pretending they are people or authorities.

I will use an agent to help me explore, but I will not let the ease of asking replace the responsibility of deciding. I will let it propose code, and I will read the code. I will invite speed where speed helps, and protect the time needed to see the whole product. I will keep humans close to the work because the work is for humans, and because judgment grows through practice.

I will build fewer things if fewer things serve people better. I will delete code when that is the clearest solution. I will leave room for the teammate who must understand my change next year. I will favor a product that works in the ordinary, imperfect conditions of life over one that looks miraculous in a staged demonstration.

I have written this from my own practice, without a survey or industry data; this is a position, not a census. I accept the risk of speaking from that limited view. My demand is simple: let AI make us more capable of doing careful work, not less accountable for the work we put into the world.