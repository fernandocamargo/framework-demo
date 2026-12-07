import "@fontsource-variable/inter";

import { css } from "framework";

export const scope = "global";

/* Motion that belongs to the document: the View Transitions that React Router starts.
   The paper changes on the slow clock. What is on the paper changes on the fast one. */
export default () => css`
  @keyframes page-leave {
    to {
      opacity: 0;
    }
  }
  @keyframes page-arrive {
    from {
      opacity: 0;
    }
  }
  @keyframes sheet-leave {
    from {
      clip-path: inset(0 -8px -8px -8px);
      translate: 0 0;
    }
    to {
      clip-path: inset(0 -8px 100% -8px);
      translate: 0 -8px;
    }
  }
  @keyframes scrim-leave {
    to {
      opacity: 0;
    }
  }
  ::view-transition {
    pointer-events: none;
  }
  ::view-transition-group(root) {
    animation-duration: 650ms;
    animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1);
  }
  ::view-transition-old(root),
  ::view-transition-new(root) {
    animation-duration: 650ms;
    animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1);
  }
  ::view-transition-group(page) {
    animation: none;
  }
  ::view-transition-old(page) {
    animation: page-leave 100ms linear both;
  }
  ::view-transition-new(page) {
    animation: page-arrive 180ms cubic-bezier(0.16, 1, 0.3, 1) 80ms both;
  }
  ::view-transition-new(page):only-child {
    animation: none;
  }
  /* The title block, the foot and the phone's bar stay over the page while it changes.
     Their ground changes with the paper, on the slow clock. */
  ::view-transition-group(title-block),
  ::view-transition-group(foot),
  ::view-transition-group(tabs) {
    animation: none;
  }
  ::view-transition-old(title-block),
  ::view-transition-new(title-block),
  ::view-transition-old(foot),
  ::view-transition-new(foot),
  ::view-transition-old(tabs),
  ::view-transition-new(tabs) {
    animation-duration: 650ms;
    animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1);
  }
  ::view-transition-old(page):only-child {
    animation: none;
    opacity: 0;
  }
  ::view-transition-group(current-sheet) {
    animation-duration: 260ms;
    animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1);
  }
  ::view-transition-old(current-sheet),
  ::view-transition-new(current-sheet) {
    block-size: 100%;
    animation: none;
  }
  ::view-transition-old(current-sheet) {
    opacity: 0;
  }
  /* What leaves lies over what stays, until it is gone. */
  ::view-transition-group(scrim) {
    z-index: 1;
    animation: none;
  }
  ::view-transition-group(sheet) {
    z-index: 2;
    animation: none;
  }
  ::view-transition-old(sheet):only-child {
    animation: sheet-leave 520ms cubic-bezier(0.32, 0, 0.67, 0) both;
  }
  ::view-transition-old(scrim):only-child {
    animation: scrim-leave 520ms cubic-bezier(0.32, 0, 0.67, 0) both;
  }
  /* On a phone a sheet rose from the lower edge, so it is lowered back to it. */
  @keyframes sheet-lower {
    to {
      translate: 0 100%;
    }
  }
  @media (width < 48rem) {
    ::view-transition-old(sheet):only-child {
      animation-name: sheet-lower;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    ::view-transition-group(*),
    ::view-transition-old(*),
    ::view-transition-new(*) {
      animation: none !important;
    }
    ::view-transition-old(*) {
      display: none;
    }
  }
`;
