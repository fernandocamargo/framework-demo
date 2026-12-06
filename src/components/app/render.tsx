import { NavLink } from "react-router";

import Flags from "./components/flags";
import Keyboard from "./components/keyboard";
import Lab from "./components/lab";
import Palette from "./components/palette";
import Session from "./components/session";
import Settings from "./components/settings";
import Tour from "./components/tour";

// The app-wide frame owns the navigation; route folders provide the main content.
export default ({
  className,
  i18n: { brand, observatory, orders, products, report, skip, stock },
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
      <a className="skip" href="#main">
        {skip}
      </a>
      <h1 itemProp="name">{brand}</h1>
      <nav>
        <NavLink className="react-aria-Link" to="/report">
          {report}
        </NavLink>
        <NavLink className="react-aria-Link" to="/observatory">
          {observatory}
        </NavLink>
        <NavLink className="react-aria-Link" to="/stock">
          {stock}
        </NavLink>
        <NavLink className="react-aria-Link" to="/products">
          {products}
        </NavLink>
        <NavLink className="react-aria-Link" to="/orders">
          {orders}
        </NavLink>
      </nav>
      <Session />
      <Settings />
      <Flags />
      <Lab />
      <Tour />
      <Keyboard />
      <Palette />
    </header>
    <main id="main" tabIndex={-1}>
      {outlet}
    </main>
  </div>
);
