import type { Mocks } from "framework";

import { commands, ignore } from "./helpers/examples";
import type { Props } from "./types";

export default {
  empty: {
    commands: [],
    onClose: ignore,
    onSelect: ignore,
    searchable: true,
    title: "Command palette",
  },
  emptyHelp: {
    commands: [],
    onClose: ignore,
    onSelect: ignore,
    searchable: false,
    title: "Keyboard shortcuts",
  },
  keyboardHelp: {
    commands,
    onClose: ignore,
    onSelect: ignore,
    searchable: false,
    title: "Keyboard shortcuts",
  },
  typical: {
    commands,
    onClose: ignore,
    onSelect: ignore,
    searchable: true,
    title: "Command palette",
  },
} satisfies Mocks<Props>;
