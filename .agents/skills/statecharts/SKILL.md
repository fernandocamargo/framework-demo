---
name: statecharts
description: Design, review, and test framework state layers and XState v5 actor behavior. Use for state.ts, state/index.ts, changes to dispatched events or invoked operations, and statechart runtime changes.
---

# Statechart workflow

1. State the observable rule and the event sequence that exercises it. For a bug, reproduce the failure on the current actor first. Include the relevant alternative guard outcome, failure, retry, cancellation, or restoration case.
2. Keep workflow modes in the chart. The form owns drafts, the router owns address state, and the query owns fetched data. Derive presentation flags and pass request payloads through typed events when the actor can read them directly.
3. Use the existing folder layers and generated state API. Keep guards synchronous. Run state-scoped asynchronous work with `invoke` and forward its signal through the transport when that work can be cancelled. Review the initial state, and make any intended reentry explicit.
4. Test with the actor built by `framework/testing`, controlled services, and concrete events. Place the test in `state.test.ts` or `state.test.tsx` next to the layer, or in `state/index.test.ts` or `state/index.test.tsx` for a folder layer. For generated paths, use the installed v5 `xstate/graph` and derive expectations independently of the chart under test.
5. Keep Storybook states for visual inspection and browser tests for focus, DOM identity, and request behavior. Run `npm run check:state-tests` and the affected actor and integration tests.

Upstream references

- [State management](https://github.com/statelyai/skills/blob/9aa729a85e17ce27311eebe1c8f6d1dc39853f50/skills/state-management/SKILL.md)
- [XState v5](https://github.com/statelyai/skills/blob/9aa729a85e17ce27311eebe1c8f6d1dc39853f50/skills/xstate-v5/SKILL.md)
- [State-machine review](https://github.com/statelyai/skills/blob/9aa729a85e17ce27311eebe1c8f6d1dc39853f50/skills/stately/SKILL.md)
- [XState v5 graph testing](https://stately.ai/docs/xstate/v5/graph)
