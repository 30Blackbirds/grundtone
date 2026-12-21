// Letters Unicode NFD does not split into a base letter and a mark, so they
// are spelled out: Danish and Norwegian, German, Polish, Croatian, Icelandic,
// French, Turkish and a few other Latin letters.
const SPELLED: Record<string, string> = {
  æ: 'ae',
  ø: 'oe',
  å: 'aa',
  Æ: 'Ae',
  Ø: 'Oe',
  Å: 'Aa',
  ß: 'ss',
  ẞ: 'Ss',
  ł: 'l',
  Ł: 'L',
  đ: 'd',
  Đ: 'D',
  ð: 'd',
  Ð: 'D',
  þ: 'th',
  Þ: 'Th',
  œ: 'oe',
  Œ: 'Oe',
  ı: 'i',
  ħ: 'h',
  Ħ: 'H',
  ŧ: 't',
  Ŧ: 'T',
  ŋ: 'ng',
  Ŋ: 'Ng',
  ſ: 's',
};
const SPELLED_LETTERS = new RegExp(`[${Object.keys(SPELLED).join('')}]`, 'g');

/**
 * Turn a label into a URL- and filename-safe slug.
 *
 * Danish letters are spelled out (æ → ae, ø → oe, å → aa), and so are other
 * letters that Unicode does not decompose (ß → ss, ł → l, đ → d, œ → oe,
 * ı → i, þ → th, ð → d, …). Other diacritics are stripped, everything that is not a letter or digit becomes `sep`, and
 * separators are collapsed and trimmed.
 *
 * @example
 * slugify('Blå Bjørn & Co.'); // 'blaa-bjoern-co'
 * slugify('Straße'); // 'strasse'
 */
export function slugify(label: string, sep = '-'): string {
  const spelled = label.replace(SPELLED_LETTERS, ch => SPELLED[ch]!);
  const plain = spelled.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const words = plain.split(/[^a-z0-9]+/).filter(Boolean);
  return words.join(sep);
}
