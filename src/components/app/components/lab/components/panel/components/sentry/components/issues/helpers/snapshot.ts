import { Schema } from "effect";

import { snapshotSchema } from "./schema";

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
