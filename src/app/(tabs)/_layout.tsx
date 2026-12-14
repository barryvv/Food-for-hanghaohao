import { Tabs } from 'expo-router';

import { useAppTheme } from '@/theme/app-theme';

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
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
        },
      }}>
      <Tabs.Screen name="index" options={{ title: '菜单' }} />
      <Tabs.Screen name="schedule" options={{ title: '日程' }} />
    </Tabs>
  );
}
