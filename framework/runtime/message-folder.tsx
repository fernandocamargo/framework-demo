import { useSuspenseQueries } from "@tanstack/react-query";
import { Suspense, useDeferredValue } from "react";
import { useLocale } from "react-aria-components";
import { IntlProvider } from "react-intl";

import { useInterim } from "./interim.ts";
import type { MessageFolderProps, MessageQuery, Passed } from "./types.ts";

export const MessageContent = ({
  Component,
  props,
  query,
}: MessageFolderProps) => {
  const { locale } = useLocale();
  const deferred = useDeferredValue(locale);
  const [messages] = useSuspenseQueries({ queries: [query(deferred)] });

  return (
    <IntlProvider
      defaultLocale={messages.data.defaultLocale}
      locale={messages.data.locale}
      messages={messages.data.messages}
    >
      <Component {...props} />
    </IntlProvider>
  );
};

export const StaticMessageFolder = (
  Component: MessageFolderProps["Component"],
  query: MessageQuery,
  props: Passed,
) => (
  <Suspense fallback={null}>
    <MessageContent Component={Component} props={props} query={query} />
  </Suspense>
);

export const MessageFolder = (
  Component: MessageFolderProps["Component"],
  query: MessageQuery,
  props: Passed,
) => {
  const interim = useInterim();

  const content = (
    <MessageContent Component={Component} props={props} query={query} />
  );

  return interim ? content : <Suspense fallback={null}>{content}</Suspense>;
};
