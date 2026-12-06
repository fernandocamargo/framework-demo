export default ({
  acl: {
    grants: { products },
    role,
  },
}) =>
  role === "guest" ||
  (products.includes("update") && products.includes("create"));
