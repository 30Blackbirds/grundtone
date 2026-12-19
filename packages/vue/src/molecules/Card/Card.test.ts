import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Card from './Card.vue';
import { GT_ICON_REGISTRY_KEY } from '../../atoms/Icon/types';
import { iconRegistry } from '@grundtone/icons';

const BASE = 'gt-card';

const iconProvide = {
  global: {
    provide: { [GT_ICON_REGISTRY_KEY as symbol]: iconRegistry },
  },
};

describe('Card', () => {
  it('renders as article by default', () => {
    const wrapper = mount(Card, {
      props: { title: 'Test' },
    });
    expect(wrapper.element.tagName).toBe('ARTICLE');
  });

  it('renders as anchor when nav', () => {
    const wrapper = mount(Card, {
      props: { title: 'Test', nav: true, href: '/page' },
      ...iconProvide,
    });
    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('/page');
  });

  it('applies raised variant class by default', () => {
    const wrapper = mount(Card, {
      props: { title: 'Test' },
    });
    expect(wrapper.classes()).toContain(`${BASE}--raised`);
  });

  it('applies variant class', () => {
    for (const variant of ['raised', 'bordered', 'flat', 'window'] as const) {
      const wrapper = mount(Card, {
        props: { title: 'Test', variant },
      });
      expect(wrapper.classes()).toContain(`${BASE}--${variant}`);
    }
  });

  it('renders image with alt', () => {
    const wrapper = mount(Card, {
      props: { title: 'Test', image: '/img.jpg', imageAlt: 'Photo' },
    });
    const img = wrapper.find('img');
    expect(img.exists()).toBe(true);
    expect(img.attributes('src')).toBe('/img.jpg');
    expect(img.attributes('alt')).toBe('Photo');
  });

  it('renders subheading', () => {
    const wrapper = mount(Card, {
      props: { title: 'Test', subheading: 'Category' },
    });
    const sub = wrapper.find(`.${BASE}__subheading`);
    expect(sub.exists()).toBe(true);
    expect(sub.text()).toBe('Category');
  });

  it('renders title', () => {
    const wrapper = mount(Card, {
      props: { title: 'My Title' },
    });
    const title = wrapper.find(`.${BASE}__title`);
    expect(title.exists()).toBe(true);
    expect(title.text()).toBe('My Title');
  });

  it('renders body slot', () => {
    const wrapper = mount(Card, {
      props: { title: 'Test' },
      slots: { default: '<p>Body text</p>' },
    });
    const body = wrapper.find(`.${BASE}__body`);
    expect(body.exists()).toBe(true);
    expect(body.text()).toContain('Body text');
  });

  it('renders footer slot', () => {
    const wrapper = mount(Card, {
      props: { title: 'Test' },
      slots: { footer: '<a href="#">Link</a>' },
    });
    const footer = wrapper.find(`.${BASE}__footer`);
    expect(footer.exists()).toBe(true);
    expect(footer.text()).toContain('Link');
  });

  it('renders media slot overriding image', () => {
    const wrapper = mount(Card, {
      props: { title: 'Test', image: '/img.jpg' },
      slots: { media: '<video src="/vid.mp4"></video>' },
    });
    expect(wrapper.find('img').exists()).toBe(false);
    expect(wrapper.find('video').exists()).toBe(true);
  });

  it('nav card has arrow icon', () => {
    const wrapper = mount(Card, {
      props: { title: 'Test', nav: true, href: '#' },
      ...iconProvide,
    });
    expect(wrapper.find(`.${BASE}__arrow`).exists()).toBe(true);
  });

  it('external nav has external-link icon', () => {
    const wrapper = mount(Card, {
      props: { title: 'Test', nav: true, href: '#', external: true },
      ...iconProvide,
    });
    expect(wrapper.attributes('target')).toBe('_blank');
    expect(wrapper.attributes('rel')).toBe('noopener noreferrer');
  });

  it('no media section when no image or slot', () => {
    const wrapper = mount(Card, {
      props: { title: 'Test' },
    });
    expect(wrapper.find(`.${BASE}__media`).exists()).toBe(false);
  });

  it('horizontal class applied', () => {
    const wrapper = mount(Card, {
      props: { title: 'Test', horizontal: true },
    });
    expect(wrapper.classes()).toContain(`${BASE}--horizontal`);
  });

  it('applies correct CSS prefix', () => {
    const wrapper = mount(Card, {
      props: { title: 'Test' },
    });
    expect(wrapper.classes()).toContain(BASE);
  });

  it('no body section when slot is empty', () => {
    const wrapper = mount(Card, {
      props: { title: 'Test' },
    });
    expect(wrapper.find(`.${BASE}__body`).exists()).toBe(false);
  });

  it('no footer when slot is empty', () => {
    const wrapper = mount(Card, {
      props: { title: 'Test' },
    });
    expect(wrapper.find(`.${BASE}__footer`).exists()).toBe(false);
  });

  describe('window variant', () => {
    const mountWindow = (opts: Record<string, unknown> = {}) =>
      mount(Card, {
        props: { title: 'Settings', variant: 'window' as const },
        ...opts,
      });

    it('renders a title bar before the content', () => {
      const wrapper = mountWindow({ slots: { default: '<p>Body</p>' } });
      const children = Array.from(wrapper.element.children);
      expect(children[0]!.classList).toContain(`${BASE}__titlebar`);
      expect(children[1]!.classList).toContain(`${BASE}__content`);
    });

    it('labels the title bar with the title as the only heading', () => {
      const wrapper = mountWindow();
      const headings = wrapper.findAll('h1, h2, h3, h4, h5, h6');
      expect(headings).toHaveLength(1);
      expect(headings[0]!.element.tagName).toBe('H3');
      expect(headings[0]!.text()).toBe('Settings');
      expect(
        wrapper.find(`.${BASE}__titlebar`).find(`.${BASE}__title`).exists(),
      ).toBe(true);
      expect(wrapper.find(`.${BASE}__content .${BASE}__title`).exists()).toBe(
        false,
      );
    });

    it('renders titlebar slot controls next to the title', () => {
      const wrapper = mountWindow({
        slots: { titlebar: '<button type="button">Close</button>' },
      });
      const actions = wrapper.find(`.${BASE}__titlebar-actions`);
      expect(actions.exists()).toBe(true);
      const button = actions.find('button');
      expect(button.text()).toBe('Close');
      expect(button.attributes('type')).toBe('button');
    });

    it('renders no actions wrapper without the titlebar slot', () => {
      const wrapper = mountWindow();
      expect(wrapper.find(`.${BASE}__titlebar-actions`).exists()).toBe(false);
    });

    it('keeps titlebar controls out of a nav card, which is one link', () => {
      const wrapper = mountWindow({
        props: { title: 'Open', variant: 'window', nav: true, href: '/x' },
        slots: { titlebar: '<button type="button">Close</button>' },
        ...iconProvide,
      });
      expect(wrapper.element.tagName).toBe('A');
      expect(wrapper.find('button').exists()).toBe(false);
      expect(wrapper.find(`.${BASE}__titlebar .${BASE}__title`).text()).toBe(
        'Open',
      );
    });

    it('stays an article with the same accessible name as other variants', () => {
      const wrapper = mountWindow({
        props: { title: 'Settings', variant: 'window', ariaLabel: 'Prefs' },
      });
      expect(wrapper.element.tagName).toBe('ARTICLE');
      expect(wrapper.attributes('aria-label')).toBe('Prefs');
      expect(wrapper.attributes('role')).toBeUndefined();
      expect(wrapper.attributes('tabindex')).toBeUndefined();
    });

    it('keeps subheading, body and footer in the content area', () => {
      const wrapper = mountWindow({
        props: { title: 'T', variant: 'window', subheading: 'Sub' },
        slots: { default: '<p>Body</p>', footer: '<a href="#">More</a>' },
      });
      const content = wrapper.find(`.${BASE}__content`);
      expect(content.find(`.${BASE}__subheading`).text()).toBe('Sub');
      expect(content.find(`.${BASE}__body`).text()).toBe('Body');
      expect(content.find(`.${BASE}__footer`).text()).toBe('More');
    });

    it('renders no title bar for the other variants', () => {
      for (const variant of ['raised', 'bordered', 'flat'] as const) {
        const wrapper = mount(Card, {
          props: { title: 'T', variant },
          slots: { titlebar: '<button>x</button>' },
        });
        expect(wrapper.find(`.${BASE}__titlebar`).exists()).toBe(false);
        expect(wrapper.find('button').exists()).toBe(false);
      }
    });
  });
});
