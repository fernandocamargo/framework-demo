import { Schema } from "effect";

export const organization = "everything-dies";
export const project = "stockroom";

export const isTimestamp = (value: string) =>
  Number.isFinite(Date.parse(value));

export const timestamp = Schema.String.check(
  Schema.makeFilter(isTimestamp, { expected: "a timestamp" }),
);

export const issueSchema = Schema.Struct({
  count: Schema.String.check(Schema.isPattern(/^\d+$/u)),
  culprit: Schema.String,
  id: Schema.String,
  lastSeen: timestamp,
  level: Schema.String,
  permalink: Schema.String.check(
    Schema.isPattern(
      /^https:\/\/(?:everything-dies\.|de\.)?sentry\.io\/(?:organizations\/everything-dies\/)?issues\/\d+\/?$/u,
    ),
  ),
  shortId: Schema.String,
  status: Schema.String,
  title: Schema.String,
  userCount: Schema.Number,
});

export const snapshotSchema = Schema.Struct({
  fetchedAt: timestamp,
  issues: Schema.Array(issueSchema),
  organization: Schema.Literal(organization),
  project: Schema.Literal(project),
});

export const decode = Schema.decodeUnknownSync(snapshotSchema);

export async function loadSnapshot() {
  try {
    const response = await fetch(
      `${import.meta.env.BASE_URL}sentry-snapshot.json`,
    );

    if (
      !response.ok ||
      !response.headers
        .get("content-type")
        ?.toLowerCase()
        .includes("application/json")
    ) {
      return null;
    }

    return decode(await response.json());
  } catch {
    return null;
  }
}
