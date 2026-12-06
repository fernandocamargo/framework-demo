import { record } from "@/store/slices/lab/helpers/session";
import type { Failure, Observers } from "framework";

export const log = ({ detail: { error, folder, surface } }: Failure) => {
  record("failed", `[${surface}] ${folder ?? "app"}: ${error.message}`);
};

export default ({ failures }: Observers) => {
  failures.addEventListener("failure", log);
};
