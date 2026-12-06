import { createAction } from "@reduxjs/toolkit";
import { filter, firstValueFrom, fromEventPattern, startWith } from "rxjs";

import { persistor, store } from "#framework/runtime/session";

export const setLocale = createAction<string>("settings/i18n/locale/set");
export const setSkin = createAction<string>("settings/style/skin/set");

export const isSetting = (value: unknown): value is string =>
  typeof value === "string" && value.length > 0;

export const isRestored = () => persistor.getState().bootstrapped;

export const unsubscribe = (_handler: () => void, cancel: () => void) =>
  cancel();

export const restore = () =>
  firstValueFrom(
    fromEventPattern<void>(
      persistor.subscribe.bind(persistor),
      unsubscribe,
    ).pipe(startWith(undefined), filter(isRestored)),
  );

export const synchronize = async ({
  globals: { locale, skin },
}: {
  globals: { locale?: unknown; skin?: unknown };
}) => {
  await restore();

  if (isSetting(locale)) store.dispatch(setLocale(locale));

  if (isSetting(skin)) store.dispatch(setSkin(skin));
};
