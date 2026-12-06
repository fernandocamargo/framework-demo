import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { FormEvent } from "react";

import Save from "@/components/app/routes/products/routes/:id/routes/edit/components/save";

export const prevent = (
  submit: () => void,
  event: FormEvent<HTMLFormElement>,
) => {
  event.preventDefault();
  submit();
};

export function verifySubmitting() {
  const submit = vi.fn<() => void>();
  const save = vi.fn<() => Promise<void>>().mockResolvedValue(undefined);

  const shown = render(
    <form id="product-editor" onSubmit={prevent.bind(undefined, submit)}>
      <Save
        label="Save product"
        saving={false}
        shortcut="Save the product"
        submit={save}
        enabled
      />
    </form>,
  );

  const button = screen.getByRole("button", { name: "Save product" });
  expect(button.getAttribute("type")).toBe("submit");
  expect(button.getAttribute("aria-disabled")).not.toBe("true");
  fireEvent.click(button);
  expect(submit).toHaveBeenCalledOnce();
  button.focus();
  shown.rerender(
    <form id="product-editor" onSubmit={prevent.bind(undefined, submit)}>
      <Save
        enabled={false}
        label="Save product"
        shortcut="Save the product"
        submit={save}
        saving
      />
    </form>,
  );
  expect(button.getAttribute("data-pending")).toBe("true");
  expect(document.activeElement).toBe(button);
  fireEvent.click(button);
  expect(submit).toHaveBeenCalledOnce();
}

afterEach(cleanup);

test(
  "the save control submits while idle and retains focus while the write is pending",
  verifySubmitting,
);
