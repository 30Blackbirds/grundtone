import { downloadBlob } from '@grundtone/utils';

export interface UseDownloadReturn {
  /**
   * Save a Blob as a file. Returns `true` when a download was started and
   * `false` where there is no DOM (server rendering).
   */
  download: (blob: Blob, filename: string) => boolean;
}

/**
 * Thin composable over `downloadBlob` from `@grundtone/utils`. Safe to call
 * during SSR: `download` does nothing there.
 */
export function useDownload(): UseDownloadReturn {
  return { download: downloadBlob };
}
