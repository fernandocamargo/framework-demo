import { createElement } from "react";

import Notification from "@/components/root/components/toasts/components/notification";
import type { Given } from "@/components/root/components/toasts/types";

export const render = ({ toast }: Given) =>
  createElement(Notification, { toast });
