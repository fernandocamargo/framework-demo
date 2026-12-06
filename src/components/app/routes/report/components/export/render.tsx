import { Button } from "react-aria-components";

export default ({
  handlers: { download },
  i18n: { label },
  pending: { download: downloading },
  rows: { length },
}) => (
  <Button
    aria-busy={downloading}
    className=""
    isDisabled={!length}
    isPending={downloading}
    onPress={download}
    type="button"
  >
    {label}
  </Button>
);
