import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { reactive, shallowReactive } from 'vue';
import { iconRegistry, pixelIconRegistry } from '@grundtone/icons';
import type { IconDefinition } from '@grundtone/core';
import Icon from './Icon.vue';
import { GT_ICON_REGISTRY_KEY } from './types';

const BASE = 'gt-icon';

/** Mount helper that provides icon registry */
function mountIcon(props: Record<string, unknown>) {
  return mount(Icon, {
    props,
    global: {
      provide: {
        [GT_ICON_REGISTRY_KEY as symbol]: iconRegistry,
      },
    },
  });
}

describe('Icon', () => {
  // Rendering with registry (name prop)
  it('renders icon by name from registry', () => {
    const wrapper = mountIcon({ name: 'check' });
    const svg = wrapper.find('svg');
    expect(svg.exists()).toBe(true);
    expect(svg.classes()).toContain(BASE);
    expect(svg.html()).toContain('<path');
  });

  it('renders correct SVG body for known icon', () => {
    const wrapper = mountIcon({ name: 'close' });
    expect(wrapper.html()).toContain('M18 6L6 18');
  });

  it('switches every icon when another set is assigned into a reactive registry', async () => {
    const registry = shallowReactive<Record<string, IconDefinition>>({
      ...iconRegistry,
    });
    const wrapper = mount(Icon, {
      props: { name: 'home' },
      global: { provide: { [GT_ICON_REGISTRY_KEY as symbol]: registry } },
    });
    expect(wrapper.attributes('viewBox')).toBe('0 0 24 24');

    Object.assign(registry, pixelIconRegistry);
    await wrapper.vm.$nextTick();
    expect(wrapper.attributes('viewBox')).toBe('0 0 16 16');
    expect(wrapper.html()).toContain('stroke-linecap="butt"');
  });

  it('sets correct viewBox', () => {
    const wrapper = mountIcon({ name: 'check' });
    expect(wrapper.find('svg').attributes('viewBox')).toBe('0 0 24 24');
  });

  // Direct icon prop
  it('renders icon from direct icon prop', () => {
    const wrapper = mount(Icon, {
      props: {
        icon: {
          body: '<circle cx="12" cy="12" r="10"/>',
          viewBox: '0 0 24 24',
        },
      },
    });
    const svg = wrapper.find('svg');
    expect(svg.exists()).toBe(true);
    expect(svg.html()).toContain('<circle');
  });

  it('icon prop takes precedence over name', () => {
    const wrapper = mount(Icon, {
      props: {
        name: 'check',
        icon: { body: '<rect width="10" height="10"/>', viewBox: '0 0 24 24' },
      },
      global: {
        provide: {
          [GT_ICON_REGISTRY_KEY as symbol]: iconRegistry,
        },
      },
    });
    expect(wrapper.html()).toContain('<rect');
    expect(wrapper.html()).not.toContain('M20 6L9 17');
  });

  // Sizes
  it('applies default size class (lg)', () => {
    const wrapper = mountIcon({ name: 'check' });
    expect(wrapper.find('svg').classes()).toContain(`${BASE}--lg`);
  });

  it.each(['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const)(
    'applies %s size class',
    size => {
      const wrapper = mountIcon({ name: 'check', size });
      expect(wrapper.find('svg').classes()).toContain(`${BASE}--${size}`);
    },
  );

  // Accessibility
  it('sets aria-hidden when no label', () => {
    const wrapper = mountIcon({ name: 'check' });
    expect(wrapper.find('svg').attributes('aria-hidden')).toBe('true');
  });

  it('does not set aria-hidden when label is provided', () => {
    const wrapper = mountIcon({ name: 'check', label: 'Checkmark' });
    const svg = wrapper.find('svg');
    expect(svg.attributes('aria-hidden')).toBeUndefined();
    expect(svg.attributes('role')).toBe('img');
    expect(svg.attributes('aria-label')).toBe('Checkmark');
  });

  // SVG attributes
  it('sets stroke attributes for line icons', () => {
    const wrapper = mountIcon({ name: 'check' });
    const svg = wrapper.find('svg');
    expect(svg.attributes('fill')).toBe('none');
    expect(svg.attributes('stroke')).toBe('currentColor');
    expect(svg.attributes('stroke-width')).toBe('1.5');
  });

  // Unknown icon
  it('warns and renders nothing for unknown icon name', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const wrapper = mountIcon({ name: 'nonexistent-icon' });
    expect(wrapper.find('svg').exists()).toBe(false);
    expect(warnSpy).toHaveBeenCalledWith(
      expect.stringContaining('nonexistent-icon'),
    );
    warnSpy.mockRestore();
  });

  // No registry warning
  it('warns when name used without registry', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const wrapper = mount(Icon, { props: { name: 'check' } });
    expect(wrapper.find('svg').exists()).toBe(false);
    expect(warnSpy).toHaveBeenCalledWith(
      expect.stringContaining('No icon registry provided'),
    );
    warnSpy.mockRestore();
  });

  // All icons renderable
  it('renders all icons from registry', () => {
    const names = [
      'arrow-left',
      'arrow-right',
      'check',
      'close',
      'menu',
      'search',
    ];
    for (const name of names) {
      const wrapper = mountIcon({ name });
      expect(wrapper.find('svg').exists()).toBe(true);
    }
  });
});

