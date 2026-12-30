import { Stack, ThemeProvider, DarkTheme, DefaultTheme } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform } from 'react-native';

import { RecipesProvider } from '@/lib/recipes-context';
import { HouseholdProvider } from '@/lib/household-context';
import { AppThemeProvider, useAppTheme } from '@/theme/app-theme';
import { monoFont } from '@/theme/fonts';

import '@/global.css';

function RootNavigator() {
  const { colors, scheme } = useAppTheme();
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.accent,
      background: colors.background,
      card: colors.background,
      text: colors.text,
      border: colors.border,
      notification: colors.accent,
    },
  };

  const headerTitleStyle = {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600' as const,
    ...(Platform.OS === 'web' ? monoFont : { fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' }),
  };

  return (
    <ThemeProvider value={navigationTheme}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTintColor: colors.accent,
          headerTitleStyle,
          contentStyle: { backgroundColor: colors.background },
          headerBackTitle: '返回',
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AppThemeProvider>
      <RecipesProvider>
        <HouseholdProvider>
          <RootNavigator />
        </HouseholdProvider>
      </RecipesProvider>
    </AppThemeProvider>
  );
}
