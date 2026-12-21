const DANISH: Record<string, string> = {
  æ: 'ae',
  ø: 'oe',
  å: 'aa',
  Æ: 'Ae',
  Ø: 'Oe',
  Å: 'Aa',
};

/**
 * Turn a label into a URL- and filename-safe slug.
 *
 * Danish letters are spelled out (æ → ae, ø → oe, å → aa), other diacritics
 * are stripped, everything that is not a letter or digit becomes `sep`, and
 * separators are collapsed and trimmed.
 *
 * @example
 * slugify('Blå Bjørn & Co.'); // 'blaa-bjoern-co'
 */
export function slugify(label: string, sep = '-'): string {
  const spelled = label.replace(/[æøåÆØÅ]/g, ch => DANISH[ch]);
  const plain = spelled.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const words = plain.split(/[^a-z0-9]+/).filter(Boolean);
  return words.join(sep);
}
