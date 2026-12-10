import { Stack } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { useHousehold } from '@/lib/household-context';
import { MEMBER_COLORS, MEMBER_EMOJIS } from '@/lib/household-types';
import { uiFont } from '@/theme/fonts';
import { useAppTheme } from '@/theme/app-theme';

export default function SettingsScreen() {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { ready, members, addMember, deleteMember } = useHousehold();
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState<string>(MEMBER_EMOJIS[0]);
  const [color, setColor] = useState<string>(MEMBER_COLORS[0]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setError('写上名字');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await addMember({ name: trimmed, emoji, color });
      setName('');
      setSaving(false);
    } catch {
      setError('没能保存');
      setSaving(false);
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ title: '设置' }} />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}>
        <AppText variant="heading">家人</AppText>
        <AppText tone="secondary">点菜时选择是谁想吃。只存在这台手机上。</AppText>

        {members.length === 0 && ready ? (
          <AppText tone="secondary">还没有人。下面加第一位。</AppText>
        ) : (
          members.map((member) => (
            <View key={member.id} style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={[styles.avatar, { backgroundColor: member.color }]}>
                <AppText>{member.emoji}</AppText>
              </View>
              <AppText variant="strong" style={styles.name}>
                {member.name}
              </AppText>
              <Pressable accessibilityRole="button" onPress={() => void deleteMember(member.id)} hitSlop={8}>
                <AppText variant="small" tone="danger">
                  删除
                </AppText>
              </Pressable>
            </View>
          ))
        )}

        <View style={[styles.form, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <AppText variant="strong">添加家人</AppText>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="名字，例如 妈妈"
            placeholderTextColor={colors.textSecondary}
            style={[uiFont, styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
          />
          <View style={styles.chips}>
            {MEMBER_EMOJIS.map((item) => {
              const active = item === emoji;
              return (
                <Pressable
                  key={item}
                  accessibilityRole="button"
                  accessibilityLabel={`头像 ${item}`}
                  onPress={() => setEmoji(item)}
                  style={[
                    styles.emoji,
                    { borderColor: active ? colors.accent : colors.border, backgroundColor: active ? colors.accentSoft : colors.background },
                  ]}>
                  <AppText>{item}</AppText>
                </Pressable>
              );
            })}
          </View>
          <View style={styles.chips}>
            {MEMBER_COLORS.map((item) => (
              <Pressable
                key={item}
                accessibilityRole="button"
                accessibilityLabel="头像颜色"
                onPress={() => setColor(item)}
                style={[styles.swatch, { backgroundColor: item, borderColor: item === color ? colors.text : 'transparent' }]}
              />
            ))}
          </View>
          {error ? (
            <AppText variant="small" tone="danger">
              {error}
            </AppText>
          ) : null}
          <Button label={saving ? '保存中…' : '添加'} onPress={() => void save()} disabled={saving} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 12,
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
  },
  row: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { flex: 1 },
  form: { borderWidth: 1, borderRadius: 18, padding: 14, gap: 12 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    minHeight: 46,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  emoji: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swatch: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
  },
});
