import {
  customTheme,
  showTheme,
  themes,
  type SiteTheme,
  type ThemeKey,
} from '../lib/themes';

/** The theme the whole site is shown in. It follows from page to page. */
export function useSiteTheme() {
  const active = useState<ThemeKey | 'custom'>('site-theme', () => 'light');
  const custom = useState('site-theme-custom', () => ({
    primary: '#1f6f4a',
    radius: 12,
  }));

  const entry = computed<SiteTheme>(() =>
    active.value === 'custom'
      ? customTheme(custom.value)
      : themes[active.value],
  );

  function select(key: ThemeKey) {
    const previous = entry.value;
    active.value = key;
    showTheme(entry.value, previous);
  }

  function customise(change: Partial<typeof custom.value>) {
    const previous = entry.value;
    custom.value = { ...custom.value, ...change };
    active.value = 'custom';
    showTheme(entry.value, previous);
  }

  return { active: readonly(active), custom, entry, select, customise };
}
