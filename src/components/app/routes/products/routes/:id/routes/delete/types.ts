export type Props = { intent?: EventTarget };

export type Events = { cancel: object; confirm: { guest: boolean } };

export type Context = { error: string; needsSignIn: boolean; title: string };
