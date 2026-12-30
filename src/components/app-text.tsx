import { Text, StyleSheet, type TextProps, type TextStyle } from 'react-native';

import { bodyFont, monoFont } from '@/theme/fonts';
import { useAppTheme } from '@/theme/app-theme';

type Variant = 'title' | 'heading' | 'body' | 'strong' | 'label' | 'small' | 'mono';
type Tone = 'default' | 'secondary' | 'muted' | 'accent' | 'danger' | 'inverse';

type Props = TextProps & {
  variant?: Variant;
  tone?: Tone;
};

const monoVariants = new Set<Variant>(['title', 'heading', 'label', 'small', 'mono']);

export function AppText({ variant = 'body', tone = 'default', style, ...rest }: Props) {
  const { colors } = useAppTheme();
  const color: Record<Tone, string> = {
    default: colors.text,
    secondary: colors.textSecondary,
    muted: colors.textMuted,
    accent: colors.accent,
    danger: colors.danger,
    inverse: colors.onAccent,
  };

  const font = monoVariants.has(variant) ? monoFont : bodyFont;

  return <Text style={[font, styles[variant], { color: color[tone] }, style]} {...rest} />;
}

const styles = StyleSheet.create({
  title: { fontSize: 26, lineHeight: 34, fontWeight: '600', letterSpacing: 0.2 },
  heading: { fontSize: 17, lineHeight: 24, fontWeight: '600', letterSpacing: 0.15 },
  body: { fontSize: 16, lineHeight: 26, fontWeight: '400' },
  strong: { fontSize: 16, lineHeight: 24, fontWeight: '600' },
  label: { fontSize: 12, lineHeight: 16, fontWeight: '600', letterSpacing: 0.4, textTransform: 'none' },
  small: { fontSize: 12, lineHeight: 18, fontWeight: '400', letterSpacing: 0.2 },
  mono: { fontSize: 14, lineHeight: 20, fontWeight: '500', letterSpacing: 0.2 },
} satisfies Record<Variant, TextStyle>);
