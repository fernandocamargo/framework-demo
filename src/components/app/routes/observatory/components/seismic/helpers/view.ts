import type { Remembered } from "@/components/app/routes/observatory/components/seismic/types";

export const select = ({ arrivals, selected }: Remembered) => ({
  arrivals,
  selected,
});
