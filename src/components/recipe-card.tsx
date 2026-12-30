import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';

import { AppText } from '@/components/app-text';
import type { RecipeWithMeta } from '@/data/types';
import { formatDuration } from '@/lib/format';
import { useHousehold } from '@/lib/household-context';
import { radius, space } from '@/theme/spacing';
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
        <View style={[styles.badge, { borderColor: colors.border, backgroundColor: colors.background }]}>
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
              <View style={[styles.tag, { borderColor: colors.accent }]}>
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
          <AppText variant="mono" tone="muted">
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
          {
            borderColor: colors.borderStrong,
            backgroundColor: colors.background,
            opacity: pressed ? 0.8 : 1,
          },
        ]}>
        <AppText variant="label" tone="accent">
          点菜
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: space.sm,
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.md,
    padding: space.md,
    alignItems: 'center',
  },
  main: {
    flex: 1,
    flexDirection: 'row',
    gap: space.md,
    alignItems: 'center',
  },
  badge: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth * 2,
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
    gap: space.sm,
  },
  name: {
    flexShrink: 1,
  },
  tag: {
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth * 2,
    paddingHorizontal: space.sm,
    paddingVertical: 1,
  },
  order: {
    minHeight: 36,
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth * 2,
    paddingHorizontal: space.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
