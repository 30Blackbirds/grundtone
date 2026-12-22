/** Limits of the first pane: its own min / max and what the second pane leaves. */
export function paneBounds(o: {
  /** Container size in the unit (100 for percent); 0 when not measured */
  total: number;
  min?: number;
  max?: number;
  endMin?: number;
  endMax?: number;
}): { lo: number; hi: number } {
  const known = o.total > 0;
  const lo = Math.max(
    o.min ?? 0,
    known && o.endMax !== undefined ? o.total - o.endMax : 0,
  );
  const hi = Math.min(
    o.max ?? Infinity,
    known ? o.total - (o.endMin ?? 0) : Infinity,
  );
  return { lo, hi: Math.max(lo, hi) };
}

export interface StoredSplit {
  size: number;
  collapsed: boolean;
}

/** The stored split, or null when absent, unreadable or not in a browser. */
export function readSplit(key: string): StoredSplit | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<StoredSplit>;
    if (typeof value.size !== 'number' || !Number.isFinite(value.size))
      return null;
    return { size: value.size, collapsed: value.collapsed === true };
  } catch {
    return null;
  }
}

/** Stores the split; a no-op where localStorage is unavailable. */
export function writeSplit(key: string, value: StoredSplit) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private browsing or storage full: the split is simply not remembered.
  }
}
