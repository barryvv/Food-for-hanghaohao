import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { radius, space } from '@/theme/spacing';
import { useAppTheme } from '@/theme/app-theme';

type Props = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
};

export function ServingsControl({ value, onChange, min = 1, max = 24 }: Props) {
  return (
    <View style={styles.row}>
      <SquareButton
        label="−"
        accessibilityLabel="减少份量"
        disabled={value <= min}
        onPress={() => onChange(value - 1)}
      />
      <AppText variant="mono" style={styles.value}>
        {value} 人份
      </AppText>
      <SquareButton
        label="+"
        accessibilityLabel="增加份量"
        disabled={value >= max}
        onPress={() => onChange(value + 1)}
      />
    </View>
  );
}

function SquareButton({
  label,
  onPress,
  disabled,
  accessibilityLabel,
}: {
  label: string;
  onPress: () => void;
  disabled: boolean;
  accessibilityLabel: string;
}) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      hitSlop={6}
      style={({ pressed }) => [
        styles.square,
        {
          backgroundColor: colors.surface,
          borderColor: colors.borderStrong,
          opacity: disabled ? 0.35 : pressed ? 0.75 : 1,
        },
      ]}>
      <AppText variant="mono">{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  value: {
    minWidth: 72,
    textAlign: 'center',
  },
  square: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth * 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