// SIK-020: `icon`-proppen er en tillidsgrænse. Testene her låser DETEKTOREN,
// ikke en garanti — der er ingen sanitering, og det er et bevidst valg
// (se kommentaren i Icon.vue). Det testen skal holde fast er, at en forbruger
// der binder aktivt markup til proppen bliver ADVARET, og at den advarsel
// ikke støjer på normal brug.
describe('Icon — SIK-020 tillidsgrænse på icon-proppen', () => {
  const safe = { body: '<path d="M0 0h24v24H0z" />', viewBox: '0 0 24 24' };

  function warnSpy() {
    return vi.spyOn(console, 'warn').mockImplementation(() => {});
  }

  it.each([
    ['script-tag', '<script>alert(1)</script>'],
    ['namespaced script', '<svg:script>alert(1)</svg:script>'],
    ['event handler', '<path onload="alert(1)" d="M0 0" />'],
    ['slash-separeret handler', '<path/onload=alert(1) d="M0 0" />'],
    ['javascript: URL', '<a href="javascript:alert(1)"><path d="M0 0" /></a>'],
    ['foreignObject', '<foreignObject><body>x</body></foreignObject>'],
    [
      'SMIL animate',
      '<animate attributeName="href" values="javascript:alert(1)" />',
    ],
    ['SMIL set', '<set attributeName="onload" to="alert(1)" />'],
  ])('advarer om %s i icon-proppen', (_navn, body) => {
    const warn = warnSpy();
    mountIcon({ icon: { body, viewBox: '0 0 24 24' } });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('NOT sanitised'));
    warn.mockRestore();
  });

  // 🔴 Uden denne ville en detektor der advarer om ALT bestå testene ovenfor.
  // En advarsel der altid fyrer bliver ignoreret og er dermed ingen advarsel.
  it('advarer IKKE om et almindeligt ikon', () => {
    const warn = warnSpy();
    mountIcon({ icon: safe });
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  it('advarer IKKE om registry-stien (name), som er trusted', () => {
    const warn = warnSpy();
    mountIcon({ name: 'check' });
    expect(warn).not.toHaveBeenCalledWith(
      expect.stringContaining('NOT sanitised'),
    );
    warn.mockRestore();
  });

  // 🔴 DET FARLIGE TILFÆLDE, og grunden til at detektoren er reaktiv:
  // `:icon="apiData"` er undefined ved setup og ankommer senere. De
  // eksisterende dev-advarsler i komponenten kører ÉN gang i setup og ville
  // aldrig se den. En kontrol placeret hvor den ikke kan observere det den
  // kontrollerer, måler ingenting.
  it('opdager markup der først ankommer EFTER mount', async () => {
    const warn = warnSpy();
    const wrapper = mountIcon({ icon: undefined, name: 'check' });
    expect(warn).not.toHaveBeenCalledWith(
      expect.stringContaining('NOT sanitised'),
    );
    await wrapper.setProps({
      icon: { body: '<script>alert(1)</script>', viewBox: '0 0 24 24' },
    });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('NOT sanitised'));
    warn.mockRestore();
  });
});

// [review]s to fund. Testene er skrevet fra DERES vektorer, før implementeringen
// blev rørt — samme grund som resten af denne fil: en test skrevet fra koden
// kan kun bekræfte koden.
describe('Icon — SIK-020, huller fundet af [review]', () => {
  function warnSpy() {
    return vi.spyOn(console, 'warn').mockImplementation(() => {});
  }

  // 🔴 Uden separator: den lukkende anførselstegn ER afgrænsningen. Browserens
  // tokenizer parser `"onload=` som en gyldig attribut, men et mønster der
  // kræver whitespace eller `/` ser den ikke.
  it('opdager en handler uden separator foran (…"onload=…)', () => {
    const warn = warnSpy();
    mountIcon({
      icon: { body: '<path d="M0 0"onload="alert(1)"/>', viewBox: '0 0 24 24' },
    });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('NOT sanitised'));
    warn.mockRestore();
  });

  // 🔴 Decoy: et attributnavn der INDEHOLDER "onload" må ikke fyre. Uden denne
  // ville en for bred rettelse af ovenstående bestå — og en detektor der
  // advarer om almindelig markup bliver slået fra af den første forbruger.
  it('fyrer IKKE på et attributnavn der blot indeholder "on…"', () => {
    const warn = warnSpy();
    mountIcon({
      icon: {
        body: '<path data-iconload="x" fill="none" d="M0 0"/>',
        viewBox: '0 0 24 24',
      },
    });
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });

  // 🔴 Mutation IN PLACE af samme reference. `watch` uden `deep` sammenligner
  // referencen og ser derfor intet — og det er ikke en teoretisk brug: et
  // reaktivt objekt hvis felter fyldes ud når et API svarer, er præcis
  // mønsteret detektoren findes for.
  it('opdager markup skrevet ind i det SAMME icon-objekt efter mount', async () => {
    const warn = warnSpy();
    const icon = reactive({ body: '<path d="M0 0"/>', viewBox: '0 0 24 24' });
    const wrapper = mountIcon({ icon });
    expect(warn).not.toHaveBeenCalled();
    icon.body = '<script>alert(1)</script>';
    await wrapper.vm.$nextTick();
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('NOT sanitised'));
    warn.mockRestore();
  });
});
