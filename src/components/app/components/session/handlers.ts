import { DEMOS, match } from "./helpers/accounts";
import enter from "./helpers/enter";

export const signIn =
  ({ async: { signIn }, i18n: { cookiesBlocked, refused } }) =>
  (event: { target: Element }) => {
    const credentials = DEMOS.find(
      match.bind(undefined, event.target.getAttribute("value") ?? ""),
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
