import { isArrival } from "@/services/earthquakes/helpers/validation";
import type { StateDone } from "framework";

export const read = (output: StateDone["output"]) => {
  if (!Array.isArray(output) || !output.every(isArrival))
    throw new Error("The detail operation returned invalid arrivals.");

  return output;
};
