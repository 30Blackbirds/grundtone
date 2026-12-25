export const searchTerms = (query: string) =>
  query.toLowerCase().split(/\s+/).filter(Boolean);

/**
 * Items hit by at least one word of the query, best match first.
 *
 * 🔴 Measured 2026-08-23: the whole query used to be matched as ONE string, so
 * "grid layout dashboard card panel" gave nothing while "card" alone found
 * GTCard. Nothing from a lookup tool reads as "does not exist", not as "too
 * many words". Words are matched separately and ranked by how many hit, so
 * more words make the answer BETTER instead of empty.
 *
 * Among equal hits, a word in the name beats one in the description, and an
 * exact name comes first.
 */
export function rankByTerms<T extends { name: string }>(
  items: T[],
  query: string,
  textsOf: (item: T) => string[],
): T[] {
  const terms = searchTerms(query);
  return items
    .map(item => {
      const texts = textsOf(item).map(t => t.toLowerCase());
      const score = terms.filter(t => texts.some(x => x.includes(t))).length;
      const name = item.name.toLowerCase();
      const inName =
        terms.filter(t => name.includes(t)).length +
        (terms.includes(name) ? 1 : 0);
      return { item, score, inName };
    })
    .filter(hit => hit.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.inName - a.inName ||
        a.item.name.localeCompare(b.item.name),
    )
    .map(hit => hit.item);
}
