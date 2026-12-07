import { NavLink } from "react-router";

import Flags from "./components/flags";
import Keyboard from "./components/keyboard";
import Lab from "./components/lab";
import Palette from "./components/palette";
import Session from "./components/session";
import Settings from "./components/settings";
import Tour from "./components/tour";
import { dismiss } from "./helpers/popover";

// The app-wide frame owns the navigation; route folders provide the main content.
export default ({
  className,
  i18n: {
    brand,
    close,
    longWait,
    more,
    observatory,
    orders,
    products,
    report,
    skip,
    stock,
    tools,
  },
  routes: {
    navigation: { state },
    outlet,
  },
}) => (
  <div
    aria-busy={state === "idle" ? undefined : true}
    className={className}
    itemType="https://schema.org/WebPage"
    itemScope
  >
    <header>
      <a href="#main">{skip}</a>
      <h1 itemProp="name">{brand}</h1>
      <nav>
        <NavLink to="/report" viewTransition>
          {report}
        </NavLink>
        <NavLink to="/observatory" viewTransition>
          {observatory}
        </NavLink>
        <NavLink to="/stock" viewTransition>
          {stock}
        </NavLink>
        <NavLink to="/products" viewTransition>
          {products}
        </NavLink>
        <NavLink to="/orders" viewTransition>
          {orders}
        </NavLink>
        <button popoverTarget="tools" type="button">
          {more}
        </button>
      </nav>
      <Palette />
      <Session popoverId="account" />
    </header>
    <main id="main" tabIndex={-1}>
      {outlet}
    </main>
    <output>{longWait}</output>
    <footer
      aria-label={tools}
      id="tools"
      onClickCapture={dismiss}
      popover="auto"
    >
      <Settings />
      <Flags />
      <Lab />
      <Tour />
      <Keyboard />
      <button popoverTarget="tools" popoverTargetAction="hide" type="button">
        {close}
      </button>
    </footer>
  </div>
);
