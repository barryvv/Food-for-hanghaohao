import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { addDays, formatMonthDay, startOfWeek, todayKey, weekdayLabel } from '@/lib/dates';
import { radius, space } from '@/theme/spacing';
import { useAppTheme } from '@/theme/app-theme';

export function DayStrip({ selected, onSelect }: { selected: string; onSelect: (date: string) => void }) {
  const { colors } = useAppTheme();
  const today = todayKey();
  const start = startOfWeek(selected);
  const days = Array.from({ length: 7 }, (_, index) => addDays(start, index));

  return (
    <View style={styles.wrap}>
      <View style={styles.nav}>
        <Pressable accessibilityRole="button" accessibilityLabel="上一周" hitSlop={8} onPress={() => onSelect(addDays(selected, -7))}>
          <AppText variant="label" tone="accent">
            ← 上周
          </AppText>
        </Pressable>
        <AppText variant="mono" tone="secondary">
          {formatMonthDay(start)} – {formatMonthDay(days[6] ?? start)}
        </AppText>
        <Pressable accessibilityRole="button" accessibilityLabel="下一周" hitSlop={8} onPress={() => onSelect(addDays(selected, 7))}>
          <AppText variant="label" tone="accent">
            下周 →
          </AppText>
        </Pressable>
      </View>
      <View style={styles.days}>
        {days.map((day) => {
          const active = day === selected;
          return (
            <Pressable
              key={day}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => onSelect(day)}
              style={[
                styles.day,
                {
                  backgroundColor: active ? colors.accent : colors.surface,
                  borderColor: day === today && !active ? colors.accent : colors.border,
                },
              ]}>
              <AppText variant="label" tone={active ? 'inverse' : 'secondary'}>
                {weekdayLabel(day)}
              </AppText>
              <AppText variant="mono" tone={active ? 'inverse' : 'default'}>
                {Number(day.slice(-2))}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: space.sm,
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  days: {
    flexDirection: 'row',
    gap: space.xs,
  },
  day: {
    flex: 1,
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.sm,
    alignItems: 'center',
    paddingVertical: space.sm,
    gap: 2,
  },
});
