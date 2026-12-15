export const populated = {
  fetchedAt: "2026-12-15T10:00:00Z",
  issues: [
    {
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
    },
  ],
  organization: "everything-dies",
  project: "stockroom",
} as const;

export default {
  typical: { snapshot: populated },
  unavailable: { snapshot: null },
};
