import { expect, test } from "vitest";

import "#framework/runtime/interim";

export function verifyPrinted() {
  const rules = document.head.querySelector(
    'style[data-component="framework/interim"]',
  )?.textContent;

  expect(rules).toContain("color: transparent");
  expect(rules).toContain("text-shadow: none");
  expect(rules).toContain("-webkit-text-fill-color: transparent");
  expect(rules).toContain(":is(img, svg, canvas, video)");
  expect(rules).toContain("visibility: hidden");
  expect(rules).not.toMatch(
    /background|border-color|border-radius|box-shadow|filter:/,
  );
}

test(
  "interim leaves the printed layout and hides unknown ink and media",
  verifyPrinted,
);
