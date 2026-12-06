import { ignore } from "./props";

export default {
  disabled: {
    enabled: false,
    label: "Next",
    run: ignore,
    shortcut: "Next step",
  },
  submit: {
    enabled: true,
    label: "Apply",
    run: ignore,
    shortcut: "Apply",
    submit: true,
  },
  typical: { enabled: true, label: "Next", run: ignore, shortcut: "Next step" },
};
