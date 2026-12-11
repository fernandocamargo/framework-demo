import type { Rules } from "./types.ts";

export type { Rules } from "./types.ts";

export const install = ({ path, rules, skin }: Rules) => {
  if (typeof document === "undefined") return;

  const escaped = CSS.escape(path);

  const layer = skin
    ? `[data-skin="${CSS.escape(skin)}"]`
    : ":not([data-skin])";

  const existing = document.head.querySelector<HTMLStyleElement>(
    `style[data-component="${escaped}"]${layer}`,
  );

  const sheet = existing ?? document.createElement("style");
  sheet.dataset.component = path;
  sheet.textContent = rules ? `@layer styles {\n${rules}\n}` : "";

  if (skin) {
    sheet.dataset.skin = skin;
    sheet.media = "all";
  }

  if (!existing) {
    const peer = skin
      ? document.head.querySelector<HTMLStyleElement>(
          `style[data-component="${escaped}"][data-skin]`,
        )
      : null;

    document.head.insertBefore(
      sheet,
      peer
        ? peer.nextSibling
        : skin
          ? null
          : document.head.querySelector("style[data-component][data-skin]"),
    );
  }

  if (skin)
    for (const previous of Array.from(
      document.head.querySelectorAll<HTMLStyleElement>(
        `style[data-component="${escaped}"][data-skin]`,
      ),
    ))
      if (previous !== sheet) previous.media = "not all";
};
