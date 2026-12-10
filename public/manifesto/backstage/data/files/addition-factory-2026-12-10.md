# Draft: logged out of your own factory (#1276, #1277)

For the manifesto's "Who pays, and for how long", after the paragraph on the second doubt (training on personal plans), before "And it is not only the data". Not in the manifesto yet: it waits on the author.

## The text

There is a third doubt, and it is the bluntest: you can be logged out of your own factory. In April 2026, an automated system at Anthropic suspended more than 60 accounts at Belo, a fintech in Argentina. Workflows, integrations and past conversations went with them. "We simply got an email, and that was it, goodbye Claude," its chief technology officer [said](https://www.businesstoday.in/technology/story/never-put-all-your-eggs-in-one-basket-fintech-cto-warns-after-anthropic-suspends-60-accounts-526442-2026-04-20). The only way to appeal was a Google Form. Access came back about 15 hours later, and the [only explanation](https://www.tomshardware.com/tech-industry/artificial-intelligence/anthropic-nuked-a-companys-access-to-claude-stopping-60-employees-dead-in-their-tracks-support-via-google-form-is-the-only-recourse-for-vague-usage-policy-violation) was a false positive.

For me, this is a huge violation of a basic principle of software engineering. We teach that the core must never depend on a detail. We put the database, the framework and the vendor behind an interface, so we can swap them. Then we put the most valuable part, the way a team builds software, inside one vendor's account, in prompts tuned to one vendor's model. The formats are starting to open: [AGENTS.md and MCP](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation) now live in a foundation of the Linux Foundation. The account, the tool and the way the model behaves still belong to somebody else.

## Sources checked (2026-12-10)

- Business Today, 20 April 2026: more than 60 accounts at Belo; workflows, employee accounts, integrations and past conversations; the CTO's quote; "Never put all your eggs in one basket".
- Tom's Hardware, 21 April 2026: appeal through a Google Form; access restored after 15 hours; "the only apparent justification was that it had been a false positive". It also says it is unclear whether Anthropic reversed it on its own review or because of the public pressure.
- Linux Foundation, December 2025: the Agentic AI Foundation, with MCP (from Anthropic), AGENTS.md (from OpenAI) and goose (from Block).
- Not used: the TonePerfect post (one second-hand source; the account switching may itself break the terms), and enforcement figures that I could not trace to a primary source.

## Whose words

- The author's (#1276): "logged out of your own factory"; "a huge violation of [a] principle of software engineering".
- The curator's: the rest, from the sources above and from the author's earlier line "a place I own, not a place I rent". The principle is named as dependency inversion in conversation, but the text describes it without the term.
