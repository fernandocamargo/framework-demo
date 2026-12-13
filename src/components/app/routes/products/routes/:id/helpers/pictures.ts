import { createElement } from "react";
import { Button } from "react-aria-components";

export const render = (
  picture: (values: { index: number; title: string }) => string,
  title: string,
  active: number,
  select: (index: number) => void,
  source: string,
  index: number,
) =>
  createElement(
    "li",
    { key: source },
    createElement(
      Button,
      {
        "aria-label": picture({ index: index + 1, title }),
        "aria-pressed": index === active,
        onPress: select.bind(undefined, index),
        type: "button",
      },
      createElement("img", {
        alt: "",
        decoding: "async",
        src: source,
      }),
    ),
  );
