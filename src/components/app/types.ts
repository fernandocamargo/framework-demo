export type Intent = { target?: EventTarget; type: "cancel" | "close" };

export type Message = { type: Intent["type"] };
