import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { RecipeCard } from '@/components/recipe-card';
import { useHousehold } from '@/lib/household-context';
import { mealSlotLabel } from '@/lib/household-types';
import { describeDate } from '@/lib/dates';
import { useRecipes } from '@/lib/recipes-context';
import { uiFont } from '@/theme/fonts';
import { useAppTheme } from '@/theme/app-theme';

type Filter =
  | { kind: 'all' }
  | { kind: 'mine' }
  | { kind: 'category'; name: string }
  | { kind: 'source'; author: string };

/** 常用分类靠前，其余按拼音排。 */
const CATEGORY_PRIORITY = ['西餐', '家常菜', '面食', '主食', '汤羹', '凉菜', '烘焙', '甜品'];

function isSameFilter(a: Filter, b: Filter): boolean {
  if (a.kind !== b.kind) return false;
  if (a.kind === 'category' && b.kind === 'category') return a.name === b.name;
  if (a.kind === 'source' && b.kind === 'source') return a.author === b.author;
  return true;
}

function sortCategories(names: string[]): string[] {
  return [...names].sort((a, b) => {
    const ai = CATEGORY_PRIORITY.indexOf(a);
    const bi = CATEGORY_PRIORITY.indexOf(b);
    if (ai !== -1 || bi !== -1) {
      if (ai === -1) return 1;
      if (bi === -1) return -1;
      return ai - bi;
    }
    return a.localeCompare(b, 'zh-Hans-CN');
  });
}

export default function MenuScreen() {
  const { colors, preferenceLabel, cyclePreference } = useAppTheme();
  const { recipes } = useRecipes();
  const { orderIntent, setOrderIntent } = useHousehold();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>({ kind: 'all' });

  const categories = useMemo(() => {
    const names = new Set(recipes.map((recipe) => recipe.category));
    return sortCategories([...names]);
  }, [recipes]);

  const sourceAuthors = useMemo(() => {
    const authors = new Set<string>();
    for (const recipe of recipes) {
      const author = recipe.source?.author?.trim();
      if (author) authors.add(author);
    }
    return [...authors].sort((a, b) => a.localeCompare(b, 'zh-Hans-CN'));
  }, [recipes]);

  const hasMine = recipes.some((recipe) => recipe.origin === 'user');

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return recipes.filter((recipe) => {
      if (filter.kind === 'mine' && recipe.origin !== 'user') return false;
      if (filter.kind === 'category' && recipe.category !== filter.name) return false;
      if (filter.kind === 'source' && recipe.source?.author !== filter.author) return false;
      if (!keyword) return true;
      const haystack = [
        recipe.name,
        recipe.category,
        recipe.summary,
        recipe.source?.author ?? '',
        recipe.source?.title ?? '',
        ...recipe.ingredientGroups.flatMap((group) =>
          group.items.flatMap((item) => [item.name, item.alternative?.name ?? '']),
        ),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(keyword);
    });
  }, [filter, query, recipes]);

  const chips: { key: string; label: string; filter: Filter }[] = [
    { key: 'all', label: '全部', filter: { kind: 'all' } },
    ...categories.map((name) => ({
      key: `cat-${name}`,
      label: name,
      filter: { kind: 'category' as const, name },
    })),
    ...sourceAuthors.map((author) => ({
      key: `src-${author}`,
      label: author,
      filter: { kind: 'source' as const, author },
    })),
  ];
  if (hasMine) chips.splice(1, 0, { key: 'mine', label: '我的', filter: { kind: 'mine' } });

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <View style={styles.titleCopy}>
            <AppText variant="title">家常菜单</AppText>
            <AppText tone="secondary">
              {filter.kind === 'all' && !query.trim()
                ? `共 ${recipes.length} 道菜`
                : `${filtered.length} / ${recipes.length} 道菜`}
            </AppText>
          </View>
          <View style={styles.titleActions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`外观：${preferenceLabel}，点按切换`}
              onPress={cyclePreference}
              style={[styles.quietButton, { borderColor: colors.border, backgroundColor: colors.surface }]}>
              <AppText variant="small">{preferenceLabel}</AppText>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="添加菜谱"
              onPress={() => router.push({ pathname: '/edit/[id]', params: { id: 'new' } })}
              style={[styles.addButton, { backgroundColor: colors.accent }]}>
              <AppText variant="small" tone="inverse">
                添加
              </AppText>
            </Pressable>
          </View>
        </View>

        {orderIntent ? (
          <View style={[styles.intent, { backgroundColor: colors.accentSoft }]}>
            <AppText style={styles.intentCopy}>
              正在为{describeDate(orderIntent.date)}的{mealSlotLabel(orderIntent.slot)}点菜
            </AppText>
            <Pressable accessibilityRole="button" onPress={() => setOrderIntent(null)} hitSlop={8}>
              <AppText variant="small" tone="accent">
                取消
              </AppText>
            </Pressable>
          </View>
        ) : null}

        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="搜索菜名、食材或来源"
          placeholderTextColor={colors.textSecondary}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          style={[
            uiFont,
            styles.search,
            { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
          style={styles.chipsScroll}>
          {chips.map((chip) => {
            const selected = isSameFilter(filter, chip.filter);
            return (
              <Pressable
                key={chip.key}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => setFilter(chip.filter)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: selected ? colors.accent : colors.surface,
                    borderColor: selected ? colors.accent : colors.border,
                  },
                ]}>
                <AppText variant="small" tone={selected ? 'inverse' : 'default'}>
                  {chip.label}
                </AppText>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.cardSlot}>
            <RecipeCard recipe={item} />
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <AppText variant="heading" style={styles.center}>
              {recipes.length === 0 ? '还没有菜谱' : '没有找到相关菜谱'}
            </AppText>
            <AppText tone="secondary" style={styles.center}>
              {recipes.length === 0 ? '点右上角「添加」，写下你自己的第一道菜。' : '换个词，或者自己添一道。'}
            </AppText>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
    gap: 14,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  titleCopy: {
    flex: 1,
    gap: 2,
  },
  titleActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 6,
  },
  intent: {
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  intentCopy: {
    flex: 1,
  },
  quietButton: {
    minHeight: 36,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButton: {
    minHeight: 36,
    borderRadius: 999,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  search: {
    borderWidth: 1,
    borderRadius: 14,
    minHeight: 46,
    paddingHorizontal: 14,
    fontSize: 16,
  },
  chipsScroll: {
    marginHorizontal: -20,
  },
  chips: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  cardSlot: {
    marginBottom: 12,
  },
  empty: {
    paddingTop: 48,
    paddingHorizontal: 12,
    gap: 8,
  },
  center: {
    textAlign: 'center',
  },
});
