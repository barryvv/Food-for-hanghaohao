import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { RecipeForm } from '@/components/recipe-form';
import { StateView } from '@/components/state-view';
import { draftToRecipe, emptyDraft, recipeToDraft, type Draft } from '@/lib/draft';
import { firstParam } from '@/lib/format';
import { useRecipes } from '@/lib/recipes-context';
import { radius, space } from '@/theme/spacing';
import { useAppTheme } from '@/theme/app-theme';

export default function EditScreen() {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ id: string; from?: string }>();
  const id = firstParam(params.id);
  const from = firstParam(params.from);
  const isNew = !id || id === 'new';
  const { ready, recipes, getRecipe, addRecipe, updateRecipe, deleteRecipe } = useRecipes();
  const seed = useMemo(
    () => (ready ? createSeed(isNew, id, from, getRecipe) : null),
    // Seed once when storage is ready. Later edits live in component state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ready, isNew, id, from],
  );
  const [edited, setEdited] = useState<Draft | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const draft = edited ?? seed?.draft ?? null;
  const forked = seed?.forked ?? false;
  const missing = seed?.missing ?? false;

  const editingUser = Boolean(id && !isNew && seed && !seed.forked && !seed.missing);
  const categories = [...new Set(recipes.map((recipe) => recipe.category))].sort((a, b) =>
    a.localeCompare(b, 'zh-Hans-CN'),
  );

  const save = async () => {
    if (!draft || saving) return;
    const result = draftToRecipe(draft);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setSaving(true);
    setError(null);
    try {
      if (editingUser && id) {
        await updateRecipe(id, result.recipe);
        router.replace({ pathname: '/recipe/[id]', params: { id } });
        return;
      }
      const created = await addRecipe(result.recipe);
      router.replace({ pathname: '/recipe/[id]', params: { id: created.id } });
    } catch {
      setError('没能保存，请再试一次');
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!id || saving) return;
    setSaving(true);
    setConfirmDelete(false);
    try {
      await deleteRecipe(id);
      router.replace('/');
    } catch {
      setError('没能删除，请再试一次');
      setSaving(false);
    }
  };

  if (!ready || (!draft && !missing)) return <StateView title="正在准备表格" />;
  if (missing || !draft) {
    return <StateView title="找不到这道菜" actionLabel="回菜单" onAction={() => router.replace('/')} />;
  }

  const title = editingUser ? '编辑菜谱' : '新菜谱';

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ title }} />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 140 }]}>
        {forked ? (
          <View style={[styles.note, { backgroundColor: colors.accentSoft, borderColor: colors.accent }]}>
            <AppText variant="small">保存后会变成你自己的一道菜，内置的原菜谱不会改。</AppText>
          </View>
        ) : null}
        <RecipeForm draft={draft} categories={categories} onChange={setEdited} />
        {editingUser ? (
          <Button label="删除这道菜" variant="danger" onPress={() => setConfirmDelete(true)} disabled={saving} />
        ) : null}
      </ScrollView>
      <View
        style={[
          styles.bar,
          {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
            paddingBottom: insets.bottom + space.md,
          },
        ]}>
        {error ? (
          <AppText variant="small" tone="danger">
            {error}
          </AppText>
        ) : null}
        <Button label={saving ? '保存中…' : '保存菜谱'} onPress={() => void save()} disabled={saving} />
      </View>

      <Modal visible={confirmDelete} transparent animationType="fade" onRequestClose={() => setConfirmDelete(false)}>
        <View style={styles.backdrop}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="取消删除"
            style={StyleSheet.absoluteFill}
            onPress={() => setConfirmDelete(false)}
          />
          <View style={[styles.dialog, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <AppText variant="heading">删除这道菜？</AppText>
            <AppText tone="secondary">删掉之后，它只从这台手机上消失。</AppText>
            <Button label="删除" variant="danger" onPress={() => void remove()} />
            <Button label="取消" variant="secondary" onPress={() => setConfirmDelete(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

function createSeed(
  isNew: boolean,
  id: string | undefined,
  from: string | undefined,
  getRecipe: ReturnType<typeof useRecipes>['getRecipe'],
): { draft: Draft; forked: boolean; missing: boolean } {
  if (!isNew && id) {
    const existing = getRecipe(id);
    if (!existing) return { draft: emptyDraft(), forked: false, missing: true };
    return {
      draft: recipeToDraft(existing),
      forked: existing.origin === 'builtin',
      missing: false,
    };
  }
  if (from) {
    const source = getRecipe(from);
    if (source) return { draft: recipeToDraft(source), forked: true, missing: false };
  }
  return { draft: emptyDraft(), forked: false, missing: false };
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: space.xl,
    paddingTop: space.md,
    gap: space.lg,
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
  },
  note: {
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth * 2,
    padding: space.md,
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
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(20, 17, 15, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.xl,
  },
  dialog: {
    width: '100%',
    maxWidth: 380,
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth * 2,
    padding: space.lg,
    gap: space.md,
  },
});
