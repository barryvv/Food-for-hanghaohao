import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';

import { AppText } from '@/components/app-text';
import type { RecipeWithMeta } from '@/data/types';
import { formatDuration } from '@/lib/format';
import { useAppTheme } from '@/theme/app-theme';

export function RecipeCard({ recipe }: { recipe: RecipeWithMeta }) {
  const { colors } = useAppTheme();
  const initial = recipe.name.trim().slice(0, 1) || '菜';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${recipe.name}，${recipe.category}`}
      onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          opacity: pressed ? 0.88 : 1,
        },
      ]}>
      <View style={[styles.badge, { backgroundColor: colors.accentSoft }]}>
        <AppText variant="heading" tone="accent">
          {initial}
        </AppText>
      </View>
      <View style={styles.body}>
        <View style={styles.nameRow}>
          <AppText variant="heading" numberOfLines={1} style={styles.name}>
            {recipe.name}
          </AppText>
          {recipe.origin === 'user' ? (
            <View style={[styles.tag, { backgroundColor: colors.accentSoft }]}>
              <AppText variant="label" tone="accent">
                我的
              </AppText>
            </View>
          ) : null}
        </View>
        <AppText variant="small" tone="secondary">
          {recipe.category}
        </AppText>
        <AppText variant="small">
          {formatDuration(recipe.totalMinutes, recipe.timeApproximate)} · {recipe.servings} 人份
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: 14,
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
    alignItems: 'center',
  },
  badge: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    gap: 2,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    flexShrink: 1,
  },
  tag: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
});
