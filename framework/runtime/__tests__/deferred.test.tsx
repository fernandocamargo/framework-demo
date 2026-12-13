import { act, cleanup, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";

import { Deferred, deferred } from "framework/ui";

afterEach(cleanup);

export const ReadyPanel = () => <button type="button">Loaded panel</button>;

export const LabelledBox = ({ label }: { label: string }) => (
  <section>{label}</section>
);

test("Deferred renders its fallback while loading and mounts once resolved", async () => {
  const pending = Promise.withResolvers<{ default: ComponentType }>();
  const load = () => pending.promise;

  render(
    <Deferred
      fallback={
        <button type="button" disabled>
          Loading panel
        </button>
      }
      load={load}
    />,
  );

  expect(
    screen
      .getByRole("button", { name: "Loading panel" })
      .hasAttribute("disabled"),
  ).toBe(true);

  await act(async () => {
    pending.resolve({ default: ReadyPanel });
    await pending.promise;
  });

  expect(
    await screen.findByRole("button", { name: "Loaded panel" }),
  ).toBeDefined();
  expect(screen.queryByRole("button", { name: "Loading panel" })).toBeNull();
});

test("Deferred mounts synchronously on remount once the loader has cached", async () => {
  const load = () => Promise.resolve({ default: ReadyPanel });
  const { unmount } = render(<Deferred load={load} />);

  expect(
    await screen.findByRole("button", { name: "Loaded panel" }),
  ).toBeDefined();

  unmount();

  render(
    <Deferred
      fallback={
        <button type="button" disabled>
          Should not show
        </button>
      }
      load={load}
    />,
  );

  expect(screen.getByRole("button", { name: "Loaded panel" })).toBeDefined();
  expect(screen.queryByRole("button", { name: "Should not show" })).toBeNull();
});

test("Deferred keeps its fallback without throwing when unmounted before resolution", async () => {
  const pending = Promise.withResolvers<{ default: ComponentType }>();
  const load = () => pending.promise;

  const { unmount } = render(
    <Deferred fallback={<span>Pending</span>} load={load} />,
  );

  expect(screen.getByText("Pending")).toBeDefined();
  unmount();

  await act(async () => {
    pending.resolve({ default: ReadyPanel });
    await pending.promise;
  });

  expect(screen.queryByRole("button", { name: "Loaded panel" })).toBeNull();
});

test("deferred() preloads typed components and mounts them synchronously on first render", async () => {
  const Box = deferred(() => Promise.resolve({ default: LabelledBox }));

  await Box.preload();

  render(<Box label="Preloaded table" />);

  expect(screen.getByText("Preloaded table")).toBeDefined();
});
