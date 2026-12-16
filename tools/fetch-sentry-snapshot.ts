import { Schema } from "effect";
import { rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

import {
  issueSchema,
  organization,
  project,
} from "../src/components/app/components/lab/components/panel/components/sentry/components/issues/helpers/schema.ts";

export const endpoint = `https://de.sentry.io/api/0/projects/${organization}/${project}/issues/?query=is:unresolved&limit=8`;

export const sanitize = Schema.decodeUnknownSync(Schema.Array(issueSchema));

export async function fetchSentrySnapshot(
  token = process.env.SENTRY_ISSUES_TOKEN ?? process.env.SENTRY_AUTH_TOKEN,
  path = "public/sentry-snapshot.json",
  request = fetch,
) {
  try {
    await rm(path, { force: true });

    if (!token?.trim()) {
      process.stdout.write(
        "Skipping Sentry snapshot. No auth token configured.\n",
      );

      return;
    }

    const response = await request(endpoint, {
      headers: { Authorization: `Bearer ${token.trim()}` },
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      process.stderr.write(
        `Sentry snapshot unavailable (HTTP ${response.status}).\n`,
      );

      return;
    }

    const issues = sanitize(await response.json()).slice(0, 8);

    const snapshot = {
      fetchedAt: new Date().toISOString(),
      issues,
      organization,
      project,
    };

    await writeFile(path, `${JSON.stringify(snapshot, null, 2)}\n`);
  } catch {
    process.stderr.write("Could not generate the Sentry snapshot.\n");
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  await fetchSentrySnapshot();
}
