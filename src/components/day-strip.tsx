import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { addDays, formatMonthDay, startOfWeek, todayKey, weekdayLabel } from '@/lib/dates';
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
          <AppText tone="accent">上一周</AppText>
        </Pressable>
        <AppText variant="small" tone="secondary">
          {formatMonthDay(start)} – {formatMonthDay(days[6] ?? start)}
        </AppText>
        <Pressable accessibilityRole="button" accessibilityLabel="下一周" hitSlop={8} onPress={() => onSelect(addDays(selected, 7))}>
          <AppText tone="accent">下一周</AppText>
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
              <AppText variant="strong" tone={active ? 'inverse' : 'default'}>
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
    gap: 10,
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  days: {
    flexDirection: 'row',
    gap: 6,
  },
  day: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 8,
    gap: 2,
  },
});
