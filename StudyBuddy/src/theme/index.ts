import { useColorScheme } from 'react-native';

export const palette = {
  lavender: '#F3EEFF',
  purple: '#9273D5',
  purpleDeep: '#7256B3',
  sky: '#E8F2FF',
  mint: '#E6F5EA',
  peach: '#FFF0DC',
  white: '#FFFFFF',
  ink: '#30264A',
  muted: '#776E8A',
  line: '#E8E3F0',
  rose: '#FCE8EE',
  green: '#3C8D67',
  red: '#B74860',
} as const;

const shared = {
  primary: palette.purple,
  primaryPressed: palette.purpleDeep,
  success: palette.green,
  danger: palette.red,
  rose: palette.rose,
  lavender: palette.lavender,
  sky: palette.sky,
  mint: palette.mint,
  peach: palette.peach,
};

export const lightTheme = {
  mode: 'light' as const,
  colors: {
    ...shared,
    background: '#FFFCFF',
    surface: palette.white,
    text: palette.ink,
    muted: palette.muted,
    border: palette.line,
    softSurface: '#FBF9FF',
    tabInactive: '#9A91AA',
  },
};

export const darkTheme = {
  mode: 'dark' as const,
  colors: {
    ...shared,
    background: '#171321',
    surface: '#211C2E',
    text: '#F7F3FF',
    muted: '#B9B0CA',
    border: '#393248',
    softSurface: '#282239',
    tabInactive: '#A69BB8',
  },
};

export type AppTheme = typeof lightTheme | typeof darkTheme;

export function useAppTheme(): AppTheme {
  return useColorScheme() === 'dark' ? darkTheme : lightTheme;
}

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  sm: 12,
  md: 18,
  lg: 26,
  pill: 999,
} as const;
