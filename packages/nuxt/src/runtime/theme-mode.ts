/** What a person can choose. `system` follows the device setting. */
export type ThemeModeSetting = 'system' | 'light' | 'dark';

export interface ThemeModeConfig {
  /** Name of the cookie that holds the chosen mode */
  cookieName: string;
  /** Mode without a cookie, or with a cookie value that is not a mode */
  default: ThemeModeSetting;
}

/** The value itself when it is a mode, otherwise the fallback. */
export function toThemeMode(
  value: unknown,
  fallback: ThemeModeSetting,
): ThemeModeSetting {
  return value === 'system' || value === 'light' || value === 'dark'
    ? value
    : fallback;
}

/** `data-theme` for a mode. `system` has none: the tokens follow the device. */
export function themeAttribute(
  mode: ThemeModeSetting,
): 'light' | 'dark' | undefined {
  return mode === 'system' ? undefined : mode;
}

/** Put the mode on `<html>`. Browser only. */
export function applyThemeAttribute(mode: ThemeModeSetting): void {
  const value = themeAttribute(mode);
  const root = document.documentElement;
  if (value) root.setAttribute('data-theme', value);
  else root.removeAttribute('data-theme');
}

/**
 * Script for `<head>` that does the same as `applyThemeAttribute` before the
 * first paint, for pages rendered without the visitor's cookie (prerendered or
 * cached). The text only depends on the config, so a CSP can allow its hash.
 */
export function themeModeScript(config: ThemeModeConfig): string {
  const args = [`${config.cookieName}=`, config.default]
    .map(arg => JSON.stringify(arg).replace(/</g, '\\u003c'))
    .join(',');
  return (
    '(function(n,m){var e=document.documentElement;' +
    'try{document.cookie.split("; ").some(function(c){' +
    'if(c.indexOf(n)!==0)return false;' +
    'c=c.slice(n.length);if(/^(system|light|dark)$/.test(c))m=c;return true})}catch(_){}' +
    'if(m==="system")e.removeAttribute("data-theme");' +
    `else e.setAttribute("data-theme",m)})(${args})`
  );
}
