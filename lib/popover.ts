/** Places an open or opening popover just under its button, inside the page width. */
export function placeBelow(button: HTMLElement, popover: HTMLElement, width: number) {
  const gap = 12;
  const rect = button.getBoundingClientRect();
  const viewport = document.documentElement.clientWidth;
  const fitted = Math.min(width, viewport - gap * 2);
  const left = Math.max(gap, Math.min(rect.left, viewport - fitted - gap));
  popover.style.width = `${fitted}px`;
  popover.style.left = `${left + window.scrollX}px`;
  popover.style.top = `${rect.bottom + window.scrollY + 6}px`;
}
