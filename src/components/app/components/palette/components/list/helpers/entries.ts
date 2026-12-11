import { createElement } from "react";

import CommandItem from "@/components/app/components/palette/components/list/components/command";
import Key from "@/components/app/components/palette/components/list/components/key";
import type { Command } from "framework/ui";

export const describe = (
  available: string,
  unavailable: string,
  command: Command,
) => createElement(Key, { available, command, key: command.id, unavailable });

export const render = (command: Command) =>
  createElement(CommandItem, { ...command, key: command.id });
