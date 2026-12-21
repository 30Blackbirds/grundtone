/**
 * Save a Blob as a file through a temporary anchor click.
 *
 * Creates an object URL, clicks a detached `<a download>` and revokes the URL
 * afterwards. A no-op where there is no DOM (SSR). Returns `true` when a
 * download was started.
 */
export function downloadBlob(blob: Blob, filename: string): boolean {
  if (typeof document === 'undefined' || typeof URL === 'undefined') {
    return false;
  }
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  try {
    anchor.click();
  } finally {
    anchor.remove();
    // Revoke on the next task so the browser has started the download.
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }
  return true;
}
