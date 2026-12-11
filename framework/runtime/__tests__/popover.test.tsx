import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import { Interim } from "#framework/runtime/interim";
import { PopoverBody } from "framework/ui";

afterEach(cleanup);

test("PopoverBody defers mounting until its popover trigger is clicked", () => {
  render(
    <section>
      <button popoverTarget="demo-popover" type="button">
        Open
      </button>
      <div id="demo-popover" popover="auto">
        <PopoverBody popoverId="demo-popover">
          <span>Loaded content</span>
        </PopoverBody>
      </div>
    </section>,
  );

  expect(screen.queryByText("Loaded content")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Open" }));
  expect(screen.getByText("Loaded content")).toBeDefined();
});

test("PopoverBody mounts immediately when inline or interim", () => {
  const { rerender } = render(
    <PopoverBody>
      <span>Inline content</span>
    </PopoverBody>,
  );

  expect(screen.getByText("Inline content")).toBeDefined();

  rerender(
    <Interim value>
      <PopoverBody popoverId="interim-popover">
        <span>Interim content</span>
      </PopoverBody>
    </Interim>,
  );

  expect(screen.getByText("Interim content")).toBeDefined();
});
