import { portalContainer, ToastOutlet } from "framework/ui";

import { Notification } from "./helpers/queue";

export default ({ className, i18n: { title } }) => (
  <ToastOutlet
    className={className}
    title={title}
    getContainer={portalContainer}
    notification={Notification}
  />
);
