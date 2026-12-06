import { HttpError } from "@/helpers/http";
import type { Profile } from "@/services/auth/types";

export const isProfile = (body: unknown): body is Profile =>
  body !== null &&
  typeof body === "object" &&
  "id" in body &&
  typeof body.id === "number" &&
  Number.isSafeInteger(body.id) &&
  body.id > 0 &&
  "username" in body &&
  typeof body.username === "string" &&
  "firstName" in body &&
  typeof body.firstName === "string" &&
  "lastName" in body &&
  typeof body.lastName === "string" &&
  "image" in body &&
  typeof body.image === "string" &&
  "role" in body &&
  (body.role === "admin" || body.role === "moderator" || body.role === "user");

export const read = ({
  firstName,
  id,
  image,
  lastName,
  role,
  username,
}: Profile): Profile => ({ firstName, id, image, lastName, role, username });

export const recover = (error: Error): null => {
  if (error instanceof HttpError && error.status === 401) return null;

  throw error;
};

export const refuse = (message: string, error: Error): never => {
  if (error instanceof HttpError && error.status === 401)
    throw new Error(message, { cause: error });

  throw error;
};

export const reject = (message: string, error: Error): never => {
  throw new Error(message, { cause: error });
};
