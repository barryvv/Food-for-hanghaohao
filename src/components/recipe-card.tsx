import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';

import { AppText } from '@/components/app-text';
import type { RecipeWithMeta } from '@/data/types';
import { formatDuration } from '@/lib/format';
import { useHousehold } from '@/lib/household-context';
import { useAppTheme } from '@/theme/app-theme';

export function RecipeCard({ recipe }: { recipe: RecipeWithMeta }) {
  const { colors } = useAppTheme();
  const { orderIntent } = useHousehold();
  const initial = recipe.name.trim().slice(0, 1) || '菜';

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${recipe.name}，${recipe.category}`}
        onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })}
        style={({ pressed }) => [styles.main, { opacity: pressed ? 0.88 : 1 }]}>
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
          <AppText variant="small" tone="secondary" numberOfLines={1}>
            {recipe.category}
            {recipe.source?.author ? ` · ${recipe.source.author}` : ''}
          </AppText>
          <AppText variant="small">
            {formatDuration(recipe.totalMinutes, recipe.timeApproximate)} · {recipe.servings} 人份
          </AppText>
        </View>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`点 ${recipe.name}`}
        onPress={() =>
          router.push({
            pathname: '/order/[id]',
            params: {
              id: recipe.id,
              ...(orderIntent ? { date: orderIntent.date, slot: orderIntent.slot } : {}),
            },
          })
        }
        style={({ pressed }) => [
          styles.order,
          { backgroundColor: colors.accentSoft, opacity: pressed ? 0.8 : 1 },
        ]}>
        <AppText variant="small" tone="accent">
          点菜
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: 8,
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
    alignItems: 'center',
  },
  main: {
    flex: 1,
    flexDirection: 'row',
    gap: 14,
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
  order: {
    minHeight: 40,
    borderRadius: 999,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
