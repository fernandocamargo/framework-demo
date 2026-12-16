// Continuous global invariants asserted across DST scenarios and randomized steps.
// Catches uncaught errors, stuck loading/pending/inert locks, auth/ACL leaks,
// and raw transport strings leaking into user-visible notices.

import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";

export type InvariantExpectations = {
  allowConsoleErrors?: boolean;
  role?: "admin" | "guest" | "moderator" | "user";
};

export type InvariantMonitor = {
  assertQuiescent: (expectations?: InvariantExpectations) => Promise<void>;
  clear: () => void;
  pageErrors: string[];
  unexpectedConsoleErrors: string[];
};

const REACT_OR_RUNTIME_ERROR =
  /React|Minified React error|Hydration|Warning:|Maximum update depth|Cannot read properties|Uncaught/iu;

const RAW_TRANSPORT_LEAK =
  /\b(TypeError|SyntaxError|ReferenceError|ECONNREFUSED|AbortError)\b|at https?:\/\//u;

export const attachInvariants = (page: Page): InvariantMonitor => {
  const pageErrors: string[] = [];
  const unexpectedConsoleErrors: string[] = [];

  page.on("pageerror", (error) => {
    pageErrors.push(error.message);
  });

  page.on("console", (message) => {
    if (message.type() !== "error") return;

    const text = message.text();

    // Handled framework pipeline logs (`[read]`, `[write]`) are expected under injected faults;
    // React invariant errors and uncaught crashes are never allowed.
    if (REACT_OR_RUNTIME_ERROR.test(text)) unexpectedConsoleErrors.push(text);
  });

  const assertQuiescent = async (
    expectations: InvariantExpectations = {},
  ): Promise<void> => {
    // Wait for any in-flight framework activity/transitions to settle.
    await page.evaluate("window.__framework?.idle?.()");

    // 1. Zero uncaught runtime errors or React invariant console errors.
    expect(pageErrors, "Expected zero uncaught pageerror exceptions").toEqual(
      [],
    );
    expect(
      unexpectedConsoleErrors,
      "Expected zero React or uncaught runtime console errors",
    ).toEqual([]);

    // 2. Liveness: no stuck pending buttons, stuck non-interim aria-busy controls,
    // or orphaned inert locks on <main> when no modal dialog is open.
    const liveness = await page.evaluate(() => {
      const pendingButtons = document.querySelectorAll(
        'button[data-pending="true"]',
      ).length;

      const busyButtons = document.querySelectorAll(
        'button[aria-busy="true"]',
      ).length;

      const openDialogs = document.querySelectorAll(
        '[role="dialog"], [role="alertdialog"]',
      ).length;

      const main = document.querySelector("main");
      const stuckInertMain = openDialogs === 0 && Boolean(main?.inert);

      const alerts = Array.from(
        document.querySelectorAll('[role="alert"], [role="alertdialog"]'),
      ).map((node) => node.textContent ?? "");

      return {
        alerts,
        busyButtons,
        openDialogs,
        pendingButtons,
        stuckInertMain,
      };
    });

    expect(liveness.pendingButtons, "Stuck button[data-pending='true']").toBe(
      0,
    );
    expect(liveness.busyButtons, "Stuck button[aria-busy='true']").toBe(0);
    expect(liveness.stuckInertMain, "Orphaned inert lock on <main>").toBe(
      false,
    );

    // 3. No raw transport/runtime stack strings leaked into visible alerts or toasts.
    for (const alertText of liveness.alerts)
      expect(
        RAW_TRANSPORT_LEAK.test(alertText),
        `Raw transport error leaked into visible alert: ${alertText}`,
      ).toBe(false);

    // 4. Auth/ACL soundness:
    // - `guest` and `user` never see admin-only stock write controls (`stockCount = "admins"`).
    // - `user` (read-only role) also never sees product edit or create links.
    if (expectations.role === "guest" || expectations.role === "user") {
      const selector =
        expectations.role === "user"
          ? 'button[aria-label="Add one to stock"], button[aria-label="Remove one from stock"], a[href$="/edit"], a[href="/products/new"]'
          : 'button[aria-label="Add one to stock"], button[aria-label="Remove one from stock"]';

      const privilegedCount = await page.locator(selector).count();

      expect(
        privilegedCount,
        `Privileged controls rendered for role=${expectations.role}`,
      ).toBe(0);
    }
  };

  return {
    assertQuiescent,
    clear: () => {
      pageErrors.length = 0;
      unexpectedConsoleErrors.length = 0;
    },
    pageErrors,
    unexpectedConsoleErrors,
  };
};
