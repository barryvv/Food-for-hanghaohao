import type { Difficulty } from '@/data/types';

export type Scheme = 'light' | 'dark';

export type Palette = {
  background: string;
  surface: string;
  surfaceRaised: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  onAccent: string;
  accentSoft: string;
  border: string;
  borderStrong: string;
  danger: string;
  success: string;
  difficulty: Record<Difficulty, string>;
};

/**
 * Claude Code–inspired terminal palette.
 * Accent ≈ Claude coral #D97757; light = warm off-white; dark = deep charcoal.
 */
export const palettes: Record<Scheme, Palette> = {
  light: {
    background: '#F5F0EB',
    surface: '#FAF7F5',
    surfaceRaised: '#FFFFFF',
    text: '#1A1512',
    textSecondary: '#6B5F56',
    textMuted: '#9A8E84',
    accent: '#D97757',
    onAccent: '#FFFAF7',
    accentSoft: '#F3E4DC',
    border: '#E4DCD4',
    borderStrong: '#C9BEB4',
    danger: '#B42318',
    success: '#2F6F45',
    difficulty: {
      简单: '#2F6F45',
      中等: '#A65F12',
      较难: '#B42318',
    },
  },
  dark: {
    background: '#141210',
    surface: '#1C1916',
    surfaceRaised: '#24201C',
    text: '#F3EEE8',
    textSecondary: '#A89B90',
    textMuted: '#7A6F66',
    accent: '#D97757',
    onAccent: '#FFFAF7',
    accentSoft: '#3A2A24',
    border: '#2E2924',
    borderStrong: '#4A423A',
    danger: '#F0A094',
    success: '#8FCB9B',
    difficulty: {
      简单: '#8FCB9B',
      中等: '#E2B15A',
      较难: '#F0A094',
    },
  },
};
