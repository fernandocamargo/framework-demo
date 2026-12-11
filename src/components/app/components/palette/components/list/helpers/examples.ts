import type { Command } from "framework/ui";

export const commands: Command[] = [
  { available: true, id: "next", keys: "]", label: "Next page" },
  { available: false, id: "previous", keys: "[", label: "Previous page" },
];

export const ignore = () => undefined;
