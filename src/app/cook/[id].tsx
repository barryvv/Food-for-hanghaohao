import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useKeepAwake } from 'expo-keep-awake';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { StateView } from '@/components/state-view';
import { firstParam } from '@/lib/format';
import { useRecipes } from '@/lib/recipes-context';
import { bodyFont } from '@/theme/fonts';
import { radius, space } from '@/theme/spacing';
import { useAppTheme } from '@/theme/app-theme';

export default function CookScreen() {
  useKeepAwake();
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ id: string }>();
  const id = firstParam(params.id);
  const { ready, getRecipe } = useRecipes();
  const recipe = id ? getRecipe(id) : undefined;
  const [index, setIndex] = useState(0);

  if (!recipe && !ready) return <StateView title="正在打开步骤" />;
  if (!recipe || recipe.steps.length === 0) {
    return <StateView title="这道菜还没有步骤" actionLabel="返回" onAction={() => router.back()} />;
  }

  const stepIndex = Math.min(index, recipe.steps.length - 1);
  const step = recipe.steps[stepIndex] ?? '';
  const last = stepIndex === recipe.steps.length - 1;
  const progress = ((stepIndex + 1) / recipe.steps.length) * 100;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ title: `第 ${stepIndex + 1} / ${recipe.steps.length} 步` }} />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 120 }]}>
        <AppText variant="small" tone="secondary">
          {recipe.name} · 屏幕会保持常亮
        </AppText>
        <View style={[styles.track, { backgroundColor: colors.border }]}>
          <View style={[styles.fill, { width: `${progress}%`, backgroundColor: colors.accent }]} />
        </View>
        <AppText selectable style={[bodyFont, styles.step]}>
          {step}
        </AppText>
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
        <View style={styles.actions}>
          <Button
            label="上一步"
            variant="secondary"
            disabled={stepIndex === 0}
            onPress={() => setIndex((value) => Math.max(0, value - 1))}
            style={styles.action}
          />
          <Button
            label={last ? '做好了' : '下一步'}
            onPress={() => {
              if (last) {
                router.back();
                return;
              }
              setIndex((value) => value + 1);
            }}
            style={styles.action}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: space.xl,
    paddingTop: space.xl,
    gap: space.xl,
    flexGrow: 1,
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
  },
  track: {
    height: 6,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radius.sm,
  },
  step: {
    fontSize: 26,
    lineHeight: 40,
    fontWeight: '400',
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
  actions: {
    flexDirection: 'row',
    gap: space.md,
  },
  action: {
    flex: 1,
  },
});
