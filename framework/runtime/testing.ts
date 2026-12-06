import { createIntl } from "react-intl";

import { SOURCE_LOCALE } from "./constants.ts";
import { flatten, translate } from "./i18n";
import type { I18n, MessageSource } from "./types.ts";

/** The clients' context Root provides, so a test can render what reads the services with the clients it needs. */
export { Clients } from "./clients";

export { default as FlagProvider } from "./flag-provider";

export { useBooleanFlagValue } from "./flags";

export { Interim } from "./interim";

export { queries, read } from "./queries";

/**
 * Makes a service's operation, or a folder's read, with only what it reads: a test gives the clients
 * and services its destructuring names, as the framework's hooks give them.
 */
export const make = <Made, Injection>(
  factory: (injection: Injection) => Made,
  given: { [Key in keyof Injection]?: Partial<Injection[Key]> },
) =>
  // SAFETY: the factory destructures only what the test gives; the rest of the injection is never read.
  factory(given as Injection);

/** The provider Root renders, so a test can render a folder that reads or writes `session`. */
export { Session } from "./session";

export { build } from "./statechart";

/**
 * Builds a folder's messages for tests in the source language or with the supplied
 * translations, such as `{ "components/x/title": "…" }`.
 */
export function messagesOf<
  Module extends { default: MessageSource },
  Path extends string = "test",
>(
  module: Module,
  locale?: string,
  translated?: Record<string, string>,
  path?: Path,
): I18n<Module, Path>;
export function messagesOf(
  module: { default: MessageSource },
  locale = "en",
  translated: Record<string, string> = {},
  path = "test",
) {
  const spec = { i18n: module, path };

  return translate(spec, createIntl(flatten(spec, locale, translated)));
}

/** react-intl's `intl` for a locale, as a layer gets it from its provider. */
export const intlOf = (locale = "en") =>
  createIntl({ defaultLocale: SOURCE_LOCALE, locale, messages: {} });

export { QueryClientProvider } from "@tanstack/react-query";
