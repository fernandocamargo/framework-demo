# I Still Open the Browser

The first thing I do with a new form is try to lose the data. I type a few lines, turn off the network and press Save. In one review, the button spun, an error appeared, and everything I’d typed vanished. The pull request said the form handled network failures. There was even a passing test for the error message.

I’m a senior frontend developer in Berlin. A fair amount of my job consists of deciding what a person gets to keep when our software fails. I’m angry about how quickly my industry has learned to treat that part of the work as a delay.

I use coding agents. I’ve asked one to find where a component gets its default value in a repository I barely know. I’ve used one to draft a test fixture that would have taken me an hour of tedious editing. I like getting that hour back. What bothers me is what happens to it next. I could spend it using the thing we’re about to ship, or my team could be expected to ship another thing. Increasingly, the company has already made that decision for us.

## Someone still has to read it

When an agent can turn a ticket into a large patch before lunch, generating the patch stops being the scarce part. On my team, the scarce part is an afternoon in which somebody who understands the application can trace a change through its callers, run it against realistic data and give the author a considered answer. That afternoon is easy to divide into meetings and almost impossible to put back together.

I’ve opened a pull request for a small interaction and found a new shared hook, an extra dependency and changes to two screens outside the ticket. Each addition had a plausible explanation. Understanding why the additions belonged together took longer than building the interaction would have. The author had saved time. The team had spent it.

I want us to count that time. If we’re going to talk seriously about productivity, include the reviewer’s second pass, the support tickets, the rollback and the afternoon someone spends working out why a change to the billing page broke account settings. I want to know whether a change was still easy to fix six months later. The measurements we put in front of leadership shape the work people feel allowed to do. A chart that ends at merge leaves most of the people affected by the change out of the picture.

## I want to see it used

I live in Berlin. I’ve tried to finish a form on the U8 with one thumb, a bag wedged between my feet and a connection that came and went. I remember how quickly my attention shifted from the form’s instructions to finding out whether it had kept what I’d entered. At my desk, with a large monitor and a reliable connection, I have to make an effort to remember that feeling.

So I put long German labels into narrow layouts. I open dialogs with the keyboard and see where focus goes when they close. I press Back halfway through a flow. I fill the page with an account that has years of history, where the empty-state illustration has long since given way to a list of several hundred things. I ask someone unfamiliar with the feature to use it and keep quiet when they pause over the button I thought was obvious.

An agent can help me set up many of those checks. I want that help. I still have to decide what the software should do when two of its promises collide. If I close a dialog with Escape, should the application preserve the edits? It depends on what the dialog is for, how much work I stand to lose and what I’ve already been told will happen. The ticket called it a modal. We had to supply the rest.

This is why I get impatient when someone watches a polished demo and asks why the feature needs another day. I can use that day to find out what the demo left out. I’ve watched a person press Tab three times, lose track of where they were and assume they had done something wrong. I want our estimate to include the time it takes to take their experience seriously.

## I put my name on the change

I’ve caught myself writing “the agent decided” in a review reply. I deleted it. I had accepted the change and asked a colleague to spend time on it. If I can’t give that colleague a reason for a decision, the patch needs more work from me.

That obligation includes knowing how to back out a change. If a release starts dropping people’s edits at four on a Friday, I want the engineer on call to be able to find the code responsible, understand what it changed and revert it without undoing three unrelated improvements. A small, coherent patch gives that engineer a chance to go home on time. I think about that colleague when a tool offers to clean up everything nearby.

The same applies to the material I give an agent. When a support ticket contains someone’s name, address and the details of a payment problem, there’s a human being inside that convenient debugging context. I can usually reproduce the bug with a made-up account. The few minutes it takes to do that belong in the estimate, too. I’m the one deciding where the information goes.

## I want juniors to get real work

I learned frontend development by being given changes small enough to finish and real enough to matter. A senior developer once asked me to explain what happened between pressing Submit and seeing the confirmation. I could explain my component. I had only a vague idea of the request, the retry and the point at which the server had actually saved anything. We traced it together. I remember that afternoon every time I have to decide when to show “Saved.”

I hear people describe that kind of ticket as something an agent can do now. Of course it can produce a patch. The ticket was also how I learned which questions to ask. On a healthy team, an experienced engineer has time to sit with a junior while they follow a request through the system. The junior gets to propose a fix, explain it, see where their understanding was incomplete and try again. An agent can help both of them investigate. Somebody still has to make room for the conversation.

I want junior developers to get features they can own and to be there when those features meet real users. I want them to hear from support and see a bug come back after they thought they’d fixed it. If all we give them is a queue of generated changes to approve, we’ll be asking them to exercise judgment while cutting out much of the experience that develops it.

## I want a say in how we use these tools

I want teams to decide where agents help based on the work they actually do. I want a developer to be able to say, in planning, that a tool saved them half a day on one change and cost them half a day on another. I want that to be ordinary information about the work. I’ve sat through enough tool rollouts to recognize the moment when admitting a tool made something harder starts to sound like admitting you’re bad at your job.

I want the hours we genuinely save to be available for things we have spent years claiming we value. Give me an afternoon with the support team and the bugs they keep explaining to customers. Give a designer and an engineer time to sit together and work through the awkward states in a checkout. Give the developer on call a quieter week. If a tool makes it possible to do good work in a shorter day, I want the shorter day to be among the outcomes we consider.

My part is concrete. I’ll use agents where I can check their work. I’ll keep my changes small enough that a colleague can review them during an ordinary working day. I’ll show the behavior I’m asking the team to ship, including the point where it fails. When I’m asked for an estimate, I’ll include the time it takes to understand the change, whoever typed it.

I’ve left the five-year forecasts aside. Tomorrow morning I’ll open the browser, type a few lines and drop the connection. If the save fails, I want the person who wrote those words to still have them.