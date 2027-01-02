import { describe, it, expect } from 'vitest';
import { resolveEmailTheme } from '../theme';
import { createBlocks } from './index';

const theme = resolveEmailTheme();
const b = createBlocks(theme);
const text = 'Does the button not work?';

describe('fallbackLink', () => {
  it('shows the address when there is no label', () => {
    const link = b.fallbackLink({ text, href: '{{url}}' });
    expect(link).toContain('href="{{url}}"');
    expect(link).toContain('>{{url}}</a>');
    expect(link).toContain('word-break:break-all');
  });

  it('can show a shorter address than the one it opens', () => {
    const link = b.fallbackLink({ text, href: '{{url}}', label: '{{short}}' });
    expect(link).toContain('>{{short}}</a>');
  });

  it('is centred in the text colour below the card', () => {
    const link = b.fallbackLink({ text, href: '#', placement: 'footer' });
    expect(link).toContain('align="center"');
    expect(link).toContain(`color="${theme.colors.text}"`);
  });

  it('takes the colour for the body background when the theme has one', () => {
    const own = { ...theme, layout: { ...theme.layout, bodyText: '#fefefe' } };
    const link = createBlocks(own).fallbackLink({
      text,
      href: '#',
      placement: 'footer',
    });
    expect(link).toContain('color="#fefefe"');
    expect(createBlocks(own).footer({ text: 'x' })).toContain(
      'color="#fefefe"',
    );
  });
});
