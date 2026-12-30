import { h, type FunctionalComponent } from 'vue';

/** `text` with every place that matches `match` in a `<mark>`. Not exported. */
export const MarkedText: FunctionalComponent<{
  text: string;
  match?: string;
}> = ({ text, match }) => {
  const wanted = match?.trim();
  if (!wanted) return text;
  const pattern = wanted.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
  // The group keeps the matches: they are every second part.
  return text
    .split(new RegExp(`(${pattern})`, 'giu'))
    .map((part, i) => (i % 2 ? h('mark', part) : part));
};
MarkedText.props = ['text', 'match'];
