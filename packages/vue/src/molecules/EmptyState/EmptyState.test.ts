import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { h } from 'vue';
import { renderToString } from '@vue/server-renderer';
import { createSSRApp } from 'vue';
import EmptyState from './EmptyState.vue';
import { GT_ICON_REGISTRY_KEY } from '../../atoms/Icon';

const BASE = 'gt-empty-state';
const registry = {
  inbox: { body: '<path d="M0 0h16v16H0z"/>', width: 16, height: 16 },
};

describe('EmptyState', () => {
  it('renders the title as an h2 by default', () => {
    const w = mount(EmptyState, { props: { title: 'Ingen koncerter endnu' } });
    expect(w.classes()).toContain(BASE);
    const title = w.find(`.${BASE}__title`);
    expect(title.element.tagName).toBe('H2');
    expect(title.text()).toBe('Ingen koncerter endnu');
  });

  it.each([3, 4, 5, 6] as const)('renders the title as h%i', level => {
    const w = mount(EmptyState, {
      props: { title: 'Tom', headingLevel: level },
    });
    expect(w.find(`.${BASE}__title`).element.tagName).toBe(`H${level}`);
  });

  it('renders text only when given', () => {
    const without = mount(EmptyState, { props: { title: 'Tom' } });
    expect(without.find(`.${BASE}__text`).exists()).toBe(false);
    const withText = mount(EmptyState, {
      props: { title: 'Tom', text: 'Tilføj den første plade.' },
    });
    expect(withText.find(`.${BASE}__text`).text()).toBe(
      'Tilføj den første plade.',
    );
  });

  it('renders the action slot only when given', () => {
    const without = mount(EmptyState, { props: { title: 'Tom' } });
    expect(without.find(`.${BASE}__actions`).exists()).toBe(false);
    const w = mount(EmptyState, {
      props: { title: 'Tom' },
      slots: { default: () => h('button', { type: 'button' }, 'Opret') },
    });
    expect(w.find(`.${BASE}__actions button`).text()).toBe('Opret');
  });

  it('shows a decorative icon from the registry', () => {
    const w = mount(EmptyState, {
      props: { title: 'Tom', icon: 'inbox' },
      global: { provide: { [GT_ICON_REGISTRY_KEY as symbol]: registry } },
    });
    const icon = w.find(`.${BASE}__icon`);
    expect(icon.attributes('aria-hidden')).toBe('true');
    expect(icon.find('svg').exists()).toBe(true);
  });

  it('takes a custom icon slot, also hidden', () => {
    const w = mount(EmptyState, {
      props: { title: 'Tom' },
      slots: { icon: () => h('img', { src: 'x.svg', alt: '' }) },
    });
    expect(w.find(`.${BASE}__icon`).attributes('aria-hidden')).toBe('true');
    expect(w.find(`.${BASE}__icon img`).exists()).toBe(true);
  });

  it('renders no icon wrapper without icon', () => {
    const w = mount(EmptyState, { props: { title: 'Tom' } });
    expect(w.find(`.${BASE}__icon`).exists()).toBe(false);
  });

  it('is not a live region unless live is set', () => {
    const quiet = mount(EmptyState, { props: { title: 'Tom' } });
    expect(quiet.attributes('role')).toBeUndefined();
    const live = mount(EmptyState, {
      props: { title: 'Ingen resultater', live: true },
    });
    expect(live.attributes('role')).toBe('status');
  });

  it('renders on the server', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () => h(EmptyState, { title: 'Tom', text: 'Tekst' }),
      }),
    );
    expect(html).toContain('<h2 class="gt-empty-state__title">');
  });
});
