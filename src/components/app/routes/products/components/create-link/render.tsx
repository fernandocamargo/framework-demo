import { Link } from "react-router";

export default ({ acl: { allowed }, className, i18n: { create }, query }) =>
  allowed ? (
    <Link
      className={className}
      to={{ pathname: "/products/new", search: query }}
      preventScrollReset
    >
      {create}
    </Link>
  ) : null;
