export interface TextareaProps {
  value?: string;
  label?: string;
  helpText?: string;
  errorText?: string;
  placeholder?: string;
  disabled?: boolean;
  maxChars?: number;
  /** Counter text under the limit, from the characters left and the limit. Default '{n} characters remaining' */
  counterText?: (remaining: number, max: number) => string;
  /** Counter text over the limit, from the characters over and the limit. Default '{n} characters over the limit' */
  overLimitText?: (over: number, max: number) => string;
  numberOfLines?: number;
  onChangeText?: (text: string) => void;
  accessibilityLabel?: string;
}
