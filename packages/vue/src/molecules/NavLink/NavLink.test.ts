import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { createSSRApp, defineComponent, h } from 'vue';
import { renderToString } from '@vue/server-renderer';
import NavLink from './NavLink.vue';
import NavList from './NavList.vue';
import { GT_ICON_REGISTRY_KEY } from '../../atoms/Icon/types';
import { iconRegistry } from '@grundtone/icons';

const BASE = 'gt-nav-link';
const global = {
  provide: { [GT_ICON_REGISTRY_KEY as symbol]: iconRegistry },
};

function make(props: Record<string, unknown> = {}, slots = {}) {
  return mount(NavLink, {
    props: { label: 'Bookinger', href: '/bookings', ...props },
    slots,
    global,
  });
}

const children = [
  { label: 'Generelt', href: '/settings' },
  { label: 'Personer', href: '/settings/people' },
];

describe('NavList', () => {
  it('renders a list with explicit list role', () => {
    const w = mount(NavList, { slots: { default: '<li>x</li>' } });
    expect(w.element.tagName).toBe('UL');
    expect(w.attributes('role')).toBe('list');
    expect(w.classes()).toContain('gt-nav-list');
  });
});

describe('NavLink', () => {
  it('renders a list item holding a link', () => {
    const w = make();
    expect(w.element.tagName).toBe('LI');
    const a = w.find(`.${BASE}__link`);
    expect(a.element.tagName).toBe('A');
    expect(a.attributes('href')).toBe('/bookings');
    expect(a.text()).toBe('Bookinger');
  });

  it('prefers the default slot over the label prop', () => {
    const w = make({}, { default: 'Kalender' });
    expect(w.find(`.${BASE}__label`).text()).toBe('Kalender');
  });

  it('sets aria-current="page" and the marker class when current', () => {
    const w = make({ current: true });
    expect(w.find(`.${BASE}__link`).attributes('aria-current')).toBe('page');
    expect(w.classes()).toContain(`${BASE}--current`);
  });

  it('sets no aria-current otherwise', () => {
    const w = make();
    expect(w.find(`.${BASE}__link`).attributes('aria-current')).toBeUndefined();
  });

  it('renders an icon when given', () => {
    const w = make({ icon: 'home' });
    expect(w.find(`.${BASE}__icon`).exists()).toBe(true);
  });

  it('renders the dot hidden, with English screen-reader text', () => {
    const w = make({ dot: true });
    expect(w.find(`.${BASE}__dot`).attributes('aria-hidden')).toBe('true');
    expect(w.find(`.${BASE}__link .sr-only`).text()).toBe(', new activity');
  });

  it('lets the dot text be overridden', () => {
    const w = make({ dot: true, dotLabel: 'unread' });
    expect(w.find(`.${BASE}__link .sr-only`).text()).toBe(', unread');
  });

  it('renders as a router component with `to`', () => {
    const RouterLinkStub = defineComponent({
      props: { to: { type: [String, Object], required: true } },
      setup(p, { slots }) {
        return () =>
          h('a', { href: String(p.to), 'data-router': '' }, slots.default?.());
      },
    });
    const w = make({ href: undefined, to: '/calendar', as: RouterLinkStub });
    const a = w.find('[data-router]');
    expect(a.attributes('href')).toBe('/calendar');
    expect(a.attributes('aria-current')).toBeUndefined();
  });

  it('uses a string `to` as href on a plain anchor', () => {
    const w = make({ href: undefined, to: '/calendar' });
    expect(w.find(`.${BASE}__link`).attributes('href')).toBe('/calendar');
  });

  describe('sub-items', () => {
    it('renders no toggle without children', () => {
      const w = make();
      expect(w.find(`.${BASE}__toggle`).exists()).toBe(false);
      expect(w.find(`.${BASE}__sub`).exists()).toBe(false);
    });

    it('renders a collapsed toggle wired to the sub-list', () => {
      const w = make({ children });
      const btn = w.find(`.${BASE}__toggle`);
      const sub = w.find(`.${BASE}__sub`);
      expect(btn.element.tagName).toBe('BUTTON');
      expect(btn.attributes('type')).toBe('button');
      expect(btn.attributes('aria-expanded')).toBe('false');
      expect(btn.attributes('aria-controls')).toBe(sub.attributes('id'));
      expect(sub.attributes('role')).toBe('list');
      expect((sub.element as HTMLElement).style.display).toBe('none');
    });

    it('names the toggle by its own text and the link label', () => {
      const w = make({ children });
      const btn = w.find(`.${BASE}__toggle`);
      const [textId, linkId] = btn.attributes('aria-labelledby')!.split(' ');
      expect(w.find(`#${textId}`).text()).toBe('Submenu');
      expect(w.find(`#${linkId}`).text()).toBe('Bookinger');
    });

    it('expands and collapses on click and emits update:expanded', async () => {
      const w = make({ children });
      const btn = w.find(`.${BASE}__toggle`);
      await btn.trigger('click');
      expect(btn.attributes('aria-expanded')).toBe('true');
      expect(
        (w.find(`.${BASE}__sub`).element as HTMLElement).style.display,
      ).toBe('');
      expect(w.emitted('update:expanded')![0]).toEqual([true]);
      await btn.trigger('click');
      expect(btn.attributes('aria-expanded')).toBe('false');
      expect(w.emitted('update:expanded')![1]).toEqual([false]);
    });

    it('renders children as nested nav links', () => {
      const w = make({ children, expanded: true });
      const nested = w.findAll(`.${BASE}__sub > .${BASE}`);
      expect(nested).toHaveLength(2);
      expect(nested[1].find('a').attributes('href')).toBe('/settings/people');
    });

    it('starts open when a sub-item is current', () => {
      const w = make({
        children: [children[0], { ...children[1], current: true }],
      });
      expect(w.find(`.${BASE}__toggle`).attributes('aria-expanded')).toBe(
        'true',
      );
      expect(w.classes()).toContain(`${BASE}--has-current`);
      expect(w.find(`.${BASE}__sub [aria-current="page"]`).text()).toBe(
        'Personer',
      );
    });

    it('follows the expanded prop', async () => {
      const w = make({ children, expanded: false });
      await w.setProps({ expanded: true });
      expect(w.find(`.${BASE}__toggle`).attributes('aria-expanded')).toBe(
        'true',
      );
    });

    it('accepts sub-items through the children slot', () => {
      const w = mount(NavLink, {
        props: { label: 'Indstillinger', href: '/s', expanded: true },
        slots: {
          children: () => h(NavLink, { label: 'Slot child', href: '/c' }),
        },
        global,
      });
      expect(w.find(`.${BASE}__toggle`).exists()).toBe(true);
      expect(w.find(`.${BASE}__sub`).text()).toContain('Slot child');
    });
  });

  it('renders the same ids on every SSR request', async () => {
    const App = {
      render: () =>
        h(NavList, null, () =>
          h(NavLink, { label: 'A', href: '/a', children }),
        ),
    };
    const ids = (html: string) => html.match(/id="([^"]+)"/g) ?? [];
    const first = await renderToString(createSSRApp(App));
    const second = await renderToString(createSSRApp(App));
    expect(ids(first).length).toBeGreaterThan(0);
    expect(ids(second)).toEqual(ids(first));
  });
});

