import { Link } from "react-router";

import Ledger from "@/components/app/routes/orders/components/ledger";
import Regions from "@/components/app/routes/orders/components/regions";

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
    data-render-skin="monolith"
    itemType="https://schema.org/CollectionPage"
    itemScope
  >
    <header>
      <h2 id="orders-title" itemProp="name">
        {title}
      </h2>
    </header>
    {allowed ? (
      <div className="dispatch">
        <div className="regions">
          <Regions />
        </div>
        <div className="ledger">
          <Ledger />
        </div>
      </div>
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
