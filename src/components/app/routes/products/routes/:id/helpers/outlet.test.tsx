import { cleanup, render, screen } from "@testing-library/react";
import {
  createMemoryRouter,
  RouterProvider,
  useOutletContext,
  useParams,
} from "react-router";

import { create } from "@/components/app/components/modal/helpers/intent";
import { connect } from "@/components/app/routes/products/routes/:id/routes/edit/stage";

export const Read = ({ intent }: { intent: EventTarget }) => {
  const context = useOutletContext<EventTarget>();
  const { id } = useParams();

  return <output>{`${context === intent}:${id}`}</output>;
};

export function verifyContext() {
  const intent = create();

  const router = createMemoryRouter(
    [
      {
        element: connect(<Read intent={intent} />, intent),
        path: "/products/:id/edit",
      },
    ],
    { initialEntries: ["/products/1/edit?q=lamp"] },
  );

  render(<RouterProvider router={router} />);
  expect(screen.getByRole("status").textContent).toBe("true:1");
  expect(router.state.location.search).toBe("?q=lamp");
}

afterEach(cleanup);

test(
  "the story outlet supplies its intent and keeps route parameters",
  verifyContext,
);
