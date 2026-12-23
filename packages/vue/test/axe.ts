import axe from 'axe-core';

/** axe rule ids broken inside `element`. jsdom has no layout, so no contrast. */
export async function violations(element: Element): Promise<string[]> {
  const result = await axe.run(element, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  return result.violations.map(v => v.id);
}
