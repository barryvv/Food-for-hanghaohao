import { Tabs } from 'expo-router';
import { Platform } from 'react-native';

import { useAppTheme } from '@/theme/app-theme';
import { monoFont } from '@/theme/fonts';

export default function TabLayout() {
  const { colors } = useAppTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarIcon: () => null,
        tabBarIconStyle: { width: 0, height: 0 },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          letterSpacing: 0.4,
          ...(Platform.OS === 'web' ? monoFont : { fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' }),
        },
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          elevation: 0,
          shadowOpacity: 0,
        },
      }}>
      <Tabs.Screen name="index" options={{ title: '菜单' }} />
      <Tabs.Screen name="schedule" options={{ title: '日程' }} />
    </Tabs>
  );
}
