export interface StepperStep {
  label: string;
  info?: string;
  error?: boolean;
}

export interface StepperProps {
  steps: StepperStep[];
  activeStep?: number;
  allClickable?: boolean;
  onStepPress?: (index: number) => void;
  /** Words a screen reader adds after a finished or failed step. Default 'completed' */
  completedLabel?: string;
  /** Built-in text. Default 'error' */
  errorLabel?: string;
}
