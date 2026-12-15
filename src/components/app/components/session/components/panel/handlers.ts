import { match } from "@/components/app/components/session/helpers/accounts";
import { DEMOS } from "@/components/app/constants";

import { enter } from "./helpers/enter";
import { isElement } from "./helpers/prevent";

export const signIn =
  ({ async: { signIn }, i18n: { cookiesBlocked, refused } }) =>
  (event: { currentTarget?: Element; target: EventTarget | null }) => {
    const element =
      event.currentTarget ?? (isElement(event.target) ? event.target : null);

    const credentials = DEMOS.find(
      match.bind(undefined, element?.getAttribute("value") ?? ""),
    );

    if (!credentials) throw new Error("Unknown demo account.");

    return signIn(credentials, { cookiesBlocked, refused });
  };

export const signOut =
  ({ async: { signOut } }) =>
  () =>
    signOut();

export const submit = ({
  async: { signIn },
  forms: {
    signIn: { submit },
  },
  i18n: { cookiesBlocked, refused },
}) => submit(enter.bind(undefined, signIn, { cookiesBlocked, refused }));
