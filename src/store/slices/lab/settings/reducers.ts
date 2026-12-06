import { accepts } from "@/store/slices/lab/helpers/settings";
import type { Settings } from "@/store/slices/lab/types";

export const change =
  () =>
  (current: Settings) =>
  (changes: Partial<Settings>): Settings => {
    if (!Object.entries(changes).every(accepts))
      throw new Error("Invalid network lab settings.");

    return { ...current, ...changes };
  };
