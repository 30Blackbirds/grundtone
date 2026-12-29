/** The edges of what can be seen: the window, less what panels cut off. */
export function visibleEdges(el: HTMLElement) {
  let left = 0;
  let right = document.documentElement.clientWidth;
  let top = 0;
  let bottom = window.innerHeight;
  for (
    let parent = el.parentElement;
    parent && parent !== document.body;
    parent = parent.parentElement
  ) {
    const { overflowX, overflowY, position } = getComputedStyle(parent);
    const rect = parent.getBoundingClientRect();
    if (overflowX && overflowX !== 'visible') {
      left = Math.max(left, rect.left);
      right = Math.min(right, rect.right);
    }
    if (overflowY && overflowY !== 'visible') {
      top = Math.max(top, rect.top);
      bottom = Math.min(bottom, rect.bottom);
    }
    if (position === 'fixed') break;
  }
  return { left, right, top, bottom };
}
