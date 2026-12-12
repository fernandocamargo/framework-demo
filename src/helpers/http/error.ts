import type { HttpErrorDetails } from "./types.ts";

export class HttpError extends Error {
  readonly method?: string;
  override name = "HttpError";
  readonly path?: string;

  constructor(
    readonly status: number,
    message: string,
    details: HttpErrorDetails = {},
  ) {
    super(
      message,
      details.cause === undefined ? undefined : { cause: details.cause },
    );
    this.method = details.method;
    this.path = details.path;
  }
}
