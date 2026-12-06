# Statecharts

Before changing a component's `state` layer, its events, or the statechart runtime, read [the statechart workflow](.agents/skills/statecharts/SKILL.md).

Add a colocated actor test for each new statechart and update the scenario that covers every behavior change. Run the affected tests and `npm run check:state-tests`. The full `npm run check` also runs the statechart tests.

Before changing RxJS code or a subscription bridge, read [the RxJS workflow](.agents/skills/rxjs/SKILL.md).

Before changing Effect code, read [the Effect workflow](.agents/skills/effect/SKILL.md).
