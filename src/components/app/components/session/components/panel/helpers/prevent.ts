import { Predicate } from "effect";

export const isElement = (target: EventTarget | null): target is Element =>
  Predicate.hasProperty(target, "getAttribute") &&
  Predicate.isFunction(target.getAttribute);

export const prevent = (event: { preventDefault(): void }) => {
  event.preventDefault();
};

export const panelState = <
  SignIn extends (...args: never[]) => void,
  SignOut extends (...args: never[]) => void,
  Submit extends (...args: never[]) => void,
>(
  entering: boolean,
  enteringDemo: boolean,
  leaving: boolean,
  submitProblem: Error | null,
  demoProblem: Error | null,
  signIn: SignIn,
  signOut: SignOut,
  submit: Submit,
) => {
  const busy = entering || enteringDemo || leaving;
  const flag = busy ? ("true" as const) : undefined;

  return {
    busy,
    flag,
    onDemo: busy ? undefined : signIn,
    onSignOut: busy ? undefined : signOut,
    onSubmit: busy ? prevent : submit,
    onSubmitClick: busy ? prevent : undefined,
    problem: submitProblem ?? demoProblem,
  };
};
