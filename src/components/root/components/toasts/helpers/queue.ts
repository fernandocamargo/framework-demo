import { lazy } from "react";

export const loadNotification = () =>
  import("@/components/root/components/toasts/components/notification");

export const Notification = lazy(loadNotification);
