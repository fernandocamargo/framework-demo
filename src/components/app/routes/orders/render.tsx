import { Link } from "react-router";

import Ledger from "./components/ledger";
import Regions from "./components/regions";

export default ({
  acl: { allowed },
  className,
  i18n: { access, products, refused, signedInRefused, signIn, title },
  routes: { outlet },
  signedIn,
}) => (
  <section
    className={className}
    aria-labelledby="orders-title"
    itemType="https://schema.org/CollectionPage"
    itemScope
  >
    <header>
      <h2 id="orders-title" itemProp="name">
        {title}
      </h2>
    </header>
    {allowed ? (
      <>
        <Regions />
        <Ledger />
      </>
    ) : (
      <section aria-label={access}>
        <h3>{access}</h3>
        <p>{signedIn ? signedInRefused : refused}</p>
        {signedIn ? (
          <Link to="/products" viewTransition>
            {products}
          </Link>
        ) : (
          <button popoverTarget="account" type="button">
            {signIn}
          </button>
        )}
      </section>
    )}
    {outlet}
  </section>
);
