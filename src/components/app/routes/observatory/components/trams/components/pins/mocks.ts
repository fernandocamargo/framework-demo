import type { Tram } from "@/services/trams/types";

export default {
  empty: {},
  typical: {},
};

export const routes = {
  empty: { data: [] },
  typical: { data: [{ id: "1/7", line: "7", x: 300, y: 380 }] },
} satisfies Record<string, { data: readonly Tram[] }>;
