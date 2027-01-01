export interface StepperStep {
  /** Step label */
  label: string;
  /** Extra information below label */
  info?: string;
  /** Error state on this step */
  error?: boolean;
  /** With `expanded`: the step is done. They can be done in any order */
  done?: boolean;
}

export interface StepperProps {
  /** Steps configuration */
  steps: StepperStep[];
  /** Active step index (0-based, v-model) */
  activeStep?: number;
  /** Make all steps clickable (not just completed ones) */
  allClickable?: boolean;
  /** Simple variant: just "Trin X af Y" text */
  simple?: boolean;
  /** Label template for simple variant. Use {current} and {total} placeholders. Default 'Step {current} of {total}' */
  simpleLabel?: string;
  /**
   * All steps open under each other, each with a mark for done (`step.done`)
   * and the `step` slot below its label. Nothing is current or clickable
   */
  expanded?: boolean;
  /**
   * With `expanded`: the `step` slot is beside the label instead of below it,
   * where the stepper is at least 40rem wide
   */
  beside?: boolean;
  /** With `expanded`: level of the labels, which are headings. Default 3 */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** With `expanded`: read out for a step that is done. Default 'Done' */
  doneLabel?: string;
  /** With `expanded`: read out for a step that is not done. Default 'Not done' */
  notDoneLabel?: string;
}
