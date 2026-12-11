import initialize from "@/store/slices/lab/settings";
import type { Entry } from "@/store/slices/lab/types";
import { session } from "framework/session";

// Transport and cache callbacks read the existing Redux session outside React.
export const read = () => ({
  entries: session.read("lab/entries") ?? [],
  settings: session.read("lab/settings") ?? initialize(),
});

export const expire = () =>
  session.write("lab/settings", "change", { expired: true });

export const restore = () =>
  session.write("lab/settings", "change", { expired: false });

export const record = (kind: Entry["kind"], text: string) => {
  session.write("lab/entries", "append", {
    at: Date.now(),
    id: crypto.randomUUID(),
    kind,
    text,
  });
};
