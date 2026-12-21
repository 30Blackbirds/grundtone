// Type fixture: a full colour set written before desk, deskDot and
// titlebarStripe existed must still compile as ThemeColors, ColorPreset and
// inside a hand-built Theme.
import type { ColorPreset, Theme, ThemeColors } from '../src';
import { createTheme } from '../src';

export const oldColors: ThemeColors = {
  primary: '#0059b3',
  primaryLight: '#3381cc',
  primaryDark: '#003a7a',
  onPrimary: '#ffffff',
  secondary: '#e9ecef',
  secondaryLight: '#f8f9fa',
  secondaryDark: '#dee2e6',
  success: '#198754',
  successLight: '#d1e7dd',
  successDark: '#146c43',
  warning: '#ffc107',
  warningLight: '#fff3cd',
  warningDark: '#cc9a06',
  error: '#dc3545',
  errorLight: '#f8d7da',
  errorDark: '#b02a37',
  info: '#0dcaf0',
  infoLight: '#cff4fc',
  infoDark: '#0aa2c0',
  background: '#ffffff',
  backgroundAlt: '#fafafa',
  surface: '#f8f9fa',
  surfaceAlt: '#f0f1f2',
  surfaceRaised: '#ffffff',
  surfaceOverlay: 'rgba(255,255,255,0.95)',
  modalBackdrop: 'rgba(0,0,0,0.5)',
  text: '#212529',
  textSecondary: '#6c757d',
  textTertiary: '#adb5bd',
  textInverse: '#ffffff',
  textPlaceholder: '#a3a3a3',
  textDisabled: '#d4d4d4',
  borderLight: '#dee2e6',
  borderMedium: '#ced4da',
  borderStrong: '#adb5bd',
  borderInverse: 'rgba(255,255,255,0.2)',
  focus: '#0059b3',
  focusRing: 'rgba(0,89,179,0.25)',
  neutral: '#6c757d',
};

export const oldPreset: ColorPreset = oldColors;
export const themed = createTheme({ light: oldColors });
export const asTheme: Pick<Theme, 'colors'> = { colors: oldColors };
