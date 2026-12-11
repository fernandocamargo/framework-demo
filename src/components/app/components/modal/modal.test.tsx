import {
  act,
  cleanup,
  fireEvent,
  render as mount,
  screen,
  waitFor,
} from "@testing-library/react";
import { Suspense, use } from "react";
import type { PropsWithChildren, ReactNode } from "react";
import { Button, Heading } from "react-aria-components";
import { ErrorBoundary } from "react-error-boundary";
import { createMemoryRouter, Link, MemoryRouter, Outlet } from "react-router";
import { RouterProvider } from "react-router/dom";

import { render as renderOutlet } from "@/components/app/routes/products/routes/:id/helpers/outlet";
import { DialogScope } from "framework/ui";

import Modal from ".";

export const wrap = ({ children }: PropsWithChildren) => (
  <ErrorBoundary fallback={<p>Failed</p>}>{children}</ErrorBoundary>
);

export const render = (content: ReactNode) => mount(content, { wrapper: wrap });

export const Read = ({ pending }: { pending: Promise<string> }) => (
  <Heading slot="title">{use(pending)}</Heading>
);

export const Render = () => (
  <>
    <Link to="/products/1?tag=one&tag=two">Open</Link>
    <Outlet />
  </>
);

export const verifyFocus = (opener: HTMLElement) =>
  expect(document.activeElement).toBe(opener);

export async function activate(opener: HTMLElement) {
  opener.click();
  await Promise.resolve();
}

export async function settle(
  resolve: (value: string) => void,
  pending: Promise<string>,
) {
  resolve("Ready");
  await pending;
}

export async function checkLoading() {
  const receive = vi.fn<(resolve: (value: string) => void) => void>();
  const pending = new Promise<string>(receive);
  const [resolve] = receive.mock.calls[0] ?? [];

  if (!resolve) throw new Error("Expected the content resolver.");

  const router = createMemoryRouter(
    [
      {
        children: [
          {
            element: (
              <Modal pathname="/products">
                <Suspense fallback={<Heading slot="title">Reading</Heading>}>
                  <Read pending={pending} />
                </Suspense>
              </Modal>
            ),
            path: "1",
          },
        ],
        element: <Render />,
        path: "/products",
      },
    ],
    { initialEntries: ["/products?tag=one&tag=two"] },
  );

  render(
    <div className="components/root">
      <RouterProvider router={router} />
    </div>,
  );
  const opener = screen.getByRole("link", { name: "Open" });

  opener.focus();
  await act(activate.bind(undefined, opener));
  const dialog = screen.getByRole("dialog", { name: "Reading" });
  expect(dialog.closest('[class~="components/root"]')).not.toBeNull();

  await act(settle.bind(undefined, resolve, pending));
  expect(await screen.findByRole("dialog", { name: "Ready" })).toBe(dialog);
  fireEvent.keyDown(dialog, { code: "Escape", key: "Escape" });
  await waitFor(verifyFocus.bind(undefined, opener));
  expect(router.state.location.pathname).toBe("/products");
  expect(router.state.location.search).toBe("?tag=one&tag=two");
}

afterEach(cleanup);

test(
  "the shell survives loading and restores focus after the first Escape",
  checkLoading,
);

export async function checkPortal() {
  const shown = render(
    <div className="components/root">
      <MemoryRouter>
        <DialogScope>
          <Modal label="Themed dialog" pathname="/products">
            Content
            <Button slot="close">Close</Button>
          </Modal>
        </DialogScope>
      </MemoryRouter>
    </div>,
  );

  const dialog = await screen.findByRole("dialog", { name: "Themed dialog" });
  await waitFor(verifyFocus.bind(undefined, dialog));
  const root = shown.container.querySelector('[class~="components/root"]');

  expect(root).not.toBeNull();
  expect(dialog.closest('[class~="components/root"]')).toBe(root);

  expect(
    dialog.closest('[class~="components/app/components/modal"]')?.parentElement,
  ).toBe(root);
}

test(
  "an initially open dialog portals into the themed Root without a ref",
  checkPortal,
);

export const LATE_TITLE = "late-dialog-title";

export async function checkLateTitle() {
  const shown = render(
    <div className="components/root">
      <MemoryRouter>
        <Modal labelledBy={LATE_TITLE} pathname="/products">
          <p>Reading content</p>
        </Modal>
      </MemoryRouter>
    </div>,
  );

  await screen.findByText("Reading content");
  const dialog = screen.getByRole("dialog");
  shown.rerender(
    <div className="components/root">
      <MemoryRouter>
        <Modal labelledBy={LATE_TITLE} pathname="/products">
          <Heading id={LATE_TITLE} slot="title">
            Ready
          </Heading>
        </Modal>
      </MemoryRouter>
    </div>,
  );
  expect(screen.getByRole("heading", { name: "Ready" })).not.toBeNull();
  expect(await screen.findByRole("dialog", { name: "Ready" })).toBe(dialog);
  shown.rerender(
    <div className="components/root">
      <MemoryRouter>
        <Modal labelledBy={LATE_TITLE} pathname="/products">
          <Heading id={LATE_TITLE} slot="title">
            Editor
          </Heading>
        </Modal>
      </MemoryRouter>
    </div>,
  );
  expect(screen.getByRole("dialog", { name: "Editor" })).toBe(dialog);
}

test(
  "the retained dialog resolves a title that mounts after its first slot check",
  checkLateTitle,
);

export async function checkNavigation() {
  const router = createMemoryRouter(
    [
      { element: <p>Catalogue</p>, path: "/products" },
      {
        children: [
          {
            element: <Heading id={LATE_TITLE}>Edit product</Heading>,
            path: "edit",
          },
          { element: <Heading id={LATE_TITLE}>Lamp A</Heading>, index: true },
          {
            element: <Heading id={LATE_TITLE}>Delete Lamp A?</Heading>,
            path: "delete",
          },
        ],
        element: (
          <Modal labelledBy={LATE_TITLE} pathname="/products">
            {renderOutlet}
          </Modal>
        ),
        path: "/products/:id",
      },
    ],
    { initialEntries: ["/products/1/edit?q=lamp"] },
  );

  render(
    <div className="components/root">
      <RouterProvider router={router} />
    </div>,
  );
  const dialog = await screen.findByRole("dialog", { name: "Edit product" });

  await act(() => router.navigate("/products/1?q=lamp"));
  expect(await screen.findByRole("dialog", { name: "Lamp A" })).toBe(dialog);
  await act(() => router.navigate("/products/1/edit?q=lamp"));
  expect(await screen.findByRole("dialog", { name: "Edit product" })).toBe(
    dialog,
  );
  await act(() => router.navigate("/products/1/delete?q=desk&tag=one&tag=two"));
  expect(await screen.findByRole("dialog", { name: "Delete Lamp A?" })).toBe(
    dialog,
  );
  fireEvent.keyDown(dialog, { code: "Escape", key: "Escape" });
  await screen.findByText("Catalogue");
  expect(router.state.location.pathname).toBe("/products");
  expect(router.state.location.search).toBe("?q=desk&tag=one&tag=two");
}

test(
  "the compiled shell retains its hook order and identity across sibling routes",
  checkNavigation,
);
