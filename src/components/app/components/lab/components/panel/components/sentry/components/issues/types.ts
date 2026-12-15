import type { issueSchema, snapshotSchema } from "./helpers/schema";

export type SentrySnapshotIssue = typeof issueSchema.Type;

export type Props = { snapshot?: null | typeof snapshotSchema.Type };
