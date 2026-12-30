import { Stack } from 'expo-router';
import { useState } from 'react';
import { Platform, Pressable, ScrollView, Share, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { defaultFamilyApiBaseUrl } from '@/lib/family-session';
import { useHousehold } from '@/lib/household-context';
import { MEMBER_COLORS, MEMBER_EMOJIS } from '@/lib/household-types';
import { bodyFont } from '@/theme/fonts';
import { radius, space } from '@/theme/spacing';
import { useAppTheme } from '@/theme/app-theme';

export default function SettingsScreen() {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const {
    ready,
    members,
    addMember,
    deleteMember,
    familySession,
    familySyncing,
    familyError,
    createFamilyShare,
    joinFamilyShare,
    leaveFamilyShare,
    syncFamilyNow,
  } = useHousehold();
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState<string>(MEMBER_EMOJIS[0]);
  const [color, setColor] = useState<string>(MEMBER_COLORS[0]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [displayName, setDisplayName] = useState(familySession?.displayName ?? '');
  const [householdName, setHouseholdName] = useState('我们家');
  const [inviteCode, setInviteCode] = useState('');
  const [apiBaseUrl, setApiBaseUrl] = useState(familySession?.apiBaseUrl ?? defaultFamilyApiBaseUrl());
  const [shareBusy, setShareBusy] = useState(false);
  const [shareMessage, setShareMessage] = useState<string | null>(null);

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

  const resolveApiBaseUrl = () =>
    Platform.OS === 'web' ? defaultFamilyApiBaseUrl() : apiBaseUrl;

  const createShare = async () => {
    setShareBusy(true);
    setShareMessage(null);
    try {
      const session = await createFamilyShare({
        displayName,
        householdName,
        apiBaseUrl: resolveApiBaseUrl(),
      });
      setShareMessage(`已创建。邀请码 ${session.inviteCode}`);
    } catch (err) {
      setShareMessage(err instanceof Error ? err.message : '创建失败');
    } finally {
      setShareBusy(false);
    }
  };

  const joinShare = async () => {
    setShareBusy(true);
    setShareMessage(null);
    try {
      const session = await joinFamilyShare({
        displayName,
        inviteCode,
        apiBaseUrl: resolveApiBaseUrl(),
      });
      setShareMessage(`已加入「${session.householdName}」`);
    } catch (err) {
      setShareMessage(err instanceof Error ? err.message : '加入失败');
    } finally {
      setShareBusy(false);
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ title: '设置' }} />
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + space.xl }]}>
        <AppText variant="heading">家庭共享</AppText>
        <AppText tone="secondary">
          创建或加入后，点菜和日程会同步到同一份家庭本。没联网时仍可在本机用。
        </AppText>

        {familySession ? (
          <View style={[styles.form, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <AppText variant="strong">{familySession.householdName}</AppText>
            <AppText variant="strong">邀请码 {familySession.inviteCode}</AppText>
            <AppText tone="secondary" variant="small">
              我是 {familySession.displayName}
              {familySession.lastSyncedAt
                ? ` · 上次同步 ${new Date(familySession.lastSyncedAt).toLocaleString('zh-CN')}`
                : ''}
            </AppText>
            {familySyncing ? <AppText variant="small">正在同步…</AppText> : null}
            {familyError ? (
              <AppText variant="small" tone="danger">
                {familyError}
              </AppText>
            ) : null}
            <View style={styles.rowActions}>
              <Button
                label="分享邀请码"
                variant="ghost"
                onPress={() =>
                  void Share.share({
                    message: `来加入我们的家常菜单家庭本。邀请码：${familySession.inviteCode}`,
                  })
                }
              />
              <Button
                label={familySyncing ? '同步中…' : '立即同步'}
                onPress={() => void syncFamilyNow().catch(() => undefined)}
                disabled={familySyncing}
              />
            </View>
            <Button label="退出家庭共享" variant="ghost" onPress={() => void leaveFamilyShare()} />
          </View>
        ) : (
          <View style={[styles.form, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <AppText variant="strong">还没加入家庭</AppText>
            <TextInput
              value={displayName}
              onChangeText={setDisplayName}
              placeholder="你的名字，例如 爸爸"
              placeholderTextColor={colors.textSecondary}
              style={[bodyFont, styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
            />
            <TextInput
              value={householdName}
              onChangeText={setHouseholdName}
              placeholder="家庭名称，例如 我们家"
              placeholderTextColor={colors.textSecondary}
              style={[bodyFont, styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
            />
            <TextInput
              value={inviteCode}
              onChangeText={setInviteCode}
              autoCapitalize="characters"
              placeholder="加入时填写邀请码"
              placeholderTextColor={colors.textSecondary}
              style={[bodyFont, styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
            />
            {Platform.OS === 'web' ? (
              <AppText variant="small" tone="secondary">
                网页版默认连本站同步服务，一般不用改地址。
              </AppText>
            ) : (
              <>
                <TextInput
                  value={apiBaseUrl}
                  onChangeText={setApiBaseUrl}
                  autoCapitalize="none"
                  autoCorrect={false}
                  placeholder="同步服务地址"
                  placeholderTextColor={colors.textSecondary}
                  style={[bodyFont, styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
                />
                <AppText variant="small" tone="secondary">
                  默认连本机同步服务。真机请改成电脑局域网地址或已部署的家庭共享服务。
                </AppText>
              </>
            )}
            {shareMessage ? (
              <AppText variant="small" tone={shareMessage.includes('失败') || shareMessage.includes('找不到') ? 'danger' : 'accent'}>
                {shareMessage}
              </AppText>
            ) : null}
            <View style={styles.rowActions}>
              <Button label={shareBusy ? '处理中…' : '创建家庭'} onPress={() => void createShare()} disabled={shareBusy} />
              <Button
                label="加入家庭"
                variant="ghost"
                onPress={() => void joinShare()}
                disabled={shareBusy}
              />
            </View>
          </View>
        )}

        <AppText variant="heading">家人</AppText>
        <AppText tone="secondary">
          {familySession ? '共享家庭里大家都能看到这些人。' : '点菜时选择是谁想吃。只存在这台手机上，直到开启家庭共享。'}
        </AppText>

        {members.length === 0 && ready ? (
          <AppText tone="secondary">还没有人。下面加第一位，或先创建/加入家庭。</AppText>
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
                <AppText variant="label" tone="danger">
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
            style={[bodyFont, styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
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
                style={[styles.swatch, { backgroundColor: item, borderColor: item === color ? colors.text : colors.border }]}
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
    paddingHorizontal: space.xl,
    paddingTop: space.md,
    gap: space.md,
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
  },
  row: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.md,
    padding: space.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm + 2,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { flex: 1 },
  form: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.md,
    padding: space.md,
    gap: space.md,
  },
  input: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.md,
    minHeight: 42,
    paddingHorizontal: space.md,
    fontSize: 15,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  emoji: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth * 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swatch: {
    width: 28,
    height: 28,
    borderRadius: radius.sm,
    borderWidth: StyleSheet.hairlineWidth * 2,
  },
  rowActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.sm,
  },
});
