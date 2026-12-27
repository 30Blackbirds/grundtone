export interface GrundtoneConfig {
  /**
   * Start of the class names that components write, in lower case (`.gt-btn`).
   *
   * Leave it at the default unless you write all the component CSS yourself:
   * the CSS in `@grundtone/vue` is built with `gt-`, and components with
   * another prefix have no styles. To rename the components in Nuxt, use the
   * module's own `prefix` option.
   *
   * @default 'GT'
   */
  prefix: string;

  /**
   * Default color for icons. Uses any valid CSS color value.
   * Icons inherit parent text color via `currentColor` by default.
   *
   * @default 'currentColor'
   *
   * @example
   * defineGrundtoneConfig({ iconColor: 'var(--color-text-secondary)' })
   */
  iconColor: string;
}

const defaultConfig: GrundtoneConfig = {
  prefix: 'GT',
  iconColor: 'currentColor',
};

let currentConfig: GrundtoneConfig = { ...defaultConfig };

/**
 * Configure Grundtone for your project. Call this once at app startup,
 * before any components are rendered.
 *
 * @example
 * // In main.ts or nuxt.config.ts
 * import { defineGrundtoneConfig } from '@grundtone/core';
 *
 * defineGrundtoneConfig({
 *   iconColor: 'var(--color-text-secondary)',
 * });
 */
export function defineGrundtoneConfig(
  config: Partial<GrundtoneConfig>,
): GrundtoneConfig {
  currentConfig = { ...defaultConfig, ...config };
  return currentConfig;
}

/**
 * Get the current Grundtone configuration.
 */
export function getGrundtoneConfig(): GrundtoneConfig {
  return currentConfig;
}

/**
 * Get the CSS class prefix (lowercase version of prefix).
 *
 * @example
 * getClassPrefix() // 'gt' (default)
 * // After defineGrundtoneConfig({ prefix: 'Acme' })
 * getClassPrefix() // 'acme'
 */
export function getClassPrefix(): string {
  return currentConfig.prefix.toLowerCase();
}

/**
 * Get the default icon color.
 *
 * @example
 * getIconColor() // 'currentColor' (default)
 * // After defineGrundtoneConfig({ iconColor: 'var(--color-primary)' })
 * getIconColor() // 'var(--color-primary)'
 */
export function getIconColor(): string {
  return currentConfig.iconColor;
}
