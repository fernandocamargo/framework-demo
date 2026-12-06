import { effectTsResolver } from "@hookform/resolvers/effect-ts";
import { Schema } from "effect";
import { createFormControl } from "react-hook-form";

import { products } from "@/clients/dummyjson/fixtures";
import { prepare } from "@/components/app/routes/products/routes/:id/routes/edit/helpers/values";

import seed from "./index";
import schema from "./schema";

export const defaults = {
  brand: "North",
  category: "lighting",
  description: " A lamp. ",
  price: "12.345",
  stock: "2.9",
  title: " A lamp ",
};

export function verifyValidation() {
  const decode = Schema.decodeUnknownSync(schema);
  expect(prepare(decode(defaults))).toEqual({
    brand: "North",
    category: "lighting",
    description: "A lamp.",
    price: 12.35,
    stock: 2,
    title: "A lamp",
  });

  for (const changes of [
    { title: "" },
    { title: "  " },
    { category: "" },
    { price: "0" },
    { price: "-1" },
    { price: "" },
    { stock: "-1" },
    { stock: "" },
  ]) {
    expect(() => decode({ ...defaults, ...changes })).toThrow(/./);
  }

  expect(decode({ ...defaults, stock: "0" }).stock).toBe(0);
}

export function verifySeeding() {
  const product = products[0];

  if (!product) throw new Error("Missing fixture.");
  expect(seed({ routes: { data: { ...product, images: [] } } })).toMatchObject({
    brand: "North",
    price: "30",
    stock: "0",
    title: product.title,
  });
  expect(seed({ routes: { data: {} } })).toMatchObject({
    price: "",
    stock: "0",
    title: "",
  });
}

export async function verifyNoRequest() {
  const save = vi.fn<(values: (typeof schema)["Type"]) => void>();

  const form = createFormControl({
    defaultValues: { ...defaults, title: "" },
    resolver: effectTsResolver(schema),
  });

  for (const name of [
    "brand",
    "category",
    "description",
    "price",
    "stock",
    "title",
  ] as const)
    form.register(name);
  await form.handleSubmit(save)();
  expect(save).not.toHaveBeenCalled();
  expect(form.getFieldState("title").error).toBeDefined();
}

test(
  "the Effect schema follows the editor validation and payload rules",
  verifyValidation,
);

test("defaults follow the product values", verifySeeding);

test("an invalid title blocks the save operation", verifyNoRequest);
