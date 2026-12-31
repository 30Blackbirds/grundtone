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

    const parts = (wrapper: ReturnType<typeof mountWindow>) =>
      Array.from(wrapper.find(`.${BASE}__titlebar`).element.children).map(
        el => el.classList[0]!.split('__')[1],
      );
    const titlebar = { titlebar: '<button type="button">Info</button>' };

    it('has no close button unless it is closable', () => {
      expect(mountWindow().find(`.${BASE}__close`).exists()).toBe(false);
    });

    it('emits close from a named button, and stays rendered', async () => {
      const wrapper = mountWindow({
        props: {
          title: 'Settings',
          variant: 'window',
          closable: true,
          closeLabel: 'Close settings',
        },
      });
      const close = wrapper.find(`.${BASE}__close`);
      expect(close.attributes('type')).toBe('button');
      expect(close.attributes('aria-label')).toBe('Close settings');
      expect(close.text()).toBe('×');
      await close.trigger('click');
      expect(wrapper.emitted('close')).toHaveLength(1);
      expect(wrapper.find(`.${BASE}__titlebar`).exists()).toBe(true);
    });

    it.each([
      ['end', 'start', ['title', 'titlebar-actions', 'close']],
      ['start', 'start', ['close', 'title', 'titlebar-actions']],
      ['end', 'center', ['titlebar-actions', 'title', 'close']],
      ['start', 'center', ['close', 'title', 'titlebar-actions']],
    ] as const)(
      'close at the %s, title at the %s: markup order is visual order',
      (closePosition, titleAlign, order) => {
        const wrapper = mountWindow({
          props: {
            title: 'Settings',
            variant: 'window',
            closable: true,
            closePosition,
            titleAlign,
          },
          slots: titlebar,
        });
        expect(parts(wrapper)).toEqual(order);
        expect(wrapper.classes(`${BASE}--title-center`)).toBe(
          titleAlign === 'center',
        );
      },
    );

    it('keeps the title first when it is centred without a close button', () => {
      const wrapper = mountWindow({
        props: { title: 'Settings', variant: 'window', titleAlign: 'center' },
        slots: titlebar,
      });
      expect(parts(wrapper)).toEqual(['title', 'titlebar-actions']);
    });

    it('draws the close button as an empty box that keeps its name', () => {
      const close = mountWindow({
        props: {
          title: 'Settings',
          variant: 'window',
          closable: true,
          closeIcon: 'box',
        },
      }).find(`.${BASE}__close`);
      expect(close.classes()).toContain(`${BASE}__close--box`);
      expect(close.text()).toBe('');
      expect(close.attributes('aria-label')).toBe('Close');
    });

    it('has no close button in a nav card, which is one link', () => {
      const wrapper = mountWindow({
        props: {
          title: 'Open',
          variant: 'window',
          nav: true,
          href: '/x',
          closable: true,
        },
        ...iconProvide,
      });
      expect(wrapper.find('button').exists()).toBe(false);
    });

    it('ignores the window options in the other variants', () => {
      const wrapper = mount(Card, {
        props: {
          title: 'T',
          closable: true,
          titleAlign: 'center' as const,
          fill: true,
        },
      });
      expect(wrapper.find('button').exists()).toBe(false);
      expect(wrapper.classes()).toEqual([BASE, `${BASE}--raised`]);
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

  it.each(['raised', 'window'] as const)(
    'gives the title of a %s card the level asked for',
    variant => {
      const props = { title: 'Setlist', variant };
      expect(mount(Card, { props }).find('h3').text()).toBe('Setlist');
      const wrapper = mount(Card, { props: { ...props, headingLevel: 2 } });
      expect(wrapper.find('h2').text()).toBe('Setlist');
      expect(wrapper.find('h3').exists()).toBe(false);
    },
  );

  it('puts a note after the title, outside the heading', () => {
    const props = { title: 'Setlist', titleNote: '12 songs' };
    const wrapper = mount(Card, { props: { ...props, variant: 'window' } });
    expect(wrapper.find('h3').text()).toBe('Setlist');
    expect(wrapper.find('.gt-card__title-note').text()).toBe('12 songs');
    expect(mount(Card, { props }).find('.gt-card__title-note').exists()).toBe(
      false,
    );
  });

  it('puts an icon before the title, outside the name of the link', () => {
    const wrapper = mount(Card, {
      props: { title: 'Setlist', nav: true, href: '/setlist' },
      slots: { icon: '<svg class="mine" />' },
      ...iconProvide,
    });
    const icon = wrapper.get(`.${BASE}__heading > :first-child`);
    expect(icon.attributes('aria-hidden')).toBe('true');
    expect(icon.find('.mine').exists()).toBe(true);
    expect(wrapper.findAll('h3').map(h => h.text())).toEqual(['Setlist']);
  });

  it('has no box for an icon without one', () => {
    const wrapper = mount(Card, { props: { title: 'Setlist' } });
    expect(wrapper.find(`.${BASE}__heading`).exists()).toBe(false);
  });
});
