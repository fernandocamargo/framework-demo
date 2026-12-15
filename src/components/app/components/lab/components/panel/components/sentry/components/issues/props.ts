import type { Intl } from "framework";

import type { SentrySnapshotIssue } from "./types";

export const present = (
  formatDate: Intl["formatDate"],
  issue: SentrySnapshotIssue,
) => ({
  ...issue,
  seen: formatDate(issue.lastSeen, { dateStyle: "medium", timeStyle: "short" }),
});

export default ({ data, intl: { formatDate }, snapshot = data }) => ({
  available: Boolean(snapshot),
  issues: snapshot?.issues.map(present.bind(undefined, formatDate)) ?? [],
});
