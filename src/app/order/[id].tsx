import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { DayStrip } from '@/components/day-strip';
import { ServingsControl } from '@/components/servings-control';
import { StateView } from '@/components/state-view';
import { describeDate, isDateKey, parseClock, todayKey } from '@/lib/dates';
import { firstParam } from '@/lib/format';
import { useHousehold } from '@/lib/household-context';
import { MEAL_SLOTS, type MealSlotId } from '@/lib/household-types';
import { useRecipes } from '@/lib/recipes-context';
import { bodyFont } from '@/theme/fonts';
import { radius, space } from '@/theme/spacing';
import { useAppTheme } from '@/theme/app-theme';

export default function OrderScreen() {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ id: string; date?: string; slot?: string; servings?: string }>();
  const recipeId = firstParam(params.id);
  const { ready, getRecipe } = useRecipes();
  const { members, addOrder, setOrderIntent } = useHousehold();
  const recipe = recipeId ? getRecipe(recipeId) : undefined;

  const initialDate = firstParam(params.date);
  const initialSlot = firstParam(params.slot);
  const initialServings = Number(firstParam(params.servings));
  const [date, setDate] = useState(initialDate && isDateKey(initialDate) ? initialDate : todayKey());
  const [slot, setSlot] = useState<MealSlotId>(isSlot(initialSlot) ? initialSlot : 'dinner');
  const [time, setTime] = useState('');
  const [servings, setServings] = useState<number | null>(
    Number.isInteger(initialServings) && initialServings > 0 ? initialServings : null,
  );
  const [memberId, setMemberId] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (!recipe && !ready) return <StateView title="正在打开菜谱" />;
  if (!recipe) return <StateView title="找不到这道菜" actionLabel="回菜单" onAction={() => router.replace('/')} />;

  const chosenMember = memberId ?? members[0]?.id ?? '';
  const currentServings = servings ?? recipe.servings;

  const save = async () => {
    if (saving) return;
    if (!chosenMember) {
      setError('先在设置里添上家人');
      return;
    }
    const clock = parseClock(time);
    if (clock === null) {
      setError('时间写成 18:30 这样，或留空');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await addOrder({
        recipeId: recipe.id,
        recipeName: recipe.name,
        date,
        slot,
        time: clock || undefined,
        memberId: chosenMember,
        note,
        servings: currentServings,
      });
      setOrderIntent(null);
      router.replace({ pathname: '/schedule', params: { date } });
    } catch {
      setError('没能点上，请再试一次');
      setSaving(false);
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ title: '点菜' }} />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 120 }]}>
        <AppText variant="heading">{recipe.name}</AppText>
        <AppText tone="secondary">
          {describeDate(date)} · {MEAL_SLOTS.find((item) => item.id === slot)?.label}
        </AppText>

        <AppText variant="label" tone="secondary">
          谁点的
        </AppText>
        {members.length === 0 ? (
          <View style={[styles.note, { backgroundColor: colors.accentSoft, borderColor: colors.accent }]}>
            <AppText>还没有家人。</AppText>
            <Button label="去设置添加" onPress={() => router.push('/settings')} />
          </View>
        ) : (
          <View style={styles.chips}>
            {members.map((member) => {
              const active = member.id === chosenMember;
              return (
                <Pressable
                  key={member.id}
                  accessibilityRole="button"
                  onPress={() => setMemberId(member.id)}
                  style={[
                    styles.member,
                    {
                      borderColor: active ? member.color : colors.border,
                      backgroundColor: active ? colors.accentSoft : colors.surface,
                    },
                  ]}>
                  <View style={[styles.avatar, { backgroundColor: member.color }]}>
                    <AppText>{member.emoji}</AppText>
                  </View>
                  <AppText variant="label">{member.name}</AppText>
                </Pressable>
              );
            })}
          </View>
        )}

        <AppText variant="label" tone="secondary">
          哪一天
        </AppText>
        <DayStrip selected={date} onSelect={setDate} />

        <AppText variant="label" tone="secondary">
          哪一餐
        </AppText>
        <View style={styles.chips}>
          {MEAL_SLOTS.map((item) => {
            const active = item.id === slot;
            return (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                onPress={() => setSlot(item.id)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? colors.accent : colors.surface,
                    borderColor: active ? colors.accent : colors.border,
                  },
                ]}>
                <AppText variant="label" tone={active ? 'inverse' : 'default'}>
                  {item.label}
                </AppText>
              </Pressable>
            );
          })}
        </View>

        <AppText variant="label" tone="secondary">
          时间（可选）
        </AppText>
        <TextInput
          value={time}
          onChangeText={setTime}
          placeholder="例如 18:30"
          placeholderTextColor={colors.textSecondary}
          style={[bodyFont, styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }]}
        />

        <AppText variant="label" tone="secondary">
          份量
        </AppText>
        <ServingsControl value={currentServings} onChange={setServings} />

        <AppText variant="label" tone="secondary">
          备注
        </AppText>
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="例如 少辣"
          placeholderTextColor={colors.textSecondary}
          style={[bodyFont, styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }]}
        />
      </ScrollView>
      <View
        style={[
          styles.bar,
          { backgroundColor: colors.background, borderTopColor: colors.border, paddingBottom: insets.bottom + space.md },
        ]}>
        {error ? (
          <AppText variant="small" tone="danger">
            {error}
          </AppText>
        ) : null}
        <Button label={saving ? '正在点…' : '确认点菜'} onPress={() => void save()} disabled={saving || members.length === 0} />
      </View>
    </View>
  );
}

function isSlot(value: string | undefined): value is MealSlotId {
  return value === 'breakfast' || value === 'lunch' || value === 'dinner' || value === 'snack';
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
  note: {
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth * 2,
    padding: space.md,
    gap: space.sm + 2,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  chip: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.sm,
    paddingHorizontal: space.md,
    paddingVertical: space.sm + 2,
    flexGrow: 1,
    alignItems: 'center',
  },
  member: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.md,
    paddingHorizontal: space.sm + 2,
    paddingVertical: space.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.md,
    minHeight: 42,
    paddingHorizontal: space.md,
    fontSize: 15,
  },
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: space.xl,
    paddingTop: space.md,
    gap: space.sm,
  },
});
