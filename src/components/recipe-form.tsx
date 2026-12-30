import { useState } from 'react';
import { Pressable, StyleSheet, Switch, TextInput, View, type KeyboardTypeOptions } from 'react-native';

import { AppText } from '@/components/app-text';
import { DIFFICULTIES } from '@/data/types';
import {
  emptyGroup,
  emptyIngredient,
  type Draft,
  type GroupDraft,
  type IngredientDraft,
  type TextDraft,
} from '@/lib/draft';
import { bodyFont } from '@/theme/fonts';
import { radius, space } from '@/theme/spacing';
import { useAppTheme } from '@/theme/app-theme';

type Props = {
  draft: Draft;
  categories: string[];
  onChange: (draft: Draft) => void;
};

export function RecipeForm({ draft, categories, onChange }: Props) {
  const { colors } = useAppTheme();

  const set = (patch: Partial<Draft>) => onChange({ ...draft, ...patch });

  return (
    <View style={styles.form}>
      <Field label="菜名" value={draft.name} placeholder="例如：番茄炒蛋" onChangeText={(name) => set({ name })} />
      <Field
        label="类别"
        value={draft.category}
        placeholder="例如：面食"
        onChangeText={(category) => set({ category })}
      />
      {categories.length > 0 ? (
        <View style={styles.chips}>
          {categories.map((category) => {
            const selected = draft.category === category;
            return (
              <Pressable
                key={category}
                accessibilityRole="button"
                onPress={() => set({ category })}
                style={[
                  styles.chip,
                  {
                    backgroundColor: selected ? colors.accent : colors.background,
                    borderColor: selected ? colors.accent : colors.border,
                  },
                ]}>
                <AppText variant="label" tone={selected ? 'inverse' : 'default'}>
                  {category}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      ) : null}

      <Field
        label="份量（人份）"
        value={draft.servings}
        placeholder="2"
        keyboardType="number-pad"
        onChangeText={(servings) => set({ servings })}
      />

      <AppText variant="label" tone="secondary">
        用时
      </AppText>
      <View style={styles.timeRow}>
        <View style={styles.timeField}>
          <Field
            label="小时"
            value={draft.totalHours}
            placeholder="0"
            keyboardType="number-pad"
            onChangeText={(totalHours) => set({ totalHours })}
          />
        </View>
        <View style={styles.timeField}>
          <Field
            label="分钟"
            value={draft.totalMinutePart}
            placeholder="45"
            keyboardType="number-pad"
            onChangeText={(totalMinutePart) => set({ totalMinutePart })}
          />
        </View>
      </View>
      <Field
        label="动手时间（分钟）"
        value={draft.activeMinutes}
        placeholder="30"
        keyboardType="number-pad"
        onChangeText={(activeMinutes) => set({ activeMinutes })}
      />
      <View style={styles.switchRow}>
        <AppText>用时是大约的</AppText>
        <Switch
          accessibilityLabel="用时是大约的"
          value={draft.timeApproximate}
          onValueChange={(timeApproximate) => set({ timeApproximate })}
          trackColor={{ false: colors.border, true: colors.accent }}
          thumbColor={colors.onAccent}
        />
      </View>

      <AppText variant="label" tone="secondary">
        难度
      </AppText>
      <View style={styles.chips}>
        {DIFFICULTIES.map((level) => {
          const selected = draft.difficulty === level;
          return (
            <Pressable
              key={level}
              accessibilityRole="button"
              onPress={() => set({ difficulty: level })}
              style={[
                styles.chip,
                styles.difficulty,
                {
                  backgroundColor: selected ? colors.accent : colors.background,
                  borderColor: selected ? colors.accent : colors.border,
                },
              ]}>
              <AppText variant="label" tone={selected ? 'inverse' : 'default'}>
                {level}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      <Field
        label="简介"
        value={draft.summary}
        placeholder="这道菜是什么味道，适合什么时候做"
        multiline
        onChangeText={(summary) => set({ summary })}
      />

      <View style={styles.sectionHead}>
        <AppText variant="heading">食材</AppText>
        <TextAction
          label="添加一组"
          onPress={() => set({ groups: [...draft.groups, emptyGroup()] })}
        />
      </View>
      {draft.groups.map((group) => (
        <GroupEditor
          key={group.key}
          group={group}
          canRemove={draft.groups.length > 1}
          onChange={(next) =>
            set({ groups: draft.groups.map((item) => (item.key === group.key ? next : item)) })
          }
          onRemove={() => set({ groups: draft.groups.filter((item) => item.key !== group.key) })}
        />
      ))}

      <ListEditor
        title="步骤"
        addLabel="添加步骤"
        placeholder="这一步做什么"
        rows={draft.steps}
        onChange={(steps) => set({ steps })}
      />
      <ListEditor
        title="小贴士"
        addLabel="添加一条"
        placeholder="可有可无的提醒"
        rows={draft.tips}
        onChange={(tips) => set({ tips })}
        allowEmpty
      />
    </View>
  );
}

function GroupEditor({
  group,
  canRemove,
  onChange,
  onRemove,
}: {
  group: GroupDraft;
  canRemove: boolean;
  onChange: (group: GroupDraft) => void;
  onRemove: () => void;
}) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Field
        label="这一组叫什么"
        value={group.name}
        placeholder="例如：面团、浇头"
        onChangeText={(name) => onChange({ ...group, name })}
      />
      {group.items.map((item, itemIndex) => (
        <IngredientEditor
          key={item.key}
          item={item}
          index={itemIndex}
          canRemove={group.items.length > 1}
          onChange={(next) =>
            onChange({ ...group, items: group.items.map((entry) => (entry.key === item.key ? next : entry)) })
          }
          onRemove={() => onChange({ ...group, items: group.items.filter((entry) => entry.key !== item.key) })}
        />
      ))}
      <View style={styles.inlineActions}>
        <TextAction label="添加食材" onPress={() => onChange({ ...group, items: [...group.items, emptyIngredient()] })} />
        {canRemove ? <TextAction label="删除这组" danger onPress={onRemove} /> : null}
      </View>
    </View>
  );
}

function IngredientEditor({
  item,
  index,
  canRemove,
  onChange,
  onRemove,
}: {
  item: IngredientDraft;
  index: number;
  canRemove: boolean;
  onChange: (item: IngredientDraft) => void;
  onRemove: () => void;
}) {
  const { colors } = useAppTheme();
  const [open, setOpen] = useState(
    Boolean(
      item.note ||
        item.optional ||
        item.approxQuantity ||
        item.approxUnit ||
        item.altName ||
        item.altQuantity ||
        item.altUnit,
    ),
  );
  const set = (patch: Partial<IngredientDraft>) => onChange({ ...item, ...patch });

  return (
    <View style={[styles.ingredient, { borderColor: colors.border }]}>
      <View style={styles.sectionHead}>
        <AppText variant="label" tone="secondary">
          食材 {index + 1}
        </AppText>
        <View style={styles.inlineActions}>
          <TextAction label={open ? '收起' : '更多'} onPress={() => setOpen((value) => !value)} />
          {canRemove ? <TextAction label="删除" danger onPress={onRemove} /> : null}
        </View>
      </View>
      <Field label="名称" value={item.name} placeholder="中筋面粉" onChangeText={(name) => set({ name })} />
      <View style={styles.timeRow}>
        <View style={styles.timeField}>
          <Field
            label="数量"
            value={item.quantity}
            placeholder="300 或 165-170"
            onChangeText={(quantity) => set({ quantity })}
          />
        </View>
        <View style={styles.timeField}>
          <Field label="单位" value={item.unit} placeholder="g" onChangeText={(unit) => set({ unit })} />
        </View>
      </View>
      {open ? (
        <View style={styles.extra}>
          <Field label="备注" value={item.note} placeholder="抹剂子，不参与换算" onChangeText={(note) => set({ note })} />
          <View style={styles.timeRow}>
            <View style={styles.timeField}>
              <Field
                label="大约折合"
                value={item.approxQuantity}
                placeholder="20"
                onChangeText={(approxQuantity) => set({ approxQuantity })}
              />
            </View>
            <View style={styles.timeField}>
              <Field
                label="折合单位"
                value={item.approxUnit}
                placeholder="g"
                onChangeText={(approxUnit) => set({ approxUnit })}
              />
            </View>
          </View>
          <View style={styles.switchRow}>
            <AppText>可以不放</AppText>
            <Switch
              accessibilityLabel="可以不放"
              value={item.optional}
              onValueChange={(optional) => set({ optional })}
              trackColor={{ false: colors.border, true: colors.accent }}
              thumbColor={colors.onAccent}
            />
          </View>
          <Field
            label="或换成"
            value={item.altName}
            placeholder="绿豆芽"
            onChangeText={(altName) => set({ altName })}
          />
          <View style={styles.timeRow}>
            <View style={styles.timeField}>
              <Field
                label="替换数量"
                value={item.altQuantity}
                placeholder="100"
                onChangeText={(altQuantity) => set({ altQuantity })}
              />
            </View>
            <View style={styles.timeField}>
              <Field label="替换单位" value={item.altUnit} placeholder="g" onChangeText={(altUnit) => set({ altUnit })} />
            </View>
          </View>
        </View>
      ) : null}
    </View>
  );
}

function ListEditor({
  title,
  addLabel,
  placeholder,
  rows,
  onChange,
  allowEmpty = false,
}: {
  title: string;
  addLabel: string;
  placeholder: string;
  rows: TextDraft[];
  onChange: (rows: TextDraft[]) => void;
  allowEmpty?: boolean;
}) {
  return (
    <View style={styles.listBlock}>
      <View style={styles.sectionHead}>
        <AppText variant="heading">{title}</AppText>
        <TextAction
          label={addLabel}
          onPress={() => onChange([...rows, { key: `${title}_${Math.random().toString(36).slice(2, 8)}`, text: '' }])}
        />
      </View>
      {rows.map((row, index) => (
        <View key={row.key} style={styles.listRow}>
          <View style={styles.listInput}>
            <Field
              label={title === '步骤' ? `第 ${index + 1} 步` : `第 ${index + 1} 条`}
              value={row.text}
              placeholder={placeholder}
              multiline
              onChangeText={(text) => onChange(rows.map((item) => (item.key === row.key ? { ...item, text } : item)))}
            />
          </View>
          {rows.length > 1 || allowEmpty ? (
            <TextAction
              label="删除"
              danger
              onPress={() => onChange(rows.filter((item) => item.key !== row.key))}
            />
          ) : null}
        </View>
      ))}
      {rows.length === 0 ? (
        <AppText variant="small" tone="secondary">
          还没有{title}
        </AppText>
      ) : null}
    </View>
  );
}

function TextAction({ label, onPress, danger = false }: { label: string; onPress: () => void; danger?: boolean }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} hitSlop={8}>
      <AppText variant="label" tone={danger ? 'danger' : 'accent'}>
        {label}
      </AppText>
    </Pressable>
  );
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  multiline = false,
  keyboardType,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
  keyboardType?: KeyboardTypeOptions;
}) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.field}>
      <AppText variant="label" tone="secondary">
        {label}
      </AppText>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        multiline={multiline}
        keyboardType={keyboardType}
        style={[
          bodyFont,
          styles.input,
          multiline ? styles.multiline : null,
          {
            color: colors.text,
            backgroundColor: colors.background,
            borderColor: colors.border,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: space.md,
  },
  field: {
    gap: space.xs + 2,
  },
  input: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.md,
    minHeight: 42,
    paddingHorizontal: space.md,
    paddingVertical: space.sm + 2,
    fontSize: 15,
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.sm,
  },
  chip: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.sm,
    paddingHorizontal: space.md,
    paddingVertical: space.xs + 2,
  },
  difficulty: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: space.sm + 2,
  },
  timeRow: {
    flexDirection: 'row',
    gap: space.sm + 2,
  },
  timeField: {
    flex: 1,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 44,
  },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
  },
  card: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderRadius: radius.md,
    padding: space.md,
    gap: space.md,
  },
  ingredient: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: space.md,
    gap: space.sm + 2,
  },
  extra: {
    gap: space.sm + 2,
  },
  inlineActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: space.lg,
  },
  listBlock: {
    gap: space.sm + 2,
  },
  listRow: {
    gap: space.sm,
  },
  listInput: {
    flex: 1,
  },
});
