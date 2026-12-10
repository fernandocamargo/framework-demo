# Draft: the plateau, and its oldest proof (#1327, #1328)

For the manifesto's "Not only the web, and not my invention", after the paragraph on the JVM's cousins and before "The agent world is moving the same way". Not in the manifesto yet: it waits on the author.

## The text

The oldest cousin may prove the point best. Since Ericsson released Erlang/OTP as [open source in 1998](https://www.erlang.org/news/96), its community has written servers, state machines and supervisors as [behaviours](https://www.erlang.org/doc/system/design_principles.html): the code is split into "a generic part (a behaviour module) and a specific part (a callback module)". The framework owns the process, the message loop, the timeouts and the restarts. The programmer writes a few [callbacks](https://www.erlang.org/doc/apps/stdlib/gen_server.md), `init`, `handle_call`, `handle_cast`, one decision each. Those callbacks have barely changed in more than 25 years: the biggest addition, `handle_continue`, came in 2018.

A whole community agreed on a set of contracts, and then mostly consumed it. That is the plateau I am after: a team, an organisation or a community maps its factory to the fullest, and then only uses it. It stays intact until something as disruptive as a new HTTP verb arrives. A harness cannot reach that plateau on purpose. It can only hope for the best.

## Sources checked (2026-12-11)

- erlang.org, "Erlang/OTP - 17 Years of Open Source" (news 96): released as open source on 8 December 1998.
- erlang.org, OTP design principles, "Behaviours": the quoted sentence.
- erlang.org, gen_server: the callbacks, and `handle_continue`, which came with OTP 21.0 (June 2018, per the release write-ups).

## Whose words

- The author's (#1327): the plateau, "never look at it again, only consume it", a team, an org or a community, "unless there is a new HTTP verb", "simply hoping for the best".
- The curator's: the Erlang/OTP facts and the first paragraph.
