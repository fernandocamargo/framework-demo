import { deferred } from "framework/ui";

export const ignore = () => undefined;

export const loadTable = () => import("@/components/app/components/table");

export const Table = deferred(loadTable);
