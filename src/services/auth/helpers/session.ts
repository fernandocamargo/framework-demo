import { restore } from "@/store/slices/lab/helpers/session";

export const GUEST = "dummyjson:guest";

// Normal sign-out keeps this tab as a guest without requiring a network request.
export const isSignedOut = () => sessionStorage.getItem(GUEST) === "true";

export const leave = async () => {
  sessionStorage.setItem(GUEST, "true");
  restore();
};

export const enter = () => {
  sessionStorage.removeItem(GUEST);
};
