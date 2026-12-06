// A tRPC client takes its types from its server's router. Until something serves tRPC for the
// proof of concept, the client accepts any router.
export type { AnyTRPCRouter as Router } from "@trpc/server";
