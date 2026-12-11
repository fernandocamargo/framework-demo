import type { ChangeEvent } from "react";

import { invalid, send as sendPreview } from "./helpers/submission";

export const submit = ({
  forms: {
    change: { submit },
  },
  state: { send },
}) => submit(sendPreview.bind(undefined, send), invalid.bind(undefined, send));

export const category =
  ({ state: { send } }) =>
  (event: ChangeEvent<HTMLSelectElement>) =>
    send({ category: event.target.value, type: "category" });

export const preview = ({
  forms: {
    change: { submit },
  },
  state: { send },
}) => submit(sendPreview.bind(undefined, send), invalid.bind(undefined, send));
