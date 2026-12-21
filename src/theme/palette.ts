import type { Difficulty } from '@/data/types';

export type Scheme = 'light' | 'dark';

export type Palette = {
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  accent: string;
  onAccent: string;
  accentSoft: string;
  border: string;
  danger: string;
  difficulty: Record<Difficulty, string>;
};

export const palettes: Record<Scheme, Palette> = {
  light: {
    background: '#F4EFE6',
    surface: '#FFFBF6',
    text: '#2C2118',
    textSecondary: '#7A6B5D',
    accent: '#C4452D',
    onAccent: '#FFF8F4',
    accentSoft: '#F8E4D8',
    border: '#E4D8C8',
    danger: '#A33B32',
    difficulty: {
      简单: '#2F7D4A',
      中等: '#A86512',
      较难: '#B42318',
    },
  },
  dark: {
    background: '#14110F',
    surface: '#241E19',
    text: '#F6F0E7',
    textSecondary: '#B7A89A',
    accent: '#E36A52',
    onAccent: '#FFF8F4',
    accentSoft: '#3A2822',
    border: '#3C322B',
    danger: '#F0A094',
    difficulty: {
      简单: '#8FCB9B',
      中等: '#E2B15A',
      较难: '#F0A094',
    },
  },
};
