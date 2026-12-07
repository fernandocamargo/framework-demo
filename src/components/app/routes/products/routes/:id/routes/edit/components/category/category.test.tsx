import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";

import { BASE_URL } from "@/clients/dummyjson/constants";
import { categories } from "@/clients/dummyjson/fixtures";
import Category from "@/components/app/routes/products/routes/:id/routes/edit/components/category";
import { createHttp } from "@/helpers/http";
import type { Wire } from "@/helpers/http/types";
import {
  Clients,
  queries,
  QueryClientProvider,
  Session,
} from "framework/testing";

import mocks from "./mocks";
import Stage from "./stage";

export const respond: Wire = async (address) => {
  expect(new URL(address).pathname).toBe("/products/categories");

  return Response.json(categories);
};

export const Story = () => <Category {...mocks.typical} />;

export async function verifyIsolation() {
  const clients = {
    dummyjson: createHttp({ baseUrl: BASE_URL, wire: respond }),
  };

  render(
    <QueryClientProvider client={queries}>
      <Session>
        <Clients value={clients}>
          <MemoryRouter>
            <Stage>
              <Story />
            </Stage>
          </MemoryRouter>
        </Clients>
      </Session>
    </QueryClientProvider>,
  );
  const select = await screen.findByDisplayValue("Lighting");
  expect(select).toBe(screen.getByRole("combobox", { name: "Category" }));

  expect(select).toHaveProperty("value", "lighting");
  expect(select.closest("form")).not.toBeNull();
  fireEvent.change(select, { target: { value: "audio" } });
  expect(mocks.typical.field.form.getValues("category")).toBe("audio");
}

export const reset = () => {
  cleanup();
  queries.clear();
};

afterEach(reset);

test(
  "the category story renders its own example field through the Story wrapper",
  verifyIsolation,
);
