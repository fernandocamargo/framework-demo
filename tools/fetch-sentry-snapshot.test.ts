import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import type { TestContext } from "node:test";

import { endpoint, fetchSentrySnapshot } from "./fetch-sentry-snapshot.ts";

const issue = {
  count: "12",
  culprit: "GET /products",
  id: "123",
  lastSeen: "2026-12-15T09:30:00Z",
  level: "error",
  permalink: "https://everything-dies.sentry.io/issues/123/",
  shortId: "STOCKROOM-1",
  status: "unresolved",
  title: "The product catalogue request timed out",
  userCount: 3,
};

async function snapshotPath(context: TestContext) {
  const directory = await mkdtemp(join(tmpdir(), "sentry-snapshot-"));
  context.after(() => rm(directory, { force: true, recursive: true }));

  return join(directory, "sentry-snapshot.json");
}

void test("writes only the allowed issue fields", async (context) => {
  const path = await snapshotPath(context);

  const request = context.mock.fn(
    async (url: RequestInfo | URL, options?: RequestInit) => {
      assert.equal(url, endpoint);
      assert.deepEqual(options?.headers, { Authorization: "Bearer fixture" });
      assert.equal(options?.signal?.aborted, false);

      return Response.json([
        {
          ...issue,
          metadata: { email: "private@example.com" },
          tags: ["secret"],
          user: { id: "private" },
        },
      ]);
    },
  );

  await fetchSentrySnapshot("fixture", path, request);

  const snapshot = JSON.parse(await readFile(path, "utf8"));
  assert.deepEqual(snapshot, {
    fetchedAt: new Date(snapshot.fetchedAt).toISOString(),
    issues: [issue],
    organization: "everything-dies",
    project: "stockroom",
  });
  assert.equal(request.mock.callCount(), 1);
});

void test("clears a stale snapshot and skips the request when the token is empty", async (context) => {
  const path = await snapshotPath(context);
  await writeFile(path, "{}");
  const request = context.mock.fn(fetch);

  await fetchSentrySnapshot(" ", path, request);

  assert.equal(request.mock.callCount(), 0);
  await assert.rejects(readFile(path), { code: "ENOENT" });
});

void test("handles HTTP errors without leaving a snapshot", async (context) => {
  const path = await snapshotPath(context);
  await writeFile(path, "{}");

  const request = context.mock.fn(
    async () => new Response(null, { status: 403 }),
  );

  await fetchSentrySnapshot("fixture", path, request);

  assert.equal(request.mock.callCount(), 1);
  await assert.rejects(readFile(path), { code: "ENOENT" });
});
