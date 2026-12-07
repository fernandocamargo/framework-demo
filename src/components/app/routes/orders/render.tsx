import Ledger from "./components/ledger";
import Regions from "./components/regions";

export default ({
  acl: { allowed },
  className,
  i18n: { access, refused, signIn, title },
  routes: { outlet },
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
        <p>{refused}</p>
        <button popoverTarget="account" type="button">
          {signIn}
        </button>
      </section>
    )}
    {outlet}
  </section>
);
