import { http, HttpResponse } from "msw";
import type { HttpResponseResolver } from "msw";

import { isCredentials, match, people } from "./auth.ts";
import { BASE_URL } from "./constants.ts";
import {
  carts,
  categories,
  detailedCarts,
  inventory,
  picture,
  PICTURES,
  products,
  reviews,
  users,
} from "./fixtures.ts";
import { compare, identify, matches } from "./helpers/mocks.ts";

export const readInventory = () => HttpResponse.json(inventory);

export const readPicture = () =>
  new HttpResponse(picture, { headers: { "content-type": "image/svg+xml" } });

export const readCategories = () => HttpResponse.json(categories);

export const readProducts: HttpResponseResolver = ({ params, request }) => {
  const { searchParams } = new URL(request.url);

  if (searchParams.get("select") === "title,category,price,stock")
    return readInventory();

  const found = products
    .filter(
      matches.bind(
        undefined,
        String(params.category ?? ""),
        searchParams.get("q") ?? "",
      ),
    )
    .sort(
      compare.bind(
        undefined,
        searchParams.get("sortBy") ?? "title",
        searchParams.get("order") ?? "asc",
      ),
    );

  const skip = Number(searchParams.get("skip") ?? 0);
  const limit = Number(searchParams.get("limit") ?? 30);

  return HttpResponse.json({
    products: found.slice(skip, limit === 0 ? undefined : skip + limit),
    total: found.length,
  });
};

export const readProduct: HttpResponseResolver = ({ params, request }) => {
  const product = products.find(identify.bind(undefined, String(params.id)));

  if (!product)
    return HttpResponse.json(
      { message: "Product not found." },
      { status: 404 },
    );

  if (new URL(request.url).searchParams.get("select") === "reviews")
    return HttpResponse.json({ reviews: product.id === 1 ? reviews : [] });

  return HttpResponse.json({ ...product, images: [product.thumbnail] });
};

export const writeProduct: HttpResponseResolver = async ({
  params,
  request,
}) => {
  const product = products.find(identify.bind(undefined, String(params.id)));
  const body: unknown = await request.json();

  if (!product)
    return HttpResponse.json(
      { message: "Product not found." },
      { status: 404 },
    );

  if (!isStock(body))
    return HttpResponse.json({ message: "Invalid stock." }, { status: 400 });

  return HttpResponse.json({ ...product, stock: body.stock });
};

export const isStock = (body: unknown): body is { stock: number } =>
  body !== null &&
  typeof body === "object" &&
  "stock" in body &&
  typeof body.stock === "number" &&
  Number.isSafeInteger(body.stock) &&
  body.stock >= 0;

export const readCarts = () =>
  HttpResponse.json({ carts, total: carts.length });

export const readCart: HttpResponseResolver = ({ params }) => {
  const cart =
    carts.find(identify.bind(undefined, String(params.id))) ??
    detailedCarts.find(identify.bind(undefined, String(params.id)));

  return cart
    ? HttpResponse.json(cart)
    : HttpResponse.json({ message: "Cart not found." }, { status: 404 });
};

export const readUsers = () =>
  HttpResponse.json({ total: users.length, users });

export const readUser: HttpResponseResolver = ({ params }) => {
  const user = users.find(identify.bind(undefined, String(params.id)));

  return user
    ? HttpResponse.json(user)
    : HttpResponse.json({ message: "User not found." }, { status: 404 });
};

export const readProfile: HttpResponseResolver = ({ cookies }) => {
  const person = people.find(
    match.bind(undefined, cookies.demoAccount ?? "emilys"),
  );

  return person
    ? HttpResponse.json(person)
    : HttpResponse.json({ message: "Guest." }, { status: 401 });
};

export const signIn: HttpResponseResolver = async ({ request }) => {
  const body: unknown = await request.json();

  const person = isCredentials(body)
    ? people.find(match.bind(undefined, body.username))
    : undefined;

  if (!person || !isCredentials(body) || person.password !== body.password)
    return HttpResponse.json(
      { message: "Invalid credentials." },
      { status: 400 },
    );

  return HttpResponse.json(
    {},
    {
      headers: {
        "set-cookie": `demoAccount=${person.username}; Path=/; SameSite=Lax`,
      },
    },
  );
};

export const refresh: HttpResponseResolver = ({ cookies }) =>
  cookies.demoAccount
    ? HttpResponse.json(
        {},
        { headers: { "set-cookie": "demoRenewed=true; Path=/; SameSite=Lax" } },
      )
    : HttpResponse.json({ message: "Guest." }, { status: 401 });

export const revoke: HttpResponseResolver = () =>
  HttpResponse.json(
    {},
    {
      headers: {
        "set-cookie": "demoAccount=; Max-Age=0; Path=/; SameSite=Lax",
      },
    },
  );

export const refuse: HttpResponseResolver = ({ params }) => {
  const status = Number(params.status);

  return HttpResponse.json(
    { message: `The server answered ${status}.` },
    { status },
  );
};

export default [
  http.get("*/auth/me", readProfile),
  http.post("*/auth/login", signIn),
  http.post("*/auth/refresh", refresh),
  http.post("*/auth/logout", revoke),
  http.get(`${BASE_URL}/http/:status`, refuse),
  http.get(`${BASE_URL}/products`, readProducts),
  http.get(`${BASE_URL}/products/categories`, readCategories),
  http.get(`${BASE_URL}/products/search`, readProducts),
  http.get(`${BASE_URL}/products/category/:category`, readProducts),
  http.get(`${BASE_URL}/products/:id`, readProduct),
  http.patch(`${BASE_URL}/products/:id`, writeProduct),
  http.get(`${BASE_URL}/carts`, readCarts),
  http.get(`${BASE_URL}/carts/:id`, readCart),
  http.get(`${BASE_URL}/users`, readUsers),
  http.get(`${BASE_URL}/users/:id`, readUser),
  http.get(PICTURES, readPicture),
];
