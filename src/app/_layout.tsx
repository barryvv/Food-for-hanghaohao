import { Stack, ThemeProvider, DarkTheme, DefaultTheme } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { RecipesProvider } from '@/lib/recipes-context';
import { HouseholdProvider } from '@/lib/household-context';
import { AppThemeProvider, useAppTheme } from '@/theme/app-theme';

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

  return (
    <ThemeProvider value={navigationTheme}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.accent,
          headerTitleStyle: { color: colors.text, fontSize: 17, fontWeight: '600' },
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
