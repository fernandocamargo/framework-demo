import { Button } from "react-aria-components";

export default ({ className, label, saving }) => (
  <Button
    className={`${className} react-aria-Button`}
    form="product-editor"
    isPending={saving}
    type="submit"
  >
    {label}
  </Button>
);
