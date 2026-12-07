import { Link } from "react-router";

export default ({
  className,
  i18n: { address, products, title },
  routes: {
    location: { pathname },
  },
}) => (
  <section className={className} aria-label={title}>
    <h2>{title}</h2>
    <p>{address({ pathname })}</p>
    <Link to="/products" viewTransition>
      {products}
    </Link>
  </section>
);
