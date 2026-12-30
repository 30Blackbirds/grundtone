/** One bar. */
export interface BarChartItem {
  /** What the bar is about, in full: `11 December`. Read out and in the tooltip */
  label: string;
  /** How high it is. Below zero counts as zero */
  value: number;
  /** Short text under the bar: `11/12` */
  tick?: string;
}

/**
 * One series of vertical bars, for example one per day. The value shows on hover
 * and with the arrow keys; screen readers also get the numbers as a table.
 */
export interface BarChartProps {
  /** The bars, from left to right. A day with nothing has the value 0 */
  items: BarChartItem[];
  /** What the chart shows. Not visible: write a heading above the chart too */
  label: string;
  /** Index of the one bar that stands out, for example today */
  marked?: number;
  /** Height of the bars in px. Default 200 */
  height?: number;
  /** Lines with values behind the bars. Default `true`; leave out in a small chart */
  axis?: boolean;
  /** Text of a value. Default: the number written in `locale` */
  formatValue?: (value: number) => string;
  /** Locale of the numbers. Default 'en' */
  locale?: string;
  /** Text when there are no bars or all are zero. Default 'Nothing yet' */
  emptyText?: string;
  /** Header of the labels in the table for screen readers. Default 'Day' */
  labelHeader?: string;
  /** Header of the values in the table for screen readers. Default 'Value' */
  valueHeader?: string;
}
