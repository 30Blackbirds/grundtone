import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Avatar from './Avatar.vue';
import { initialsFromName } from './initials';

const BASE = 'gt-avatar';

describe('initialsFromName', () => {
  it('takes the first letter of the first and the last word', () => {
    expect(initialsFromName('Anna Marie Holm')).toBe('AH');
  });

  it('gives one letter for a single word', () => {
    expect(initialsFromName('Studio')).toBe('S');
  });

  it('upper-cases non-ASCII letters', () => {
    expect(initialsFromName('øster ågade')).toBe('ØÅ');
  });

  it('returns an empty string for nothing', () => {
    expect(initialsFromName(undefined)).toBe('');
    expect(initialsFromName('   ')).toBe('');
  });
});

describe('Avatar', () => {
  it('renders base, size and shape classes with defaults', () => {
    const w = mount(Avatar, { props: { name: 'Anna Holm' } });
    expect(w.classes()).toEqual(
      expect.arrayContaining([BASE, `${BASE}--md`, `${BASE}--circle`]),
    );
  });

  it('renders every size', () => {
    for (const size of ['xs', 'sm', 'md', 'lg', 'xl'] as const) {
      const w = mount(Avatar, { props: { name: 'A', size } });
      expect(w.classes()).toContain(`${BASE}--${size}`);
    }
  });

  it('renders the square shape for logos', () => {
    const w = mount(Avatar, { props: { name: 'Studio', shape: 'square' } });
    expect(w.classes()).toContain(`${BASE}--square`);
  });

  it('shows initials derived from the name', () => {
    const w = mount(Avatar, { props: { name: 'Anna Holm' } });
    expect(w.find(`.${BASE}__initials`).text()).toBe('AH');
  });

  it('explicit initials win over the name', () => {
    const w = mount(Avatar, { props: { name: 'Anna Holm', initials: 'XY' } });
    expect(w.find(`.${BASE}__initials`).text()).toBe('XY');
  });

  it('exposes initials as one image named after the person', () => {
    const w = mount(Avatar, { props: { name: 'Anna Holm' } });
    expect(w.attributes('role')).toBe('img');
    expect(w.attributes('aria-label')).toBe('Anna Holm');
    expect(w.find(`.${BASE}__initials`).attributes('aria-hidden')).toBe('true');
  });

  it('renders the photo with alt text from the name', () => {
    const w = mount(Avatar, {
      props: { name: 'Anna Holm', src: '/a.jpg' },
    });
    const img = w.find('img');
    expect(img.attributes('src')).toBe('/a.jpg');
    expect(img.attributes('alt')).toBe('Anna Holm');
    // The img carries the name; the wrapper must not add a second one.
    expect(w.attributes('role')).toBeUndefined();
    expect(w.attributes('aria-label')).toBeUndefined();
  });

  it('prefers an explicit alt', () => {
    const w = mount(Avatar, {
      props: { name: 'Anna Holm', src: '/a.jpg', alt: 'Portrait of Anna' },
    });
    expect(w.find('img').attributes('alt')).toBe('Portrait of Anna');
  });

  it('falls back to initials when the photo fails to load', async () => {
    const w = mount(Avatar, {
      props: { name: 'Anna Holm', src: '/broken.jpg' },
    });
    await w.find('img').trigger('error');
    expect(w.find('img').exists()).toBe(false);
    expect(w.find(`.${BASE}__initials`).text()).toBe('AH');
    expect(w.attributes('role')).toBe('img');
  });

  it('tries again when src changes after a failure', async () => {
    const w = mount(Avatar, {
      props: { name: 'Anna Holm', src: '/broken.jpg' },
    });
    await w.find('img').trigger('error');
    await w.setProps({ src: '/ok.jpg' });
    expect(w.find('img').attributes('src')).toBe('/ok.jpg');
  });

  it('is hidden from assistive technology when decorative', () => {
    const w = mount(Avatar, { props: { name: 'Anna Holm', decorative: true } });
    expect(w.attributes('aria-hidden')).toBe('true');
    expect(w.attributes('role')).toBeUndefined();
    expect(w.attributes('aria-label')).toBeUndefined();
  });

  it('gives a decorative photo an empty alt', () => {
    const w = mount(Avatar, {
      props: { name: 'Anna Holm', src: '/a.jpg', decorative: true },
    });
    expect(w.find('img').attributes('alt')).toBe('');
  });

  it('renders a hidden placeholder glyph with no name at all', () => {
    const w = mount(Avatar);
    expect(w.find(`.${BASE}__fallback`).attributes('aria-hidden')).toBe('true');
    expect(w.attributes('role')).toBeUndefined();
  });

  it('has no interactive elements', () => {
    const w = mount(Avatar, { props: { name: 'A B' } });
    expect(w.find('button').exists()).toBe(false);
    expect(w.find('a').exists()).toBe(false);
  });
});
