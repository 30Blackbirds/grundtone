export interface SelectedFile {
  file: File;
  id: string;
}

/** One upload in progress, shown as a row with a progress bar. */
export interface FileUploadProgress {
  /** Stable id; emitted by `retry` */
  id: string | number;
  /** File name */
  name: string;
  /** Progress from 0 to 1 */
  progress: number;
  /** Error message; shows the retry button unless `retryable` is `false` */
  error?: string;
  /** Whether a retry can help. `false` leaves the retry button out, e.g. for a file over the size limit. Default `true` */
  retryable?: boolean;
}

export interface FileUploadProps {
  /** Visible label */
  label?: string;
  /** Help text (accepted formats, max size) */
  helpText?: string;
  /** Error message */
  errorText?: string;
  /** Accepted MIME types (e.g. "image/*,.pdf") */
  accept?: string;
  /** Max file size in bytes */
  maxSize?: number;
  /** Allow multiple files */
  multiple?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Required field */
  required?: boolean;
  /** HTML id */
  id?: string;
  /** Accessible label for a file's remove button; receives the file name. Default 'Remove {fileName}' */
  removeFileLabel?: (fileName: string) => string;
  /** Drop zone text before the browse action. Default 'Drag files here or' */
  dropText?: string;
  /** Drop zone browse action text (emphasised, after `dropText`). Default 'click to browse' */
  browseText?: string;
  /** BCP 47 locale for the formatted file sizes. Default 'en' */
  locale?: string;
  /**
   * A button in place of the drop zone. The size limit and the accepted types are
   * not written next to it: put them in `helpText`.
   */
  compact?: boolean;
  /** Text of the button with `compact`. Default 'Choose file' */
  buttonText?: string;
  /** Size limit line in the drop zone; receives the formatted size, e.g. "5 MB". Default 'Max {size}' */
  maxSizeLabel?: (size: string) => string;
  /** Accepted types line in the drop zone; receives `accept`. Default `formatAccept`, e.g. "PNG, JPEG"; wildcards read 'Images', 'Video', 'Audio', 'Text', 'All files' */
  acceptLabel?: (accept: string) => string;
  /** Message emitted by `error` for a file over `maxSize`; receives the file name and the formatted limit. Default '{fileName} is too large (max {size})' */
  tooLargeMessage?: (fileName: string, size: string) => string;
  /** Uploads in progress (or failed), one row each with a progress bar. When set, also to `[]`, it replaces the component's own file list, and `change` carries only the files just chosen */
  uploads?: FileUploadProgress[];
  /** Accessible name of an upload's progress bar; receives the file name. Default 'Uploading {fileName}' */
  uploadProgressLabel?: (fileName: string) => string;
  /** Text shown when an upload reaches 100 %. Default 'Done' */
  uploadDoneLabel?: string;
  /** Text of the retry button on a failed upload (the file name is added for screen readers). Default 'Retry' */
  retryLabel?: string;
}
