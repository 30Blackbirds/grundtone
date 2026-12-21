import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import PageHeader from './PageHeader.vue';

describe('PageHeader', () => {
  it('renders the title as an h1 by default', () => {
    const w = mount(PageHeader, { props: { title: 'Events' } });
    expect(w.element.tagName).toBe('HEADER');
    const h = w.find('h1');
    expect(h.text()).toBe('Events');
    expect(h.classes()).toContain('gt-page-header__title');
  });

  it('uses the requested heading level', () => {
    const w = mount(PageHeader, { props: { title: 'Events', level: 2 } });
    expect(w.find('h2').exists()).toBe(true);
    expect(w.find('h1').exists()).toBe(false);
  });

  it('prefers the title slot over the prop', () => {
    const w = mount(PageHeader, {
      props: { title: 'Prop' },
      slots: { title: 'Slot' },
    });
    expect(w.find('h1').text()).toBe('Slot');
  });

  it('renders a description from the prop or the slot', () => {
    expect(
      mount(PageHeader, { props: { title: 'a', description: 'About' } })
        .find('.gt-page-header__description')
        .text(),
    ).toBe('About');
    expect(
      mount(PageHeader, {
        props: { title: 'a' },
        slots: { description: 'From slot' },
      })
        .find('.gt-page-header__description')
        .text(),
    ).toBe('From slot');
  });

  it('omits description and actions when empty', () => {
    const w = mount(PageHeader, { props: { title: 'a' } });
    expect(w.find('.gt-page-header__description').exists()).toBe(false);
    expect(w.find('.gt-page-header__actions').exists()).toBe(false);
  });

  it('renders actions from the default slot', () => {
    const w = mount(PageHeader, {
      props: { title: 'a' },
      slots: { default: '<button>New</button>' },
    });
    expect(w.find('.gt-page-header__actions button').text()).toBe('New');
  });

  it('renders no heading without a title or a title slot', () => {
    const w = mount(PageHeader, { props: { description: 'About' } });
    expect(w.find('h1').exists()).toBe(false);
    expect(w.find('.gt-page-header__title').exists()).toBe(false);
    expect(w.find('.gt-page-header__description').text()).toBe('About');
  });

  it('renders the heading for a title slot alone', () => {
    const w = mount(PageHeader, { slots: { title: 'Slot' } });
    expect(w.find('h1').text()).toBe('Slot');
  });
});
