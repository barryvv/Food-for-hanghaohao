import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { IngredientGroups } from '@/components/ingredient-groups';
import { ServingsControl } from '@/components/servings-control';
import { StateView } from '@/components/state-view';
import { formatDuration, firstParam } from '@/lib/format';
import { useHousehold } from '@/lib/household-context';
import { useRecipes } from '@/lib/recipes-context';
import { radius, space } from '@/theme/spacing';
import { useAppTheme } from '@/theme/app-theme';

export default function RecipeScreen() {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ id: string }>();
  const id = firstParam(params.id);
  const { ready, getRecipe } = useRecipes();
  const { orderIntent } = useHousehold();
  const recipe = id ? getRecipe(id) : undefined;
  const [servings, setServings] = useState<number | null>(null);

  if (!recipe && !ready) {
    return <StateView title="正在打开菜谱" />;
  }
  if (!recipe) {
    return <StateView title="找不到这道菜" actionLabel="回菜单" onAction={() => router.replace('/')} />;
  }

  const currentServings = servings ?? recipe.servings;
  const factor = recipe.servings > 0 ? currentServings / recipe.servings : 1;
  const scaled = currentServings !== recipe.servings;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ title: recipe.name }} />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 108 }]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <View style={styles.chips}>
            <View style={[styles.chip, { backgroundColor: colors.accentSoft, borderColor: colors.accent }]}>
              <AppText variant="label" tone="accent">
                {recipe.category}
              </AppText>
            </View>
            <View style={[styles.chip, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <AppText variant="label" tone="secondary">
                {recipe.origin === 'user' ? '我的' : '内置'}
              </AppText>
            </View>
          </View>
          <Button
            label={recipe.origin === 'user' ? '编辑' : '改编'}
            variant="ghost"
            onPress={() => {
              if (recipe.origin === 'user') {
                router.push({ pathname: '/edit/[id]', params: { id: recipe.id } });
                return;
              }
              router.push({ pathname: '/edit/[id]', params: { id: 'new', from: recipe.id } });
            }}
            style={styles.editButton}
          />
        </View>

        {recipe.summary ? <AppText selectable>{recipe.summary}</AppText> : null}

        {recipe.source ? (
          <Pressable
            accessibilityRole="link"
            accessibilityLabel={`来源：${recipe.source.author}${
              recipe.source.title ? `，${recipe.source.title}` : ''
            }，打开原文或视频`}
            onPress={() => {
              void Linking.openURL(recipe.source?.url ?? '');
            }}>
            <AppText variant="small" tone="accent" style={styles.source}>
              来源：{recipe.source.author}
              {recipe.source.title ? ` · ${recipe.source.title}` : ''}
            </AppText>
          </Pressable>
        ) : null}

        <View style={[styles.facts, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Fact label="类别" value={recipe.category} />
          <Fact label="用时" value={formatDuration(recipe.totalMinutes, recipe.timeApproximate)} />
          <Fact label="动手时间" value={formatDuration(recipe.activeMinutes, recipe.timeApproximate)} />
          <Fact label="难度" value={recipe.difficulty} color={colors.difficulty[recipe.difficulty]} />
          <View style={styles.servings}>
            <AppText variant="label" tone="secondary">
              份量
            </AppText>
            <ServingsControl value={currentServings} onChange={setServings} />
          </View>
        </View>
        {scaled ? (
          <AppText variant="small" tone="secondary">
            食材已按 {currentServings} 人份换算，原菜谱是 {recipe.servings} 人份。做法里的时间和火候不变。
          </AppText>
        ) : (
          <AppText variant="small" tone="secondary">
            食材按 {recipe.servings} 人份写。加减份量会换算数量。
          </AppText>
        )}

        <AppText variant="heading">食材</AppText>
        <IngredientGroups groups={recipe.ingredientGroups} factor={factor} />

        <AppText variant="heading">做法</AppText>
        <View style={styles.steps}>
          {recipe.steps.map((step, index) => (
            <View key={`${index}-${step.slice(0, 12)}`} style={styles.step}>
              <View style={[styles.stepNo, { backgroundColor: colors.accentSoft, borderColor: colors.border }]}>
                <AppText variant="label" tone="accent">
                  {index + 1}
                </AppText>
              </View>
              <AppText selectable style={styles.stepText}>
                {step}
              </AppText>
            </View>
          ))}
        </View>

        {recipe.tips.length > 0 ? (
          <View style={[styles.tips, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <AppText variant="heading">小贴士</AppText>
            {recipe.tips.map((tip) => (
              <AppText key={tip} selectable>
                · {tip}
              </AppText>
            ))}
          </View>
        ) : null}
      </ScrollView>

      <View
        style={[
          styles.bar,
          {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
            paddingBottom: insets.bottom + space.md,
          },
        ]}>
        <View style={styles.barActions}>
          <Button
            label="点这道菜"
            variant="secondary"
            style={styles.barAction}
            onPress={() =>
              router.push({
                pathname: '/order/[id]',
                params: {
                  id: recipe.id,
                  servings: String(currentServings),
                  ...(orderIntent ? { date: orderIntent.date, slot: orderIntent.slot } : {}),
                },
              })
            }
          />
          {recipe.steps.length > 0 ? (
            <Button
              label="开始做菜"
              style={styles.barAction}
              onPress={() => router.push({ pathname: '/cook/[id]', params: { id: recipe.id } })}
            />
          ) : null}
        </View>
      </View>
    </View>
  );
}

function Fact({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <View style={styles.fact}>
      <AppText variant="label" tone="secondary">
        {label}
      </AppText>
      <AppText variant="strong" style={color ? { color } : undefined}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: space.xl,
    paddingTop: space.sm,
    gap: space.lg,
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.sm,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.sm,
    flex: 1,
  },
  chip: {
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth * 2,
    paddingHorizontal: space.md,
    paddingVertical: space.xs + 2,
  },
  editButton: {
    minHeight: 36,
    paddingHorizontal: space.sm,
  },
  facts: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.md,
    padding: space.md,
    gap: space.md,
  },
  fact: {
    gap: 2,
  },
  servings: {
    gap: space.sm,
  },
  steps: {
    gap: space.md,
  },
  step: {
    flexDirection: 'row',
    gap: space.md,
    alignItems: 'flex-start',
  },
  stepNo: {
    width: 28,
    height: 28,
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth * 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  source: {
    textDecorationLine: 'underline',
    alignSelf: 'flex-start',
  },
  stepText: {
    flex: 1,
  },
  tips: {
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth * 2,
    padding: space.lg,
    gap: space.sm + 2,
  },
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: space.xl,
    paddingTop: space.md,
  },
  barActions: {
    flexDirection: 'row',
    gap: space.sm + 2,
  },
  barAction: {
    flex: 1,
  },
});
