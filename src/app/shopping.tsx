import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { addDays, describeDate, isDateKey, startOfWeek, todayKey } from '@/lib/dates';
import { firstParam } from '@/lib/format';
import { useHousehold } from '@/lib/household-context';
import { buildShoppingList } from '@/lib/shopping';
import { useRecipes } from '@/lib/recipes-context';
import { radius, space } from '@/theme/spacing';
import { useAppTheme } from '@/theme/app-theme';

type RangePreset = 'today' | 'tomorrow' | 'week' | 'seven';

export default function ShoppingScreen() {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ date?: string }>();
  const focus = firstParam(params.date);
  const anchor = focus && isDateKey(focus) ? focus : todayKey();
  const { orders, shoppingChecks, setShoppingChecked } = useHousehold();
  const { recipes } = useRecipes();
  const [preset, setPreset] = useState<RangePreset>(focus ? 'week' : 'seven');
  const [includeMade, setIncludeMade] = useState(false);

  const range = rangeFor(preset, anchor);
  const list = buildShoppingList(orders, recipes, { start: range.start, end: range.end, includeMade });
  const checkedKeys = new Set(
    shoppingChecks.filter((item) => item.rangeStart === range.start && item.rangeEnd === range.end && item.checked).map((item) => item.itemKey),
  );

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ title: '采购清单' }} />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + space.xl }]}>
        <AppText tone="secondary">
          {describeDate(range.start)} 到 {describeDate(range.end)}
        </AppText>
        <View style={styles.chips}>
          {(
            [
              ['today', '今天'],
              ['tomorrow', '明天'],
              ['week', '这一周'],
              ['seven', '未来 7 天'],
            ] as const
          ).map(([id, label]) => {
            const active = preset === id;
            return (
              <Pressable
                key={id}
                accessibilityRole="button"
                onPress={() => setPreset(id)}
                style={[
                  styles.chip,
                  { backgroundColor: active ? colors.accent : colors.surface, borderColor: active ? colors.accent : colors.border },
                ]}>
                <AppText variant="label" tone={active ? 'inverse' : 'default'}>
                  {label}
                </AppText>
              </Pressable>
            );
          })}
        </View>
        <Pressable accessibilityRole="switch" accessibilityState={{ checked: includeMade }} onPress={() => setIncludeMade((value) => !value)}>
          <AppText tone={includeMade ? 'accent' : 'secondary'}>{includeMade ? '包含已做好的菜' : '只算还没做的菜'}</AppText>
        </Pressable>

        {list.missingRecipes.length > 0 ? (
          <AppText variant="small" tone="secondary">
            有 {list.missingRecipes.length} 道菜已经不在菜单里，没法汇总食材：{list.missingRecipes.join('、')}
          </AppText>
        ) : null}

        {list.lines.length === 0 ? (
          <AppText variant="heading">这段时间不用买菜</AppText>
        ) : (
          list.lines.map((line) => {
            const checked = checkedKeys.has(line.key);
            return (
              <Pressable
                key={line.key}
                accessibilityRole="checkbox"
                accessibilityState={{ checked }}
                onPress={() => void setShoppingChecked(range.start, range.end, line.key, !checked)}
                style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View
                  style={[
                    styles.box,
                    { borderColor: colors.accent, backgroundColor: checked ? colors.accent : 'transparent' },
                  ]}>
                  {checked ? (
                    <AppText variant="label" tone="inverse">
                      ✓
                    </AppText>
                  ) : null}
                </View>
                <View style={styles.copy}>
                  <AppText style={checked ? styles.done : undefined}>
                    {line.name}
                    {line.optional ? <AppText tone="secondary">（可选）</AppText> : null}
                  </AppText>
                  <AppText variant="small" tone="secondary">
                    {line.label}
                  </AppText>
                </View>
              </Pressable>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}

function rangeFor(preset: RangePreset, anchor: string): { start: string; end: string } {
  const today = todayKey();
  if (preset === 'today') return { start: today, end: today };
  if (preset === 'tomorrow') {
    const tomorrow = addDays(today, 1);
    return { start: tomorrow, end: tomorrow };
  }
  if (preset === 'week') {
    const start = startOfWeek(anchor);
    return { start, end: addDays(start, 6) };
  }
  return { start: today, end: addDays(today, 6) };
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    paddingHorizontal: space.xl,
    paddingTop: space.md,
    gap: space.md,
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  chip: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.sm,
    paddingHorizontal: space.md,
    paddingVertical: space.xs + 2,
  },
  row: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.md,
    padding: space.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  box: {
    width: 24,
    height: 24,
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth * 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: { flex: 1, gap: 2 },
  done: { textDecorationLine: 'line-through' },
});
