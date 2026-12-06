import { DocsContainer } from "@storybook/addon-docs/blocks";
import { act, render, waitFor } from "@testing-library/react";
import { Channel } from "storybook/internal/channels";
import { DocsContext, StoryStore } from "storybook/preview-api";

import { FolderDocs } from "./docs.tsx";
import type { Folder } from "./types.ts";

export const importEmpty = async () => ({});

export const stop = async () => {};

export const renderEmpty = () => stop;

test("raw sources load when the folder docs mount and remain stable during that visit", async () => {
  const code = "export default () => <p>Source text</p>;";

  const load = vi.fn<Folder["sources"][number]>(() =>
    Promise.resolve({ default: code }),
  );

  const folder: Folder = {
    files: [{ layer: "render", name: "render.tsx" }],
    path: "components/example",
    reads: { all: [], byLayer: {}, names: {} },
    sources: [load],
  };

  const store = new StoryStore({ entries: {}, v: 5 }, importEmpty, {});
  const context = new DocsContext(new Channel({}), store, renderEmpty, []);
  expect(load).not.toHaveBeenCalled();

  const view = await act(async () =>
    render(
      <DocsContainer context={context}>
        <FolderDocs folder={folder} />
      </DocsContainer>,
    ),
  );

  await waitFor(() =>
    expect(view.container.querySelector("pre")?.textContent).toContain(
      "Source text",
    ),
  );
  expect(load).toHaveBeenCalledTimes(1);
  view.rerender(
    <DocsContainer context={context}>
      <FolderDocs folder={folder} />
    </DocsContainer>,
  );
  expect(load).toHaveBeenCalledTimes(1);
  view.unmount();
});
