/** Overlays portal into Root's element, so they inherit the skin's variables. Root always mounts before an overlay opens. */
export const find = () =>
  document.querySelector<HTMLElement>('[class~="components/root"]');
