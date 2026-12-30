import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Platform } from 'react-native';
import { setBackgroundColorAsync } from 'expo-system-ui';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { THEME_KEY } from '@/lib/storage';

import { palettes, type Palette, type Scheme } from './palette';
import { radius, space } from './spacing';

export type ThemePreference = 'system' | Scheme;

type AppTheme = {
  scheme: Scheme;
  preference: ThemePreference;
  preferenceLabel: string;
  colors: Palette;
  space: typeof space;
  radius: typeof radius;
  cyclePreference: () => void;
};

const labels: Record<ThemePreference, string> = {
  system: '自动',
  light: '浅色',
  dark: '深色',
};

const order: ThemePreference[] = ['system', 'light', 'dark'];

const AppThemeContext = createContext<AppTheme | null>(null);

function isPreference(value: string | null): value is ThemePreference {
  return value === 'system' || value === 'light' || value === 'dark';
}

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const systemScheme: Scheme = system === 'dark' ? 'dark' : 'light';
  const [preference, setPreference] = useState<ThemePreference | null>(null);
  const preferenceRef = useRef<ThemePreference | null>(null);

  useEffect(() => {
    let cancelled = false;
    AsyncStorage.getItem(THEME_KEY)
      .then((value) => {
        if (cancelled || preferenceRef.current) return;
        const next = isPreference(value) ? value : 'system';
        preferenceRef.current = next;
        setPreference(next);
      })
      .catch(() => {
        if (!cancelled && !preferenceRef.current) {
          preferenceRef.current = 'system';
          setPreference('system');
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const resolved = preference ?? 'system';
  const scheme: Scheme = resolved === 'system' ? systemScheme : resolved;
  const colors = palettes[scheme];

  useEffect(() => {
    setBackgroundColorAsync(colors.background).catch(() => {});
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.body.style.backgroundColor = colors.background;
    }
  }, [colors.background]);

  const value = useMemo<AppTheme>(() => {
    return {
      scheme,
      preference: resolved,
      preferenceLabel: labels[resolved],
      colors,
      space,
      radius,
      cyclePreference: () => {
        const current = preferenceRef.current ?? 'system';
        const next = order[(order.indexOf(current) + 1) % order.length] ?? 'system';
        preferenceRef.current = next;
        setPreference(next);
        AsyncStorage.setItem(THEME_KEY, next).catch(() => {});
      },
    };
  }, [colors, resolved, scheme]);

  return <AppThemeContext.Provider value={value}>{children}</AppThemeContext.Provider>;
}

export function useAppTheme(): AppTheme {
  const value = useContext(AppThemeContext);
  if (!value) throw new Error('useAppTheme 必须用在 AppThemeProvider 里');
  return value;
}
