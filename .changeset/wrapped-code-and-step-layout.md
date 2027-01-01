---
'@grundtone/vue': minor
'@grundtone/design-system': minor
'@grundtone/mcp': patch
---

Small options for the code block, stepper and tabs, and a fix for the texts of the bar chart.

- `GTCodeBlock`: `wrap` lets long lines go to the next line, for a prompt or a message.
- `GTStepper` with `expanded`: `beside` puts the content of a step to the right of its label where
  there is room, the `info` slot is under the label, and the `mark` slot takes the place of the dot.
  The design system has `.stepper--beside` and `.stepper__mark`.
- `GTTabs`: `controlsNowrap` keeps what is in the `controls` slot on one line, and
  `--gt-tabs-tab-padding` sets the space round the text of a segment, also in the design system.
  Tabs with `controls` in a taller box now leave the spare height under the panel, instead of
  sharing it between the rows.
- `GTBarChart`: more than five texts are thinned to what there is room for, also when some bars have
  none.
