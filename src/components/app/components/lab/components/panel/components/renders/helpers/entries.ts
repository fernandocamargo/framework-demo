import { createElement } from "react";

import type { FolderCount } from "@/components/app/components/lab/components/panel/components/renders/types";

import { shortFolder } from "./format";

export const renderItem = ({ count, folder }: FolderCount) =>
  createElement(
    "li",
    { key: folder },
    createElement("code", { title: folder }, shortFolder(folder)),
    createElement("data", { value: count }, `×${count}`),
  );

export const renderEntries = (entries: readonly FolderCount[]) =>
  entries.map(renderItem);
