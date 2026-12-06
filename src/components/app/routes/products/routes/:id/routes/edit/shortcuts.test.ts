import { make } from "framework/testing";

import declare from "./components/save/shortcuts";
import { send } from "./helpers/submission";

export function verifyShortcut() {
  const save = vi.fn<() => Promise<void>>().mockResolvedValue(undefined);

  const shortcuts = make(declare, {
    enabled: true,
    handlers: { save },
    shortcut: "Save the product",
  });

  expect(shortcuts["Mod+S"]?.run).toBe(save);
  expect(shortcuts["Mod+S"]?.when).toBe(true);

  const locked = make(declare, {
    enabled: false,
    handlers: { save },
    shortcut: "Save the product",
  });

  expect(locked["Mod+S"]?.when).toBe(false);
  const dispatch = vi.fn<Parameters<typeof send>[0]>();
  send(dispatch, false, "save", {
    brand: "",
    category: "lighting",
    description: "",
    price: 5,
    stock: 0,
    title: "Lamp",
  });
  expect(dispatch).not.toHaveBeenCalled();
}

test(
  "the save shortcut uses a folder handler and read-only submission sends no event",
  verifyShortcut,
);
