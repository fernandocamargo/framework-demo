export default ({
  acl: {
    grants: { orders },
  },
}) => orders.includes("read");
