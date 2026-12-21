/** The parts of a File that `accept` matching reads. */
export interface AcceptableFile {
  name: string;
  type: string;
}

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
  const tokens = (accept ?? '')
    .split(',')
    .map(t => t.trim().toLowerCase())
    .filter(Boolean);
  if (tokens.length === 0) return true;
  const name = file.name.toLowerCase();
  const type = (file.type || '').toLowerCase();
  return tokens.some(token => {
    if (token.startsWith('.')) return name.endsWith(token);
    if (token.endsWith('/*')) return type.startsWith(token.slice(0, -1));
    return type === token;
  });
};
