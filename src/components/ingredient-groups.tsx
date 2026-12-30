import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import type { IngredientGroup } from '@/data/types';
import { displayAmount } from '@/lib/amount';
import { radius, space } from '@/theme/spacing';
import { useAppTheme } from '@/theme/app-theme';

export function IngredientGroups({ groups, factor }: { groups: IngredientGroup[]; factor: number }) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.wrap}>
      {groups.map((group) => (
        <View key={group.name} style={[styles.group, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <AppText variant="label" tone="secondary">
            {group.name}
          </AppText>
          {group.items.map((item, index) => {
            const primary = displayAmount(item.amount, factor);
            const approx = item.approx ? displayAmount(item.approx, factor) : '';
            const altAmount = item.alternative?.amount ? displayAmount(item.alternative.amount, factor) : '';
            return (
              <View
                key={`${item.name}-${index}`}
                style={[
                  styles.row,
                  index > 0 ? { borderTopColor: colors.border, borderTopWidth: StyleSheet.hairlineWidth } : null,
                ]}>
                <View style={styles.nameCol}>
                  <AppText>
                    {item.name}
                    {item.optional ? <AppText tone="secondary">（可选）</AppText> : null}
                  </AppText>
                  {item.note ? (
                    <AppText variant="small" tone="secondary">
                      {item.note}
                    </AppText>
                  ) : null}
                  {item.alternative ? (
                    <AppText variant="small" tone="secondary">
                      或 {item.alternative.name}
                      {altAmount ? ` ${altAmount}` : ''}
                    </AppText>
                  ) : null}
                </View>
                <View style={styles.amountCol}>
                  {primary ? <AppText variant="mono">{primary}</AppText> : null}
                  {approx ? (
                    <AppText variant="small" tone="muted">
                      约 {approx}
                    </AppText>
                  ) : null}
                </View>
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: space.md,
  },
  group: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.md,
    paddingHorizontal: space.md,
    paddingTop: space.md,
    paddingBottom: space.xs,
    gap: space.xs,
  },
  row: {
    flexDirection: 'row',
    gap: space.md,
    paddingVertical: space.sm + 2,
  },
  nameCol: {
    flex: 1,
    gap: 2,
  },
  amountCol: {
    alignItems: 'flex-end',
    gap: 2,
  },
});
