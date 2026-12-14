import { NavLink } from "react-router";

import { Activity, Deferred } from "framework/ui";

import Flags from "./components/flags";
import Keyboard from "./components/keyboard";
import Palette from "./components/palette";
import Session from "./components/session";
import Settings from "./components/settings";
import { GLOBAL_ACTIVITY, renderActivity } from "./helpers/indicator";
import { dismiss } from "./helpers/popover";
import { loadLab, loadTour } from "./helpers/tools";

// The app-wide frame owns the navigation; route folders provide the main content.
export default ({
  className,
  i18n: {
    brand,
    close,
    lab,
    more,
    observatory,
    orders,
    products,
    report,
    skip,
    stock,
    tools,
    tour,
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
      <Activity delay={150} only="busy" where={GLOBAL_ACTIVITY}>
        {renderActivity}
      </Activity>
    </header>
    <main id="main" tabIndex={-1}>
      {outlet}
    </main>
    <footer
      aria-label={tools}
      id="tools"
      onClickCapture={dismiss}
      popover="auto"
    >
      <Settings />
      <Flags />
      <Deferred
        fallback={
          <div>
            <button type="button" disabled>
              {lab}
            </button>
          </div>
        }
        load={loadLab}
      />
      <Deferred
        fallback={
          <div>
            <button type="button" disabled>
              {tour}
            </button>
          </div>
        }
        load={loadTour}
      />
      <Keyboard />
      <button popoverTarget="tools" popoverTargetAction="hide" type="button">
        {close}
      </button>
    </footer>
  </div>
);
