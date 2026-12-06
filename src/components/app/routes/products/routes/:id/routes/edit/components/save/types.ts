export type Props = {
  enabled: boolean;
  label: string;
  saving?: boolean;
  shortcut: string;
  submit: () => Promise<void>;
};
