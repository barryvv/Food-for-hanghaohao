import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { DayStrip } from '@/components/day-strip';
import { StateView } from '@/components/state-view';
import { describeDate, isDateKey, parseClock, todayKey } from '@/lib/dates';
import { firstParam } from '@/lib/format';
import { useHousehold } from '@/lib/household-context';
import { MEAL_SLOTS, type MealOrder, type MealSlotId } from '@/lib/household-types';
import { useRecipes } from '@/lib/recipes-context';
import { bodyFont } from '@/theme/fonts';
import { radius, space } from '@/theme/spacing';
import { useAppTheme } from '@/theme/app-theme';

export default function ScheduleScreen() {
  const { colors } = useAppTheme();
  const params = useLocalSearchParams<{ date?: string }>();
  const paramDate = firstParam(params.date);
  const { ready, members, orders, orderIntent, setOrderIntent, updateOrder, deleteOrder } = useHousehold();
  const { getRecipe } = useRecipes();
  const [selected, setSelected] = useState(() => (paramDate && isDateKey(paramDate) ? paramDate : todayKey()));
  const [seenParam, setSeenParam] = useState(paramDate);
  const [moving, setMoving] = useState<MealOrder | null>(null);
  const [removing, setRemoving] = useState<MealOrder | null>(null);

  if (paramDate && paramDate !== seenParam && isDateKey(paramDate)) {
    setSeenParam(paramDate);
    setSelected(paramDate);
  }

  if (!ready) {
    return <StateView title="正在打开日程" />;
  }

  const dayOrders = orders
    .filter((order) => order.date === selected)
    .sort((a, b) => slotRank(a.slot) - slotRank(b.slot) || (a.time ?? '').localeCompare(b.time ?? ''));

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.titleRow}>
          <View style={styles.titleCopy}>
            <AppText variant="title">日程</AppText>
            <AppText tone="secondary">家里点的菜</AppText>
          </View>
          <View style={styles.titleActions}>
            <TextButton label="设置" onPress={() => router.push('/settings')} />
            <TextButton label="采购" onPress={() => router.push({ pathname: '/shopping', params: { date: selected } })} accent />
          </View>
        </View>

        {members.length === 0 ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/settings')}
            style={[styles.note, { backgroundColor: colors.accentSoft, borderColor: colors.accent }]}>
            <AppText>还没有家人。先在设置里添上谁会点菜。</AppText>
          </Pressable>
        ) : null}

        <DayStrip selected={selected} onSelect={setSelected} />
        <AppText variant="heading">{describeDate(selected)}</AppText>

        {MEAL_SLOTS.map((slot) => {
          const items = dayOrders.filter((order) => order.slot === slot.id);
          const intentHere = orderIntent?.date === selected && orderIntent.slot === slot.id;
          return (
            <View key={slot.id} style={styles.slot}>
              <View style={styles.slotHead}>
                <AppText variant="strong">{slot.label}</AppText>
                <TextButton
                  label={intentHere ? '正在点' : '点菜'}
                  onPress={() => {
                    setOrderIntent({ date: selected, slot: slot.id });
                    router.push('/');
                  }}
                />
              </View>
              {items.length === 0 ? (
                <AppText variant="small" tone="secondary">
                  这顿还没有菜
                </AppText>
              ) : (
                items.map((order) => {
                  const member = members.find((item) => item.id === order.memberId);
                  const recipe = getRecipe(order.recipeId);
                  const name = recipe?.name ?? order.recipeName;
                  return (
                    <View
                      key={order.id}
                      style={[
                        styles.order,
                        {
                          backgroundColor: colors.surface,
                          borderColor: colors.border,
                          opacity: order.status === 'made' ? 0.55 : 1,
                        },
                      ]}>
                      <View style={styles.orderTop}>
                        <View style={[styles.avatar, { backgroundColor: member?.color ?? colors.accentSoft }]}>
                          <AppText>{member?.emoji ?? '🍜'}</AppText>
                        </View>
                        <View style={styles.orderCopy}>
                          <AppText variant="strong" style={order.status === 'made' ? styles.made : undefined}>
                            {name}
                          </AppText>
                          <AppText variant="small" tone="secondary">
                            {member?.name ?? '家人'} · {order.servings} 人份
                            {order.time ? ` · ${order.time}` : ''}
                            {order.note ? ` · ${order.note}` : ''}
                          </AppText>
                        </View>
                      </View>
                      <View style={styles.orderActions}>
                        <TextButton
                          label={order.status === 'made' ? '标为未做' : '做好了'}
                          onPress={() =>
                            void updateOrder(order.id, { status: order.status === 'made' ? 'planned' : 'made' })
                          }
                        />
                        <TextButton label="改期" onPress={() => setMoving(order)} />
                        <TextButton label="删除" danger onPress={() => setRemoving(order)} />
                      </View>
                    </View>
                  );
                })
              )}
            </View>
          );
        })}
      </ScrollView>

      <MoveDialog
        order={moving}
        onClose={() => setMoving(null)}
        onSave={(patch) => {
          if (!moving) return;
          void updateOrder(moving.id, patch);
          setSelected(patch.date);
          setMoving(null);
        }}
      />
      <Modal visible={removing !== null} transparent animationType="fade" onRequestClose={() => setRemoving(null)}>
        <View style={styles.backdrop}>
          <Pressable accessibilityLabel="取消删除" style={StyleSheet.absoluteFill} onPress={() => setRemoving(null)} />
          <View style={[styles.dialog, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <AppText variant="heading">从日程里拿掉？</AppText>
            <AppText tone="secondary">{removing?.recipeName} 会从这顿去掉。</AppText>
            <Button
              label="删除"
              variant="danger"
              onPress={() => {
                if (removing) void deleteOrder(removing.id);
                setRemoving(null);
              }}
            />
            <Button label="取消" variant="secondary" onPress={() => setRemoving(null)} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function MoveDialog({
  order,
  onClose,
  onSave,
}: {
  order: MealOrder | null;
  onClose: () => void;
  onSave: (patch: { date: string; slot: MealSlotId; time: string | null }) => void;
}) {
  const { colors } = useAppTheme();
  const [date, setDate] = useState(order?.date ?? todayKey());
  const [slot, setSlot] = useState<MealSlotId>(order?.slot ?? 'dinner');
  const [time, setTime] = useState(order?.time ?? '');
  const [error, setError] = useState<string | null>(null);
  const [seenId, setSeenId] = useState(order?.id);

  if (order && order.id !== seenId) {
    setSeenId(order.id);
    setDate(order.date);
    setSlot(order.slot);
    setTime(order.time ?? '');
    setError(null);
  }

  return (
    <Modal visible={order !== null} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Pressable accessibilityLabel="关闭" style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={[styles.dialog, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <AppText variant="heading">改到哪一餐</AppText>
          <DayStrip selected={date} onSelect={setDate} />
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
                    { backgroundColor: active ? colors.accent : colors.background, borderColor: active ? colors.accent : colors.border },
                  ]}>
                  <AppText variant="label" tone={active ? 'inverse' : 'default'}>
                    {item.label}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
          <TextInput
            value={time}
            onChangeText={setTime}
            placeholder="时间，可空，例如 18:30"
            placeholderTextColor={colors.textSecondary}
            style={[bodyFont, styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
          />
          {error ? (
            <AppText variant="small" tone="danger">
              {error}
            </AppText>
          ) : null}
          <Button
            label="保存"
            onPress={() => {
              const clock = parseClock(time);
              if (clock === null) {
                setError('时间写成 18:30 这样');
                return;
              }
              onSave({ date, slot, time: clock || null });
            }}
          />
          <Button label="取消" variant="secondary" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

function TextButton({
  label,
  onPress,
  accent = false,
  danger = false,
}: {
  label: string;
  onPress: () => void;
  accent?: boolean;
  danger?: boolean;
}) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      hitSlop={6}
      style={[
        styles.textButton,
        accent
          ? { backgroundColor: colors.accent, borderColor: colors.accent }
          : { borderColor: colors.border, backgroundColor: colors.surface },
      ]}>
      <AppText variant="label" tone={danger ? 'danger' : accent ? 'inverse' : 'accent'}>
        {label}
      </AppText>
    </Pressable>
  );
}

function slotRank(slot: MealSlotId): number {
  return MEAL_SLOTS.findIndex((item) => item.id === slot);
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: {
    paddingHorizontal: space.xl,
    paddingTop: space.sm,
    paddingBottom: space.xxl,
    gap: space.lg,
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: space.md,
  },
  titleCopy: { flex: 1, gap: 2 },
  titleActions: { flexDirection: 'row', gap: space.sm, paddingTop: space.sm },
  note: {
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth * 2,
    padding: space.md,
  },
  slot: { gap: space.sm },
  slotHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  order: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.md,
    padding: space.md,
    gap: space.sm + 2,
  },
  orderTop: { flexDirection: 'row', gap: space.sm + 2, alignItems: 'center' },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderCopy: { flex: 1, gap: 2 },
  made: { textDecorationLine: 'line-through' },
  orderActions: { flexDirection: 'row', gap: space.sm, flexWrap: 'wrap' },
  textButton: {
    minHeight: 32,
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth * 2,
    paddingHorizontal: space.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(20, 17, 15, 0.45)',
    justifyContent: 'flex-end',
    padding: space.md,
  },
  dialog: {
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth * 2,
    padding: space.lg,
    gap: space.md,
    marginBottom: space.md,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  chip: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.sm,
    paddingHorizontal: space.md,
    paddingVertical: space.xs + 2,
  },
  input: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.md,
    minHeight: 42,
    paddingHorizontal: space.md,
    fontSize: 15,
  },
});
