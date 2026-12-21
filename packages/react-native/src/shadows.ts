import type {
  ShadowLayer,
  ThemeBorderWidth,
  ThemeColors,
} from '@grundtone/core';
import { defaultBorderWidth } from '@grundtone/core';

export interface RNShadowStyle {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

/**
 * Convert structured shadow layers to React Native shadow style.
 * RN only supports a single shadow layer — uses the first layer.
 * iOS: shadowColor / shadowOffset / shadowOpacity / shadowRadius
 * Android: elevation (approximated from blur radius)
 *
 * Pass `theme.colors` to resolve layers drawn in a colour token (such as the
 * `hard` shadow); without it the layer's fallback `color` is used. A layer
 * with no blur (the `hard` shadow) gets elevation 0: Android has no offset
 * shadow without blur, so it draws none there.
 */
export function shadowToRN(
  layers: ShadowLayer[],
  colors?: ThemeColors,
): RNShadowStyle {
  const layer = layers[0];
  if (!layer) {
    return {
      shadowColor: 'transparent',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    };
  }

  return {
    shadowColor:
      (layer.colorToken && colors ? colors[layer.colorToken] : undefined) ??
      layer.color,
    shadowOffset: { width: layer.x, height: layer.y },
    shadowOpacity: layer.opacity,
    shadowRadius: layer.blur / 2,
    elevation: Math.ceil(layer.blur / 2),
  };
}

export interface RNBorderWidths {
  thin: number;
  medium: number;
  thick: number;
}

/**
 * Convert the theme border width scale (`'2px'`) to React Native numbers.
 * Falls back to the defaults for themes built without the scale.
 */
export function borderWidthsToRN(
  borderWidth: ThemeBorderWidth = defaultBorderWidth,
): RNBorderWidths {
  return {
    thin: parseFloat(borderWidth.thin),
    medium: parseFloat(borderWidth.medium),
    thick: parseFloat(borderWidth.thick),
  };
}
