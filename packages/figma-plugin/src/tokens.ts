import {
  defaultColorPreset,
  defaultColorPresetDark,
  defaultRadius,
  defaultSpacing,
  defaultTypography,
} from '@grundtone/core';
import type { TokenInput } from './mapping';

/** The default Grundtone tokens, read from @grundtone/core at build time. */
export const grundtoneTokens: TokenInput = {
  colorsLight: { ...defaultColorPreset },
  colorsDark: { ...defaultColorPresetDark },
  spacing: { ...defaultSpacing },
  radius: { ...defaultRadius },
  typography: {
    fontFamily: { ...defaultTypography.fontFamily },
    fontSize: { ...defaultTypography.fontSize },
    fontWeight: { ...defaultTypography.fontWeight },
    lineHeight: { ...defaultTypography.lineHeight },
  },
};
