import type { NavigateOptions, To } from "react-router";
import { createActor, createMachine } from "xstate";

import { create, matches } from "@/components/app/helpers/intent";
import { follow } from "@/components/app/helpers/listener";

import { dismiss } from "./helpers/navigation";

export async function verifyClosing() {
  const navigate =
    vi.fn<(destination: number | To, options?: NavigateOptions) => void>();

  const parameters = new URLSearchParams("q=lamp&page=2");
  await dismiss(navigate, "/products", parameters);
  expect(navigate).toHaveBeenCalledWith(
    { pathname: "/products", search: "q=lamp&page=2" },
    { flushSync: true, preventScrollReset: true, viewTransition: true },
  );
  const onDismiss = vi.fn<() => void>();
  await dismiss(navigate, "/products", parameters, onDismiss);
  expect(onDismiss).toHaveBeenCalledOnce();
  expect(navigate).toHaveBeenCalledTimes(1);
}

test(
  "the modal uses a dismiss handler when supplied and otherwise retains catalogue navigation",
  verifyClosing,
);

export async function verifyIntent() {
  const navigate =
    vi.fn<(destination: number | To, options?: NavigateOptions) => void>();

  const target = create();

  expect(matches(target)).toBe(true);
  expect(matches(undefined)).toBe(false);
  expect(matches({})).toBe(false);
  const sendBack = vi.fn<() => void>();

  const actor = createActor(
    createMachine({
      invoke: { input: { target, type: "close" }, src: follow },
      on: { close: { actions: sendBack } },
    }),
  ).start();

  try {
    await dismiss(
      navigate,
      "/products",
      new URLSearchParams(),
      undefined,
      target,
    );
    expect(sendBack).toHaveBeenCalledOnce();
    expect(navigate).not.toHaveBeenCalled();
    await dismiss(
      navigate,
      "/products",
      new URLSearchParams(),
      undefined,
      create(),
    );
    expect(sendBack).toHaveBeenCalledOnce();
    expect(navigate).toHaveBeenCalledOnce();
  } finally {
    actor.stop();
  }

  await dismiss(
    navigate,
    "/products",
    new URLSearchParams(),
    undefined,
    target,
  );
  expect(sendBack).toHaveBeenCalledOnce();
  expect(navigate).toHaveBeenCalledTimes(2);
}

test(
  "a close intent reaches only its shell's listener and unsubscribes with the content",
  verifyIntent,
);
