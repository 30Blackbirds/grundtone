import type { EmailTheme } from './theme';

export interface WindowOptions {
  /** Title in the bar. May contain `{{placeholders}}`. */
  title: string;
  /** The square box at the start of the bar. It is only drawn. Default true. */
  box?: boolean;
  /**
   * A hard shadow behind the window: `true` for the strong border colour, or a
   * colour of your own. Clients without `box-shadow` show none.
   */
  shadow?: boolean | string;
}

const BAR_HEIGHT = 34;
/** Height of the striped area: five stripes and the gaps between them. */
const STRIPES = 18;
/** Room for the box, and as much at the other end, so the title is centred. */
const END = 34;
const EDGE = 10;

/** The stripes. Separate from the background colour, which is the fallback. */
export function stripes(theme: EmailTheme): string {
  const c = theme.colors.titlebarStripe;
  return `repeating-linear-gradient(to bottom, ${c} 0px, ${c} 2px, transparent 2px, transparent 4px)`;
}

export function shadowOf(theme: EmailTheme, window: WindowOptions): string {
  const color =
    window.shadow === true ? theme.colors.borderStrong : window.shadow;
  return `8px 8px 0 ${color}`;
}

/** Corners and lines of the two halves of a window: the bar and the content. */
export function windowFrame(theme: EmailTheme) {
  const line = `${theme.borderWidth.medium} solid ${theme.colors.borderStrong}`;
  const r = theme.radius.md;
  return {
    bar: `border="${line}" border-radius="${r} ${r} 0 0" padding="0"`,
    content: `border-left="${line}" border-right="${line}" border-bottom="${line}" border-radius="0 0 ${r} ${r}"`,
  };
}

/**
 * The title bar of a window. Three cells in a table: the box, the title on the
 * stripes, and the rest of the stripes. No pictures and nothing positioned, so
 * a client that drops the gradient shows a plain bar.
 */
export function titleBar(theme: EmailTheme, window: WindowOptions): string {
  const { colors, fonts, fontSize, fontWeight, layout, borderWidth } = theme;
  const background = layout.contentBackground;
  const striped = (width: string, start = '0') =>
    `background-color:${background};background-image:${stripes(theme)};background-repeat:no-repeat;background-position:${start} 50%;background-size:${width} ${STRIPES}px;`;
  const cell = 'padding:0;line-height:1px;font-size:1px;';
  const side = 14 - 2 * parseFloat(borderWidth.medium);
  const box =
    window.box === false
      ? { look: striped(`${END - EDGE}px`, `${EDGE}px`), html: '&nbsp;' }
      : {
          look: `background-color:${background};`,
          html: `<div class="gt-window-box" style="width:${side}px;height:${side}px;margin:0 ${EDGE}px;border:${borderWidth.medium} solid ${colors.borderStrong};background-color:${background};font-size:1px;line-height:1px;">&nbsp;</div>`,
        };

  return `    <mj-wrapper background-color="${background}" css-class="gt-window-bar" ${windowFrame(theme).bar}>
      <mj-section>
        <mj-column>
          <mj-table padding="0" cellpadding="0" cellspacing="0" width="100%" role="presentation">
            <tr>
              <td class="${window.box === false ? 'gt-window-stripes' : 'gt-window-plain'}" width="${END}" height="${BAR_HEIGHT}" style="${cell}width:${END}px;height:${BAR_HEIGHT}px;vertical-align:middle;${box.look}">${box.html}</td>
              <td class="gt-window-stripes" align="center" style="padding:0;text-align:center;vertical-align:middle;${striped('100%')}"><span class="gt-window-title" style="display:inline-block;padding:4px ${EDGE}px;background-color:${background};color:${colors.text};font-family:${fonts.heading.replace(/"/g, "'")};font-size:${fontSize.sm};font-weight:${fontWeight.semibold};line-height:1.3;">${window.title}</span></td>
              <td class="gt-window-stripes" width="${END}" style="${cell}width:${END}px;${striped(`${END - EDGE}px`)}">&nbsp;</td>
            </tr>
          </mj-table>
        </mj-column>
      </mj-section>
    </mj-wrapper>`;
}
