import { lazy } from "react";

import { find } from "@/helpers/portal";
import { ToastOutlet } from "framework/ui";

import { loadNotification } from "./helpers/queue";

export const Notification = lazy(loadNotification);

export default ({ className, i18n: { title } }) => (
  <ToastOutlet
    className={className}
    title={title}
    getContainer={find}
    notification={Notification}
  />
);
