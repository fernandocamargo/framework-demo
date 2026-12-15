import "@fontsource-variable/inter";

import { css } from "framework";

export const scope = "global";

/* Motion that belongs to the document: View Transitions started by React Router or React's
   <ViewTransition>. The paper stock shifts calmly; ink, chrome, sheets, and pictures commit
   decisively without bounce and leave slightly slower than they arrive. */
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
  @keyframes sheet-arrive {
    from {
      opacity: 0;
      translate: 0 8px;
      scale: 0.972;
    }
  }
  @keyframes sheet-leave {
    to {
      opacity: 0;
      translate: 0 10px;
      scale: 0.985;
    }
  }
  @keyframes sheet-rise {
    from {
      opacity: 0;
      translate: 0 28px;
    }
  }
  @keyframes sheet-lower {
    to {
      opacity: 0;
      translate: 0 36px;
    }
  }
  @keyframes scrim-arrive {
    from {
      opacity: 0;
    }
  }
  @keyframes scrim-leave {
    to {
      opacity: 0;
    }
  }
  @keyframes gallery-out-left {
    to {
      opacity: 0;
      translate: -18px 0;
    }
  }
  @keyframes gallery-in-right {
    from {
      opacity: 0;
      translate: 18px 0;
    }
  }
  @keyframes gallery-out-right {
    to {
      opacity: 0;
      translate: 18px 0;
    }
  }
  @keyframes gallery-in-left {
    from {
      opacity: 0;
      translate: -18px 0;
    }
  }
  @keyframes gallery-fade-out {
    to {
      opacity: 0;
    }
  }
  @keyframes gallery-fade-in {
    from {
      opacity: 0;
    }
  }
  @keyframes row-arrive {
    from {
      opacity: 0;
      translate: 0 4px;
    }
  }
  @keyframes table-row-arrive {
    from {
      opacity: 0;
    }
  }

  ::view-transition {
    pointer-events: none;
  }
  ::view-transition-group(root) {
    animation: none;
  }
  ::view-transition-old(root) {
    display: none;
  }
  ::view-transition-new(root) {
    animation: none;
  }
  ::view-transition-group(page) {
    animation: none;
  }
  ::view-transition-old(page) {
    animation: page-leave 90ms linear both;
  }
  ::view-transition-new(page) {
    animation: page-arrive 180ms cubic-bezier(0.16, 1, 0.3, 1) 70ms both;
  }
  ::view-transition-new(page):only-child {
    animation: none;
  }
  ::view-transition-old(page):only-child {
    animation: none;
    opacity: 0;
  }

  /* The title block, foot, and phone tabs stay crisp without bitmap crossfading while the
     active-sheet stroke glides cleanly between navigation links. */
  ::view-transition-group(title-block),
  ::view-transition-group(foot),
  ::view-transition-group(tabs) {
    animation: none;
  }
  ::view-transition-old(title-block),
  ::view-transition-old(foot),
  ::view-transition-old(tabs) {
    display: none;
  }
  ::view-transition-new(title-block),
  ::view-transition-new(foot),
  ::view-transition-new(tabs) {
    animation: none;
  }
  ::view-transition-group(current-sheet) {
    animation-duration: 220ms;
    animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
  }
  ::view-transition-old(current-sheet),
  ::view-transition-new(current-sheet) {
    block-size: 100%;
    animation: none;
  }
  ::view-transition-old(current-sheet) {
    opacity: 0;
  }

  /* Scrim leads briefly, then the rigid card seats whole onto the table; exits run slower and gentler.
     Strip copied backdrop-filter from the transition group so Chrome does not flash a ghost blur
     frame after the old scrim snapshot reaches opacity 0. */
  ::view-transition-group(scrim) {
    z-index: 1;
    animation: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
  ::view-transition-group(sheet) {
    z-index: 2;
    animation: none;
  }
  ::view-transition-new(scrim):only-child {
    animation: scrim-arrive 140ms cubic-bezier(0.16, 1, 0.3, 1) both;
  }
  ::view-transition-old(scrim):only-child {
    animation: scrim-leave 400ms cubic-bezier(0.32, 0, 0.67, 0) both;
  }
  ::view-transition-new(sheet):only-child {
    transform-origin: center top;
    animation: sheet-arrive 240ms cubic-bezier(0.16, 1, 0.3, 1) 25ms both;
  }
  ::view-transition-old(sheet):only-child {
    transform-origin: center top;
    animation: sheet-leave 380ms cubic-bezier(0.32, 0, 0.67, 0) both;
  }

  /* Directional specimen gallery transitions driven by transition() + View Transitions. */
  ::view-transition-group(specimen-picture) {
    z-index: 3;
    overflow: clip;
    mix-blend-mode: multiply;
    animation: none;
  }
  ::view-transition-old(specimen-picture) {
    animation: gallery-fade-out 150ms linear both;
  }
  ::view-transition-new(specimen-picture) {
    animation: gallery-fade-in 210ms cubic-bezier(0.16, 1, 0.3, 1) both;
  }
  /* Keep the document live during gallery swaps so only the specimen picture transitions. */
  :root:active-view-transition-type(gallery-next),
  :root:active-view-transition-type(gallery-prev) {
    view-transition-name: none;
  }
  :active-view-transition-type(gallery-next) {
    &::view-transition-old(specimen-picture) {
      animation: gallery-out-left 170ms cubic-bezier(0.32, 0, 0.67, 0) both;
    }
    &::view-transition-new(specimen-picture) {
      animation: gallery-in-right 230ms cubic-bezier(0.16, 1, 0.3, 1) both;
    }
  }
  :active-view-transition-type(gallery-prev) {
    &::view-transition-old(specimen-picture) {
      animation: gallery-out-right 170ms cubic-bezier(0.32, 0, 0.67, 0) both;
    }
    &::view-transition-new(specimen-picture) {
      animation: gallery-in-left 230ms cubic-bezier(0.16, 1, 0.3, 1) both;
    }
  }

  @media (width < 48rem) {
    ::view-transition-new(sheet):only-child {
      animation: sheet-rise 240ms cubic-bezier(0.16, 1, 0.3, 1) 25ms both;
    }
    ::view-transition-old(sheet):only-child {
      animation: sheet-lower 380ms cubic-bezier(0.32, 0, 0.67, 0) both;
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
