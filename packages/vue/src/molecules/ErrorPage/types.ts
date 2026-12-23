export interface ErrorPageProps {
  /** HTTP status code */
  code?: number;
  /** Error title. Default: an English title for `code` */
  title?: string;
  /** Error description. Default: an English text for `code` */
  description?: string;
  /** Show "Go to home" button */
  showHomeLink?: boolean;
  /** Home link href */
  homeHref?: string;
  /** Home button label. Default 'Go to the front page' */
  homeLabel?: string;
  /** Debug info (URL, status, message, stack) — only render in dev */
  debug?: {
    url?: string;
    statusCode?: number;
    message?: string;
    stack?: string;
  };
  /** Accessible label for the illustration; receives `code`. Default 'Error {code}' */
  illustrationLabel?: (code: number | undefined) => string;
}
