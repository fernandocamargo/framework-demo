import type { Failure, Observers } from "framework";

export const log = ({ detail: { error, folder, surface } }: Failure) => {
  const { error: write } = console;

  write(`[${surface}] ${folder ?? "app"}`, error);
};

export default ({ failures }: Observers) => {
  failures.addEventListener("failure", log);
};
