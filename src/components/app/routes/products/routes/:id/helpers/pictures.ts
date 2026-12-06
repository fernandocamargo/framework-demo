import { createElement } from "react";

export const render = (
  picture: (values: { index: number; title: string }) => string,
  title: string,
  source: string,
  index: number,
) =>
  createElement(
    "li",
    { key: source },
    createElement("img", {
      alt: picture({ index: index + 1, title }),
      itemProp: "image",
      loading: "lazy",
      src: source,
    }),
  );
