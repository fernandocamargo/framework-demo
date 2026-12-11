import type schema from "@/components/app/components/session/components/panel/forms/sign-in/schema";
import type { Messages } from "@/components/app/components/session/components/panel/types";

export default (
  signIn: (values: typeof schema.Type, messages: Messages) => Promise<void>,
  messages: Messages,
  { password, username }: typeof schema.Type,
) => signIn({ password, username: username.trim() }, messages);
