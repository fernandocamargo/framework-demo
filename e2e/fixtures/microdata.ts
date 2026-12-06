import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";
import { Schema } from "effect";
import { readFileSync } from "node:fs";

import { checkMicrodata } from "../../framework/microdata/check.ts";

export const vocabulary = Schema.decodeUnknownSync(
  Schema.Struct({
    members: Schema.Record(Schema.String, Schema.String),
    pending: Schema.mutable(Schema.Array(Schema.String)),
    properties: Schema.Record(
      Schema.String,
      Schema.Struct({
        domains: Schema.mutable(Schema.Array(Schema.String)),
        ranges: Schema.mutable(Schema.Array(Schema.String)),
      }),
    ),
    superseded: Schema.mutable(Schema.Array(Schema.String)),
    types: Schema.Record(
      Schema.String,
      Schema.mutable(Schema.Array(Schema.String)),
    ),
    version: Schema.String,
  }),
)(JSON.parse(readFileSync("framework/microdata/vocabulary.json", "utf8")));

export const check = async (page: Page) => {
  expect(await page.evaluate(checkMicrodata, vocabulary), page.url()).toEqual(
    [],
  );
};
