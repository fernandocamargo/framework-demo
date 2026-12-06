import {
  Button,
  Text,
  UNSTABLE_Toast as Toast,
  UNSTABLE_ToastContent as ToastContent,
} from "react-aria-components";

export default ({ className, i18n: { close, failed }, toast }) => (
  <Toast className={className} toast={toast}>
    <ToastContent>
      <Text slot="title">{failed({ message: toast.content.message })}</Text>
    </ToastContent>
    <Button aria-label={close} slot="close">
      ×
    </Button>
  </Toast>
);
