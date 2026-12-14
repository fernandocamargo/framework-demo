import { Predicate } from "effect";
import type { MouseEvent } from "react";

export const isElement = (target: EventTarget | null): target is Element =>
  Predicate.hasProperty(target, "getAttribute") &&
  Predicate.isFunction(target.getAttribute);

export const demoState = { selected: "" };

export const prevent = (event: { preventDefault(): void }) => {
  event.preventDefault();
};

export const chooseDemo = <
  SignIn extends (event: MouseEvent<HTMLButtonElement>) => void,
>(
  signIn: SignIn,
  event: MouseEvent<HTMLButtonElement>,
) => {
  demoState.selected = event.currentTarget.value;
  signIn(event);
};

export const panelState = <
  SignIn extends (event: MouseEvent<HTMLButtonElement>) => void,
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
  if (!enteringDemo) demoState.selected = "";

  const busy = entering || enteringDemo || leaving;
  const flag = busy ? ("true" as const) : undefined;

  return {
    activeDemo: enteringDemo ? demoState.selected : "",
    busy,
    flag,
    onDemo: busy ? undefined : chooseDemo.bind(undefined, signIn),
    onSignOut: busy ? undefined : signOut,
    onSubmit: busy ? prevent : submit,
    onSubmitClick: busy ? prevent : undefined,
    problem: submitProblem ?? demoProblem,
  };
};
