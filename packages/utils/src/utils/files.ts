/** The parts of a File that `accept` matching reads. */
export interface AcceptableFile {
  name: string;
  type: string;
}

/** The entries of an `accept` string, trimmed and in lower case. */
const acceptTokens = (accept?: string | null): string[] =>
  (accept ?? '')
    .split(',')
    .map(t => t.trim().toLowerCase())
    .filter(Boolean);

/**
 * True when a file matches an `accept` string as `<input type="file">` reads
 * it: a comma-separated list of extensions (`.pdf`), exact MIME types
 * (`image/png`) and wildcards (`image/*`). An empty or missing `accept`
 * matches every file. Case-insensitive.
 *
 * @example
 * fileMatchesAccept({ name: 'a.JPG', type: 'image/jpeg' }, 'image/*,.pdf'); // true
 * fileMatchesAccept({ name: 'a.txt', type: 'text/plain' }, 'image/*,.pdf'); // false
 */
export const fileMatchesAccept = (
  file: AcceptableFile,
  accept?: string | null,
): boolean => {
  const tokens = acceptTokens(accept);
  if (tokens.length === 0) return true;
  const name = file.name.toLowerCase();
  const type = (file.type || '').toLowerCase();
  return tokens.some(token => {
    if (token.startsWith('.')) return name.endsWith(token);
    if (token.endsWith('/*')) return type.startsWith(token.slice(0, -1));
    return type === token;
  });
};

/** Names that are not the extension or MIME subtype in capitals. */
const FILE_TYPE_NAMES = new Map([
  ['jpg', 'JPEG'],
  ['webp', 'WebP'],
  ['svg+xml', 'SVG'],
  ['quicktime', 'MOV'],
  ['mpeg', 'MPEG'],
  ['audio/mpeg', 'MP3'],
  ['plain', 'TXT'],
  ['msword', 'DOC'],
  ['vnd.ms-excel', 'XLS'],
  ['vnd.ms-powerpoint', 'PPT'],
  ['vnd.openxmlformats-officedocument.wordprocessingml.document', 'DOCX'],
  ['vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'XLSX'],
  ['vnd.openxmlformats-officedocument.presentationml.presentation', 'PPTX'],
]);

/** Words for the wildcards of `accept`; `*` is every file. */
export type AcceptWildcardNames = Partial<
  Record<'image' | 'video' | 'audio' | 'text' | '*', string>
>;

const WILDCARD_NAMES: AcceptWildcardNames = {
  image: 'Images',
  video: 'Video',
  audio: 'Audio',
  text: 'Text',
  '*': 'All files',
};

/**
 * An `accept` string as text for people. Each type is named once.
 *
 * @param accept - The `accept` value of a file input
 * @param wildcardNames - Words for `image/*` and the like (English by default)
 *
 * @example
 * formatAccept('image/png,image/jpeg,.pdf'); // 'PNG, JPEG, PDF'
 * formatAccept('image/*,.pdf'); // 'Images, PDF'
 * formatAccept('image/*,.pdf', { image: 'Billeder' }); // 'Billeder, PDF'
 */
export const formatAccept = (
  accept?: string | null,
  wildcardNames: AcceptWildcardNames = {},
): string => {
  const wildcards = new Map(
    Object.entries({ ...WILDCARD_NAMES, ...wildcardNames }),
  );
  const names = acceptTokens(accept).map(token => {
    const [type = '', subtype] = token.split('/');
    if (subtype === '*') return wildcards.get(type) ?? type.toUpperCase();
    const key = subtype ?? token.replace(/^\./, '');
    return (
      FILE_TYPE_NAMES.get(token) ??
      FILE_TYPE_NAMES.get(key) ??
      key.replace(/^x-/, '').toUpperCase()
    );
  });
  return [...new Set(names)].join(', ');
};
