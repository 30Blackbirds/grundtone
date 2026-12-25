import { describe, it, expect } from 'vitest';
import { defineComponent, h } from 'vue';
import { mount } from '@vue/test-utils';
import Button from './Button.vue';

// Default prefix is 'gt', so base class is 'gt-btn'
const BASE = 'gt-btn';

describe('Button', () => {
  it('is raised only when asked', () => {
    expect(mount(Button).classes()).not.toContain('gt-btn--raised');
    expect(mount(Button, { props: { raised: true } }).classes()).toContain(
      'gt-btn--raised',
    );
  });

  // Rendering
  it('renders with default props', () => {
    const wrapper = mount(Button, { slots: { default: 'Click me' } });
    expect(wrapper.text()).toBe('Click me');
    expect(wrapper.element.tagName).toBe('BUTTON');
    expect(wrapper.classes()).toContain(BASE);
    expect(wrapper.classes()).toContain(`${BASE}--primary`);
    expect(wrapper.classes()).toContain(`${BASE}--md`);
  });

  // Variants
  it.each([
    'primary',
    'secondary',
    'outlined',
    'negative',
    'unstyled',
    'link',
  ] as const)('renders %s variant', variant => {
    const wrapper = mount(Button, { props: { variant } });
    expect(wrapper.classes()).toContain(`${BASE}--${variant}`);
  });

  // Sizes
  it.each(['sm', 'md', 'lg'] as const)('renders %s size', size => {
    const wrapper = mount(Button, { props: { size } });
    expect(wrapper.classes()).toContain(`${BASE}--${size}`);
  });

  // Events
  it('emits click event on click', async () => {
    const wrapper = mount(Button);
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toHaveLength(1);
    expect(wrapper.emitted('click')![0][0]).toBeInstanceOf(MouseEvent);
  });

  it('does not emit click when disabled', async () => {
    const wrapper = mount(Button, { props: { disabled: true } });
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeUndefined();
  });

  it('does not emit click when loading', async () => {
    const wrapper = mount(Button, { props: { loading: true } });
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeUndefined();
  });

  // Disabled state
  it('sets disabled and aria-disabled when disabled', () => {
    const wrapper = mount(Button, { props: { disabled: true } });
    expect(wrapper.attributes('disabled')).toBeDefined();
    expect(wrapper.attributes('aria-disabled')).toBe('true');
    expect(wrapper.classes()).toContain(`${BASE}--disabled`);
  });

  // Loading state
  it('shows spinner and sets aria-busy when loading', () => {
    const wrapper = mount(Button, {
      props: { loading: true },
      slots: { default: 'Save' },
    });
    expect(wrapper.attributes('aria-busy')).toBe('true');
    expect(wrapper.find(`.${BASE}__spinner`).exists()).toBe(true);
    expect(wrapper.find(`.${BASE}__content--hidden`).exists()).toBe(true);
  });

  it('hides spinner when not loading', () => {
    const wrapper = mount(Button);
    expect(wrapper.find(`.${BASE}__spinner`).exists()).toBe(false);
  });

  // Block
  it('applies block class when block prop is true', () => {
    const wrapper = mount(Button, { props: { block: true } });
    expect(wrapper.classes()).toContain(`${BASE}--block`);
  });

  // Rounded
  it('applies border-radius style when rounded prop is set', () => {
    const wrapper = mount(Button, { props: { rounded: 'full' } });
    expect(wrapper.attributes('style')).toContain(
      'border-radius: var(--radius-full)',
    );
  });

  it('does not apply inline border-radius when rounded is not set', () => {
    const wrapper = mount(Button);
    expect(wrapper.attributes('style')).toBeUndefined();
  });

  // Polymorphic rendering
  it('renders as an anchor when as="a"', () => {
    const wrapper = mount(Button, {
      props: { as: 'a' },
      attrs: { href: '/test' },
    });
    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('/test');
  });

  // Link variant: looks like a link, keeps its element and semantics
  describe('link variant', () => {
    it('stays a real button by default', () => {
      const wrapper = mount(Button, {
        props: { variant: 'link' },
        attrs: { type: 'button' },
        slots: { default: 'Send igen' },
      });
      expect(wrapper.element.tagName).toBe('BUTTON');
      expect(wrapper.attributes('type')).toBe('button');
      expect(wrapper.classes()).toContain(`${BASE}--link`);
    });

    it('renders as an anchor through `as`', () => {
      const wrapper = mount(Button, {
        props: { variant: 'link', as: 'a' },
        attrs: { href: '/help' },
      });
      expect(wrapper.element.tagName).toBe('A');
      expect(wrapper.attributes('href')).toBe('/help');
      expect(wrapper.classes()).toContain(`${BASE}--link`);
    });

    it('combines with block', () => {
      const wrapper = mount(Button, {
        props: { variant: 'link', block: true },
      });
      expect(wrapper.classes()).toEqual(
        expect.arrayContaining([`${BASE}--link`, `${BASE}--block`]),
      );
    });

    it('keeps disabled semantics', () => {
      const wrapper = mount(Button, {
        props: { variant: 'link', disabled: true },
      });
      expect(wrapper.attributes('disabled')).toBeDefined();
      expect(wrapper.attributes('aria-disabled')).toBe('true');
    });
  });

  // Slots
  it('renders slot content', () => {
    const wrapper = mount(Button, {
      slots: { default: '<span class="icon">★</span> Star' },
    });
    expect(wrapper.find('.icon').exists()).toBe(true);
    expect(wrapper.text()).toContain('Star');
  });

  // Accessibility
  it('is not aria-disabled when enabled', () => {
    const wrapper = mount(Button);
    expect(wrapper.attributes('aria-disabled')).toBe('false');
  });

  it('is not aria-busy when not loading', () => {
    const wrapper = mount(Button);
    expect(wrapper.attributes('aria-busy')).toBe('false');
  });

  // 🔴 GTButton erklaerer ingen `type`-prop, saa den naar knappen som
  // gennemfaldende attribut. Den vej er BAERENDE: taktart bruger den i ~20
  // kaldesteder, og [backstage]s login-formular afhaenger af, at deres
  // `type="submit"` faktisk giver en submit-knap og ikke en tavs no-op.
  //
  // Kontrakten er hverken deklareret eller dokumenteret, saa intet ville have
  // stoppet en senere `inheritAttrs: false` — en rimelig aendring i sig selv —
  // i at goere alle de knapper virkningsloese paa en gang, i to andre repoer,
  // uden en eneste roed test. Denne test er det eneste, der siger det hoejt.
  describe('the type attribute falls through', () => {
    it('passes an explicit type on to the button', () => {
      for (const type of ['submit', 'button', 'reset']) {
        const wrapper = mount(Button, { attrs: { type } });
        expect(wrapper.find('button').attributes('type')).toBe(type);
      }
    });

    it('sets no type of its own, leaving the HTML default in place', () => {
      const wrapper = mount(Button);

      expect(wrapper.find('button').attributes('type')).toBeUndefined();
    });

    it('still falls through when rendered as another element', () => {
      const wrapper = mount(Button, {
        props: { as: 'a' },
        attrs: { href: '#x' },
      });

      expect(wrapper.find('a').attributes('href')).toBe('#x');
    });
  });

  describe('rendered as something other than a native button', () => {
    const RouterLinkStub = defineComponent({
      name: 'RouterLinkStub',
      props: { to: { type: String, required: true } },
      setup(props, { slots }) {
        return () => h('a', { href: props.to }, slots.default?.());
      },
    });

    it('keeps the real disabled attribute on a native button', () => {
      const enabled = mount(Button);
      expect(enabled.attributes('disabled')).toBeUndefined();
      const disabled = mount(Button, { props: { disabled: true } });
      expect(disabled.element.tagName).toBe('BUTTON');
      expect(disabled.attributes('disabled')).toBeDefined();
      expect(disabled.attributes('tabindex')).toBeUndefined();
    });

    it('renders an enabled anchor with no disabled or aria-disabled attribute', () => {
      const wrapper = mount(Button, {
        props: { as: 'a' },
        attrs: { href: '/next' },
      });
      expect(wrapper.attributes('href')).toBe('/next');
      expect(wrapper.attributes('disabled')).toBeUndefined();
      expect(wrapper.attributes('aria-disabled')).toBeUndefined();
      expect(wrapper.attributes('tabindex')).toBeUndefined();
    });

    it('emits click from an enabled anchor', async () => {
      const wrapper = mount(Button, {
        props: { as: 'a' },
        attrs: { href: '#x' },
      });
      await wrapper.trigger('click');
      expect(wrapper.emitted('click')).toHaveLength(1);
    });

    it('marks a disabled anchor with aria-disabled and drops href', () => {
      const wrapper = mount(Button, {
        props: { as: 'a', disabled: true },
        attrs: { href: '/next' },
      });
      expect(wrapper.element.tagName).toBe('A');
      expect(wrapper.attributes('disabled')).toBeUndefined();
      expect(wrapper.attributes('aria-disabled')).toBe('true');
      expect(wrapper.attributes('href')).toBeUndefined();
      expect(wrapper.attributes('tabindex')).toBe('-1');
      expect(wrapper.classes()).toContain(`${BASE}--disabled`);
    });

    it('blocks click and keyboard activation on a disabled anchor', async () => {
      const wrapper = mount(Button, {
        props: { as: 'a', disabled: true },
        attrs: { href: '/next' },
      });
      const click = new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
      });
      wrapper.element.dispatchEvent(click);
      expect(click.defaultPrevented).toBe(true);
      expect(wrapper.emitted('click')).toBeUndefined();

      for (const key of ['Enter', ' ']) {
        const keydown = new KeyboardEvent('keydown', {
          key,
          bubbles: true,
          cancelable: true,
        });
        wrapper.element.dispatchEvent(keydown);
        expect(keydown.defaultPrevented, key).toBe(true);
      }
    });

    it('leaves other keys alone on a disabled anchor', () => {
      const wrapper = mount(Button, { props: { as: 'a', disabled: true } });
      const tab = new KeyboardEvent('keydown', {
        key: 'Tab',
        bubbles: true,
        cancelable: true,
      });
      wrapper.element.dispatchEvent(tab);
      expect(tab.defaultPrevented).toBe(false);
    });

    it('renders an enabled component with its destination and no disabled attribute', async () => {
      const wrapper = mount(Button, {
        props: { as: RouterLinkStub },
        attrs: { to: '/route' },
        slots: { default: 'Go' },
      });
      expect(wrapper.findComponent(RouterLinkStub).exists()).toBe(true);
      expect(wrapper.element.tagName).toBe('A');
      expect(wrapper.attributes('href')).toBe('/route');
      expect(wrapper.attributes('disabled')).toBeUndefined();
      expect(wrapper.attributes('aria-disabled')).toBeUndefined();
      await wrapper.trigger('click');
      expect(wrapper.emitted('click')).toHaveLength(1);
    });

    it('renders a disabled component as an inert anchor without to or href', async () => {
      const wrapper = mount(Button, {
        props: { as: RouterLinkStub, disabled: true },
        attrs: { to: '/route' },
        slots: { default: 'Go' },
      });
      expect(wrapper.findComponent(RouterLinkStub).exists()).toBe(false);
      expect(wrapper.element.tagName).toBe('A');
      expect(wrapper.attributes('to')).toBeUndefined();
      expect(wrapper.attributes('href')).toBeUndefined();
      expect(wrapper.attributes('disabled')).toBeUndefined();
      expect(wrapper.attributes('aria-disabled')).toBe('true');
      expect(wrapper.attributes('tabindex')).toBe('-1');
      await wrapper.trigger('click');
      expect(wrapper.emitted('click')).toBeUndefined();
    });

    it('marks a loading anchor aria-disabled and blocks click', async () => {
      const wrapper = mount(Button, {
        props: { as: 'a', loading: true },
        attrs: { href: '/next' },
      });
      expect(wrapper.attributes('disabled')).toBeUndefined();
      expect(wrapper.attributes('aria-disabled')).toBe('true');
      expect(wrapper.attributes('aria-busy')).toBe('true');
      await wrapper.trigger('click');
      expect(wrapper.emitted('click')).toBeUndefined();
    });
  });
});
