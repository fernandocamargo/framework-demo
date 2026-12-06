import { createElement } from "react";

import Choice from "@/components/app/components/settings/components/choice";
import type { Props } from "@/components/app/components/settings/components/choice/types";

export const create = (kind: Props["kind"], selected: string, label: string) =>
  createElement(Choice, {
    key: label,
    kind,
    label,
    pressed: selected === label,
  });
