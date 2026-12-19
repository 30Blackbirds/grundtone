import { describe, it, expect } from 'vitest';
import { createTheme, defaultShadowDefinitions } from '@grundtone/core';
import { borderWidthsToRN, shadowToRN } from './shadows';

describe('shadowToRN', () => {
  const { light, dark } = createTheme({});

  it('resolves a colour-token layer from the theme colours per mode', () => {
    const hard = defaultShadowDefinitions.hard!;
    expect(shadowToRN(hard, light.colors).shadowColor).toBe(
      light.colors.borderStrong,
    );
    expect(shadowToRN(hard, dark.colors).shadowColor).toBe(
      dark.colors.borderStrong,
    );
  });

  it('maps the hard shadow to an offset with no radius', () => {
    expect(shadowToRN(defaultShadowDefinitions.hard!, light.colors)).toEqual({
      shadowColor: light.colors.borderStrong,
      shadowOffset: { width: 4, height: 4 },
      shadowOpacity: 1,
      shadowRadius: 0,
      elevation: 0,
    });
  });

  it('falls back to the layer colour without theme colours', () => {
    expect(shadowToRN(defaultShadowDefinitions.hard!).shadowColor).toBe(
      '#000000',
    );
  });
});

describe('borderWidthsToRN', () => {
  it('converts the scale to numbers', () => {
    const { light } = createTheme({ light: { borderWidth: { thick: '6px' } } });
    expect(borderWidthsToRN(light.borderWidth)).toEqual({
      thin: 1,
      medium: 2,
      thick: 6,
    });
  });

  it('uses the defaults when the theme has no scale', () => {
    expect(borderWidthsToRN(undefined)).toEqual({
      thin: 1,
      medium: 2,
      thick: 4,
    });
  });
});
