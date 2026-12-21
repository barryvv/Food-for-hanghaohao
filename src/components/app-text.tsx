import { Text, StyleSheet, type TextProps, type TextStyle } from 'react-native';

import { uiFont } from '@/theme/fonts';
import { useAppTheme } from '@/theme/app-theme';

type Variant = 'title' | 'heading' | 'body' | 'strong' | 'label' | 'small';
type Tone = 'default' | 'secondary' | 'accent' | 'danger' | 'inverse';

type Props = TextProps & {
  variant?: Variant;
  tone?: Tone;
};

export function AppText({ variant = 'body', tone = 'default', style, ...rest }: Props) {
  const { colors } = useAppTheme();
  const color: Record<Tone, string> = {
    default: colors.text,
    secondary: colors.textSecondary,
    accent: colors.accent,
    danger: colors.danger,
    inverse: colors.onAccent,
  };

  return <Text style={[uiFont, styles[variant], { color: color[tone] }, style]} {...rest} />;
}

const styles = StyleSheet.create({
  title: { fontSize: 32, lineHeight: 40, fontWeight: '700' },
  heading: { fontSize: 20, lineHeight: 28, fontWeight: '700' },
  body: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
  strong: { fontSize: 16, lineHeight: 24, fontWeight: '600' },
  label: { fontSize: 13, lineHeight: 18, fontWeight: '600' },
  small: { fontSize: 13, lineHeight: 18, fontWeight: '400' },
} satisfies Record<Variant, TextStyle>);
