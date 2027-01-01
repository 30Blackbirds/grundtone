export interface CodeBlockProps {
  /** The code / text to display. */
  code: string;
  /** Optional language label shown in the header (e.g. "bash", "json"). */
  language?: string;
  /** Optional caption in the header (e.g. "Install", "tokens.json"). */
  label?: string;
  /** Show a copy-to-clipboard button (default true). */
  copyable?: boolean;
  /** Long lines wrap instead of scrolling, for text that is read as prose. Default `false` */
  wrap?: boolean;
  /** Accessible label for the copy button. Default 'Copy code' */
  copyLabel?: string;
  /** Accessible label for the copy button after copying. Default 'Copied' */
  copiedLabel?: string;
  /** Visible text of the copy button. Default 'Copy' */
  copyText?: string;
  /** Visible text of the copy button after copying. Default 'Copied!' */
  copiedText?: string;
  /** Text and label of the copy button when the browser refuses. Default 'Could not copy' */
  failedText?: string;
}