describe('NavLink as an in-place action', () => {
  it('a button gets type="button"; a link does not', () => {
    const btn = make({ href: undefined, as: 'button' });
    expect(btn.find(`.${BASE}__link`).attributes('type')).toBe('button');
    expect(make().find(`.${BASE}__link`).attributes('type')).toBeUndefined();
  });

  it('currentType sets the aria-current value, page by default', () => {
    expect(
      make({ current: true }).find(`.${BASE}__link`).attributes('aria-current'),
    ).toBe('page');
    expect(
      make({ current: true, currentType: 'true' })
        .find(`.${BASE}__link`)
        .attributes('aria-current'),
    ).toBe('true');
  });

  it('renders the actions slot in the row, outside the link', () => {
    const w = make({}, { actions: '<button class="act">More</button>' });
    expect(w.find(`.${BASE}__row > .act`).exists()).toBe(true);
    expect(w.find(`.${BASE}__link .act`).exists()).toBe(false);
  });
});

describe('NavLink with collapsible false', () => {
  const group = (props = {}) =>
    make({ href: undefined, collapsible: false, children, ...props });

  it('shows the sub-items without a button, whatever expanded says', () => {
    const w = group({ expanded: false });
    expect(w.find(`.${BASE}__toggle`).exists()).toBe(false);
    expect(w.get<HTMLElement>(`.${BASE}__sub`).element.style.display).toBe('');
    expect(w.findAll(`.${BASE}__sub a`)).toHaveLength(2);
  });

  it('is a heading that names the list when it leads nowhere', () => {
    const w = group();
    const heading = w.get(`.${BASE}__link`);
    expect(heading.element.tagName).toBe('SPAN');
    expect(w.get(`.${BASE}__sub`).attributes('aria-labelledby')).toBe(
      heading.attributes('id'),
    );
  });

  it('stays a link with an href, and a button with as="button"', () => {
    const tag = (props: object) =>
      group(props).get(`.${BASE}__link`).element.tagName;
    expect(tag({ href: '/settings' })).toBe('A');
    expect(tag({ as: 'button' })).toBe('BUTTON');
  });

  it('gives the sub-items its `as`, though it is no link itself', () => {
    const Link = defineComponent({
      props: { to: { type: String, required: true } },
      setup:
        (props, { slots }) =>
        () =>
          h('a', { href: `/app${props.to}` }, slots.default?.()),
    });
    const w = group({ as: Link, children: [{ label: 'Personer', to: '/p' }] });
    expect(w.get(`.${BASE}__link`).element.tagName).toBe('SPAN');
    expect(w.get(`.${BASE}__sub a`).attributes('href')).toBe('/app/p');
  });

  it('can be set on a nested item, and is not passed on by itself', () => {
    const nested = (collapsible?: boolean) =>
      group({ children: [{ label: 'Hold', collapsible, children }] });
    expect(nested().findAll(`.${BASE}__toggle`)).toHaveLength(1);
    expect(nested(false).findAll(`.${BASE}__toggle`)).toHaveLength(0);
  });
});
