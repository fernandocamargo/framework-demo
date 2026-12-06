import { css } from "framework";

export default () => css`
  > .react-aria-Modal {
    --surface: light-dark(#ffffff, #171a21);
    --surface-2: light-dark(#eef0f4, #1f232c);
    --border: light-dark(#dde1e8, #2b303b);
    --text: light-dark(#151922, #e9ebf1);
    --muted: light-dark(#566070, #a0a9b8);
    --accent: light-dark(#3451d1, #8a9dff);
  }
  > .react-aria-Modal {
    color-scheme: dark;
  }
`;
