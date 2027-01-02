import { onBeforeUnmount, type Ref } from 'vue';
import { visibleEdges } from './visibleEdges';

export interface PlaceOptions {
  /** Side of the anchor the panel lines up with. */
  align: 'left' | 'center' | 'right';
  /** Between the anchor and the panel, in px. */
  gap: number;
  /** Least room between the panel and the edge of the window, in px. */
  edge?: number;
  /** Above when there is room, also when there is room below. */
  prefersAbove?: boolean;
}

/** The style that puts an open panel next to `anchor`, inside the window. */
export function placeInWindow(
  panel: HTMLElement,
  anchor: Pick<DOMRect, 'left' | 'right' | 'top' | 'bottom'>,
  { align, gap, edge = 0, prefersAbove = false }: PlaceOptions,
): Record<string, string> {
  const { clientWidth, clientHeight } = document.documentElement;
  const width = panel.offsetWidth;
  const height = panel.scrollHeight + panel.offsetHeight - panel.clientHeight;
  const above = anchor.top - gap - edge;
  const below = clientHeight - anchor.bottom - gap - edge;
  const goesUp = prefersAbove
    ? above >= height || above > below
    : below < height && above > below;
  const x = {
    left: anchor.left,
    center: (anchor.left + anchor.right - width) / 2,
    right: anchor.right - width,
  }[align];
  return {
    display: 'block',
    position: 'fixed',
    inset: 'auto',
    [goesUp ? 'bottom' : 'top']: `${
      goesUp ? clientHeight - anchor.top + gap : anchor.bottom + gap
    }px`,
    left: `${Math.max(edge, Math.min(x, clientWidth - width - edge))}px`,
    maxHeight: `${Math.max(0, goesUp ? above : below)}px`,
    margin: '0',
    overflow: 'auto',
  };
}

/** Opens `panel` over everything else. False where the browser cannot. */
export function showInTopLayer(panel: HTMLElement) {
  if (!('showPopover' in panel)) return false;
  panel.setAttribute('popover', 'manual');
  panel.showPopover();
  return true;
}

export interface TopLayerOptions {
  anchor: Ref<HTMLElement | null>;
  panel: Ref<HTMLElement | null>;
  /** The anchor may have moved: place the panel again. */
  onMove: () => void;
  /** The anchor is scrolled out of view: a panel would point at nothing. */
  onLost: () => void;
}

/** A panel in the top layer that stays next to its anchor. */
export function useTopLayer({
  anchor,
  panel,
  onMove,
  onLost,
}: TopLayerOptions) {
  let listeners: AbortController | undefined;

  function follow(event: Event) {
    if (!anchor.value || panel.value?.contains(event.target as Node)) return;
    const { left, right, top, bottom } = visibleEdges(anchor.value);
    const rect = anchor.value.getBoundingClientRect();
    const isSeen =
      rect.bottom > top &&
      rect.top < bottom &&
      rect.right > left &&
      rect.left < right;
    if (isSeen) onMove();
    else onLost();
  }

  function lift() {
    if (!panel.value || !showInTopLayer(panel.value)) return false;
    startFollowing();
    return true;
  }

  function startFollowing() {
    land();
    listeners = new AbortController();
    const { signal } = listeners;
    document.addEventListener('scroll', follow, { capture: true, signal });
    window.addEventListener('resize', follow, { signal });
  }

  function land() {
    listeners?.abort();
    listeners = undefined;
  }

  onBeforeUnmount(land);

  return { lift, land, startFollowing, isLifted: () => !!listeners };
}
