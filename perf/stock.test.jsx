import { render } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import { isActive, STOCK_COLD } from "./stock.mjs";
import { seededStep } from "./visits.mjs";

export function verifySkin() {
  const shown = render(<style>{"article { color-scheme: dark; }"}</style>);
  const stylesheet = shown.container.querySelector("style");

  try {
    expect(isActive([])).toBe(false);
    expect(isActive([stylesheet])).toBe(true);
    stylesheet.sheet.disabled = true;
    expect(isActive([stylesheet])).toBe(false);
  } finally {
    shown.unmount();
  }

  expect(isActive([stylesheet])).toBe(false);
}

test(
  "the Stock skin check rejects a disabled or absent stylesheet",
  verifySkin,
);

export const evaluate = (selector, check) =>
  check([...document.querySelectorAll(selector)]);

export const locate = (selector) => ({
  count: vi.fn().mockResolvedValue(document.querySelectorAll(selector).length),
  evaluateAll: evaluate.bind(undefined, selector),
  isVisible: vi.fn().mockResolvedValue(true),
});

/** The saved settings: the settings show a group for the locale and one for the skin. */
export const PRESSED = ["pt-BR", "dark"];

export const findByRole = (role, options) => ({
  count: vi
    .fn()
    .mockResolvedValue(
      role === "button"
        ? Number(PRESSED.includes(options.name) && options.pressed)
        : role === "row"
          ? 4
          : 5,
    ),
  first: vi.fn().mockReturnValue({
    textContent: vi.fn().mockResolvedValue("Lamp A"),
  }),
  getByRole: findByRole,
});

export async function verifySavedSkin() {
  const shown = render(
    <>
      <style data-component="components/root" data-skin="dark" media="all">
        {"article { color-scheme: dark; }"}
      </style>
      <style
        data-component="components/app/routes/stock"
        data-skin="default"
        media="all"
      >
        {"article { color: white; }"}
      </style>
    </>,
    { container: document.head },
  );

  const stylesheet = shown.container.querySelector(
    'style[data-component="components/app/routes/stock"]',
  );

  const page = { getByRole: findByRole, locator: locate };
  const step = seededStep(["pt-BR", "dark"], STOCK_COLD);

  try {
    expect(await step.check(page)).toBe(true);
    stylesheet.sheet.disabled = true;
    expect(await step.check(page)).toBe(false);
    stylesheet.sheet.disabled = false;
    stylesheet.media = "not all";
    expect(await step.check(page)).toBe(false);
    stylesheet.remove();
    expect(await step.check(page)).toBe(false);
  } finally {
    shown.container.append(stylesheet);
    shown.unmount();
  }
}

test(
  "saved dark Stock rejects its disabled, inactive or absent sheet even with an active App sheet",
  verifySavedSkin,
);
