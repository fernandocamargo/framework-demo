import { createTRPCClient, httpBatchLink } from "@trpc/client";

import type { Router } from "./types";

export default ({ environment: { TRPC_URL } }) =>
  createTRPCClient<Router>({ links: [httpBatchLink({ url: TRPC_URL })] });
