import { OpenFeatureProvider } from "@openfeature/react-sdk";
import { Button, Dialog, Heading } from "react-aria-components";

import List from "@/components/app/components/flags/components/list";

export default ({ className, i18n: { close }, onClose, title }) => (
  <Dialog className={`${className} react-aria-Dialog`}>
    <header>
      <Heading slot="title">{title}</Heading>
      <Button aria-label={close} onPress={onClose}>
        <span aria-hidden="true">×</span>
        {close}
      </Button>
    </header>
    <OpenFeatureProvider>
      <List />
    </OpenFeatureProvider>
  </Dialog>
);
