import { fontFamily } from './fonts.js';

export const palette = {
  light: {
    background: '#e8edf3',
    surface: '#ffffff',
    surfaceSecondary: '#dde4ee',
    heading: '#1e2a44',
    text: '#1e293b',
    muted: '#475569',
    subtle: '#556274',
    accent: '#036b4d',
    accentSoft: '#d1fae5',
    accentInk: '#ffffff',
    line: '#b8c2cf',
    heroBand: 'rgba(201, 213, 234, 0.6)',
    sectionBand: '#d6dfeb',
    navBackground: 'rgba(232, 237, 243, 0.85)',
    logoTile: '#ffffff',
  },
  dark: {
    background: '#243352',
    surface: '#16213a',
    surfaceSecondary: '#3d5280',
    heading: '#ffffff',
    text: '#e2e8f0',
    muted: '#cbd5e1',
    subtle: '#b4c0d2',
    accent: '#34d399',
    accentSoft: 'rgba(52, 211, 153, 0.14)',
    accentInk: '#0f172a',
    line: '#3f5070',
    heroBand: 'rgba(201, 213, 234, 0.18)',
    sectionBand: '#34466b',
    navBackground: 'rgba(36, 51, 82, 0.85)',
    logoTile: '#f1f5f9',
  },
};

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
  sectionMin: 56,
  sectionMax: 96,
};

export const radius = {
  small: 10,
  medium: 16,
  pill: 999,
};

export const layout = {
  maxWidth: 1180,
  pageGutterMin: spacing.lg,
  pageGutterMax: 64,
  pageGutterRatio: 0.05,
  sectionPaddingMin: spacing.sectionMin,
  sectionPaddingMax: spacing.sectionMax,
  sectionPaddingRatio: 0.08,
  breakpoints: {
    mobile: 640,
    tablet: 900,
    wide: 1180,
  },
};

export const typography = {
  fontFamily,
  bodySize: 16,
  bodyLineHeight: 27,
  eyebrowSize: 13,
  heroSizeMin: 48,
  heroSizeMax: 104,
  heroSizeRatio: 0.1,
  headingSizeMin: 26,
  headingSizeMax: 38,
  headingSizeRatio: 0.032,
  headingLineRatio: 1.2,
};

export const shadows = {
  card: {
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
};

export function fluidValue(viewportWidth, min, max, ratio) {
  return Math.min(max, Math.max(min, viewportWidth * ratio));
}
