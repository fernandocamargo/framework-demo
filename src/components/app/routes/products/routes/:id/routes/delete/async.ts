export default ({
  services: {
    auth: { profile },
  },
}) => profile();

export const read = ({
  services: {
    products: { get },
  },
}) => get;

export const remove = ({
  services: {
    products: { remove },
  },
}) => remove;
