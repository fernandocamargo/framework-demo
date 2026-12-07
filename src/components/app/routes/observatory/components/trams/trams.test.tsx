import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { I18nProvider } from "react-aria-components";

import { position } from "@/clients/hsl/fixtures";
import Trams from "@/components/app/routes/observatory/components/trams";
import { Clients, queries, QueryClientProvider } from "framework/testing";

import type { Feed, Mounts } from "./types";

// The map has no class of its own: its folder's path is its class.
export const MAP =
  '[class~="components/app/routes/observatory/components/trams/components/map"]';

export function collectMapNodes(mounts: Mounts, records: MutationRecord[]) {
  function isElement(node: Node): node is Element {
    return node.nodeType === Node.ELEMENT_NODE;
  }

  for (const record of records) {
    for (const node of record.addedNodes) {
      if (!isElement(node)) continue;

      if (node.matches(MAP)) addMap(mounts, node);

      for (const map of node.querySelectorAll(MAP)) addMap(mounts, map);
    }
  }
}

export function addMap(mounts: Mounts, map: Element) {
  if (!mounts.maps.includes(map)) mounts.maps.push(map);
}

export const reset = () => {
  cleanup();
  queries.clear();
};

afterEach(reset);

export function renderTrams() {
  function ignoreText() {
    return undefined;
  }

  const feed: Feed = {
    receive: ignoreText,
    subscribed: false,
  };

  function connect(receive: (text: string) => void) {
    feed.receive = receive;
    feed.subscribed = true;

    return ignoreText;
  }

  render(
    <I18nProvider locale="en">
      <QueryClientProvider client={queries}>
        <Clients value={{ hsl: { subscribe: connect } }}>
          <Trams />
        </Clients>
      </QueryClientProvider>
    </I18nProvider>,
  );

  return feed;
}

export async function verifyMapMountsOnce() {
  const mounts: Mounts = { maps: [] };

  const observer = new MutationObserver(
    collectMapNodes.bind(undefined, mounts),
  );

  observer.observe(document.body, { childList: true, subtree: true });

  try {
    const feed = renderTrams();

    const map = await screen.findByRole("img", {
      name: "Street map of central Helsinki",
    });

    expect(
      screen.getByText("Waiting for tram positions from HSL…"),
    ).toBeTruthy();
    expect(mounts.maps).toHaveLength(1);

    await waitFor(() => expect(feed.subscribed).toBe(true));
    await act(async () => feed.receive(JSON.stringify(position)));
    await waitFor(
      () => expect(screen.getByText("1 tram in view")).toBeTruthy(),
      { timeout: 2500 },
    );

    expect(
      screen.getByRole("img", { name: "Street map of central Helsinki" }),
    ).toBe(map);
    expect(
      screen.getByText("© City of Helsinki, City Survey Services"),
    ).toBeTruthy();
    expect(mounts.maps).toHaveLength(1);
  } finally {
    observer.disconnect();
  }
}

test(
  "the tram map mounts once while the feed becomes ready",
  verifyMapMountsOnce,
);
