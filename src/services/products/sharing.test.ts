import type { QueryFunctionContext } from "@tanstack/react-query";
import { find, prepare } from "framework-typescript-plugin/plugin/interim.ts";
import { prepareRead } from "framework-typescript-plugin/plugin/services.ts";
import { invoke } from "framework-typescript-plugin/runtime/operations.ts";
import { readFileSync } from "node:fs";
import path from "node:path";
import { runInNewContext } from "node:vm";

import { BASE_URL } from "@/clients/dummyjson/constants";
import { categories as fixtures } from "@/clients/dummyjson/fixtures";
import { createHttp } from "@/helpers/http";
import type { Wire } from "@/helpers/http/types";
import { make, queries, read } from "framework/testing";

import { categories } from "./index";
import type { Category } from "./types";

export const connect = (wire: Wire) => ({
  products: {
    categories: make(categories, {
      clients: { dummyjson: createHttp({ baseUrl: BASE_URL, wire }) },
    }),
  },
});

export const isRead = (
  value: unknown,
): value is (
  injection: { services: ReturnType<typeof connect> },
  context: QueryFunctionContext,
) => Promise<Category[]> => typeof value === "function";

// The build plans the app's reads once and hands each read its part, so the test does too.
export const plan = prepare(path.resolve("src"));

export const compile = (folder: string) => {
  const root = path.resolve("src");
  const file = path.join(root, folder, "async.ts");

  const { code } = prepareRead({
    classification: { describeRead: find.bind(undefined, plan) },
    className: folder,
    code: readFileSync(file, "utf8"),
    file,
    root,
    runtime: path.resolve("framework/runtime/index.ts"),
    services: [
      {
        index: path.resolve("src/services/products/index.ts"),
        segments: ["products"],
      },
    ],
  });

  const load: unknown = runInNewContext(
    code
      .replaceAll(/^import .*$/gm, "")
      .replaceAll(/^export (?:default |\{).*$/gm, "")
      .replaceAll("export function ", "function ") + "\ninvokeRead;",
    { frameworkReadOperation: invoke },
  );

  if (!isRead(load)) throw new Error("Missing compiled folder read.");

  return load;
};

export const resultsFolder =
  "components/app/routes/products/components/results";

export const categoryFolder =
  "components/app/routes/products/routes/:id/routes/edit/components/category";

export const readResults = compile(resultsFolder);
export const readCategory = compile(categoryFolder);

export const load = (
  services: ReturnType<typeof connect>,
  folder: string,
  operation: ReturnType<typeof compile>,
) =>
  queries.fetchQuery(
    read(
      ["framework", "read", folder],
      operation.bind(undefined, { services }),
    ),
  );

export const respond = async () => Response.json(fixtures);

export async function verifySharing() {
  const wire = vi.fn<Wire>().mockImplementation(respond);
  const services = connect(wire);

  try {
    const answers = await Promise.all([
      load(services, resultsFolder, readResults),
      load(services, categoryFolder, readCategory),
    ]);

    expect(answers).toEqual([fixtures, fixtures]);
    expect(wire).toHaveBeenCalledOnce();
    expect(wire.mock.calls[0]?.[0]).toBe(`${BASE_URL}/products/categories`);
    expect(
      queries.getQueriesData({ queryKey: ["framework", "read", "operation"] }),
    ).toHaveLength(1);
  } finally {
    queries.clear();
  }
}

test("two folder reads share one products.categories request", verifySharing);
