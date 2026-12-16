import { ADDRESS } from "@/components/app/components/tour/constants";

import { describe } from "./helpers/problem";
import {
  restoreLocale as putBackLocale,
  restoreSkin as putBackSkin,
  restore,
} from "./helpers/restore";
import type { Context } from "./types";

export const STEPS = [
  "address",
  "product",
  "report",
  "slow",
  "failing",
  "person",
  "flag",
  "skin",
  "monolith",
  "language",
] as const;

export const description =
  "Each tour step demonstrates an existing app feature. Leaving restores the appearance, disables network faults, and opens the plain catalogue.";

export const context = ({ input: { locale, skin } }): Context => ({
  before: { locale, skin },
  error: null,
  remote: false,
});

export const showAddress = ({ props: { navigate } }) => {
  navigate(ADDRESS, { flushSync: true, preventScrollReset: true });

  return undefined;
};

export const openProduct = ({ props: { change, navigate } }) => {
  change({ failureRate: 0, force: 0, latency: 0, offline: false });
  navigate("/products/4?sort=price:desc", {
    flushSync: true,
    preventScrollReset: true,
  });

  return undefined;
};

export const openReport = ({ props: { change, navigate } }) => {
  change({ failureRate: 0, force: 0, latency: 0, offline: false });
  navigate("/report", { flushSync: true, preventScrollReset: true });

  return undefined;
};

export const slowRequests = ({ props: { change, navigate } }) => {
  change({ failureRate: 0, force: 0, latency: 1500, offline: false });
  navigate("/products?sort=price:desc&page=2", {
    flushSync: true,
    preventScrollReset: true,
  });

  return undefined;
};

export const breakRequests = ({ props: { change, navigate } }) => {
  change({ failureRate: 0, force: 500, latency: 0, offline: false });
  navigate("/products?sort=price:desc&page=3", {
    flushSync: true,
    preventScrollReset: true,
  });

  return undefined;
};

export const enterPerson = ({ props: { change, navigate } }) => {
  change({ failureRate: 0, force: 0, latency: 0, offline: false });
  navigate(ADDRESS, { flushSync: true, preventScrollReset: true });

  return { error: null };
};

export const readMessages = ({
  props: {
    i18n: { cookiesBlocked, refused },
  },
}) => ({ cookiesBlocked, refused });

export const rememberError = ({ event: { error } }) => ({
  error: describe(error),
});

export const forgetError = () => ({ error: null });

export const rememberRemote = () => ({ remote: true });

export const forgetRemote = () => ({ remote: false });

export const wearAtelier = ({ props: { setSkin } }) => {
  setSkin("atelier");

  return undefined;
};

export const restoreSkin = ({ context: { before }, props: { setSkin } }) => {
  putBackSkin(before, setSkin);

  return undefined;
};

export const wearMonolith = ({ props: { navigate, setSkin } }) => {
  setSkin("monolith");
  navigate("/report", { flushSync: true, preventScrollReset: true });

  return undefined;
};

export const speakPortuguese = ({ props: { setLocale } }) => {
  setLocale("pt-BR");

  return undefined;
};

export const restoreLocale = ({
  context: { before },
  props: { setLocale },
}) => {
  putBackLocale(before, setLocale);

  return undefined;
};

export const tidy = ({
  context: { before },
  props: { change, close, navigate, setLocale, setSkin },
}) => {
  change({ failureRate: 0, force: 0, latency: 0, offline: false });
  navigate("/products", { flushSync: true, preventScrollReset: true });

  restore(before, setLocale, setSkin);
  close?.();

  return { before: null, error: null, remote: false };
};

export default ({ async: { serve, signIn } }) => ({
  // The first step has no entry. React creates the actor while it renders the panel, and XState runs
  // the first step's entry then. A write to the lab there re-rendered the lab and restarted the
  // pending navigation, again and again. The launcher clears the faults when it opens.
  address: {
    description:
      "The catalogue address sorts products by price, highest first.",
    on: { leave: { actions: tidy }, next: "product" },
  },
  product: {
    description: "A product dialog opens over the catalogue.",
    entry: openProduct,
    on: {
      back: { actions: showAddress, target: "address" },
      leave: { actions: tidy },
      next: "report",
    },
  },
  report: {
    description:
      "The report opens with a live Kraken BTC/USD trade tape and FX rates.",
    entry: openReport,
    on: {
      back: "product",
      leave: { actions: tidy },
      next: "slow",
    },
  },
  slow: {
    description: "Requests wait 1.5 seconds while the second page loads.",
    entry: slowRequests,
    on: {
      back: "report",
      leave: { actions: tidy },
      next: "failing",
    },
  },
  failing: {
    description:
      "Requests fail with status 500 and the catalogue offers a retry.",
    entry: breakRequests,
    on: {
      back: "slow",
      leave: { actions: tidy },
      next: "person",
    },
  },
  person: {
    description:
      "Network faults clear, the first catalogue page returns, and Emily signs in as admin.",
    entry: enterPerson,
    exit: forgetError,
    invoke: {
      input: readMessages,
      onError: { actions: rememberError },
      src: signIn,
    },
    on: {
      back: "failing",
      leave: { actions: tidy },
      next: "flag",
    },
  },
  flag: {
    description: "The flags provider enables stock controls for everyone.",
    invoke: {
      onError: { actions: rememberRemote, target: "skin" },
      src: serve,
    },
    on: {
      back: "person",
      leave: { actions: tidy },
      next: "skin",
    },
  },
  skin: {
    description: "The page wears the atelier skin.",
    entry: wearAtelier,
    exit: forgetRemote,
    on: {
      back: { actions: restoreSkin, target: "flag" },
      leave: { actions: tidy },
      next: "monolith",
    },
  },
  monolith: {
    description:
      "The monolith skin reshapes /report into a cockpit and live tape rail.",
    entry: wearMonolith,
    on: {
      back: { actions: showAddress, target: "skin" },
      leave: { actions: tidy },
      next: "language",
    },
  },
  language: {
    description:
      "The page and tour use Brazilian Portuguese, and Finish restores the original appearance.",
    entry: speakPortuguese,
    on: {
      back: { actions: restoreLocale, target: "monolith" },
      leave: { actions: tidy },
      next: { actions: tidy },
    },
  },
});
