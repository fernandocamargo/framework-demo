---
name: rxjs
description: Review and test code with imports from rxjs. Use for code that owns an Observable, a subscription, or a query-to-statechart bridge. Do not select this skill for .pipe() alone.
---

# RxJS workflow

1. Use installed RxJS 7.8.2 and `node_modules/rxjs/src` as the API authority. Read the [Sanity skill](https://github.com/sanity-io/sanity/blob/ac41214c29e799b0a9da8dc2884b3d210065f096/.agents/skills/rxjs-like-a-pro/SKILL.md) when you choose operators. Do not use RxJS Next APIs.
2. Name the producer owner and the end condition at each subscription boundary. Check what happens when the last subscriber leaves. Check whether a later subscriber starts a new producer. Check transport abort, timer cancellation, reconnect cancellation, and producer teardown. Check queued values separately from producer cancellation.
3. Choose concurrency from the required behavior. Preserve Seismic's `exhaustMap` overlap suppression. Use latest-only delivery for a search that requires it. Use a queue when writes require order. Test each intended dropped or delayed value. Check transport cancellation separately from latest-only delivery.
4. Keep source construction and teardown in small bridges. Put timing, data changes, and recoverable errors in the operator chain. Keep `next`, `error`, and `complete` handlers where a sink requires them. The feed bridge requires these handlers for its `ReadableStream` contract.
5. Keep retained data in TanStack Query and workflow state in XState. Keep UI scheduling in React. Do not add producer replay without a requirement for separate retention. Measure source emissions, query notifications, and React commits at their respective boundaries. Check the stream queue separately from the displayed item limit.
6. Choose tests for the possible failure. Use `TestScheduler` and subscription assertions for pure RxJS timing. Use controlled async tests for Promises and `AbortSignal`. Use existing browser fixtures for transport and route lifetime. Check the applicable demo boundaries below.

Demo boundaries

- Kraken socket: `src/clients/kraken/helpers/socket.ts`. Trades feed: `src/services/trades/helpers/feed.ts`. Check connected teardown, retry teardown, and bursts.
- Trams: `src/services/trams/helpers/feed.ts`. Check stale messages, expiry, and idle ticks.
- Seismic: `src/services/earthquakes/helpers/feed.ts`. Check poll and retry overlap, recovery, and reconnect cancellation.
- Async iterator bridge: `src/helpers/feed/index.ts`. Check producer teardown, queued values, and abort before the first pull.
- Query-to-XState bridge: [queries.ts](https://github.com/everything-dies/death-by-a-thousand-cuts/blob/v0.1.1/framework/runtime/queries.ts). Check the initial value, unchanged references, and observer removal when the actor stops.
- Storybook session: [session.ts](https://github.com/everything-dies/death-by-a-thousand-cuts/blob/v0.1.1/framework/storybook/session.ts). Check completed bootstrap and delayed restore.
