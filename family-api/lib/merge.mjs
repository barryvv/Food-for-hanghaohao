function isRecord(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function text(value) {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

function stamp(value, fallback) {
  return typeof value === 'string' && value.trim() ? value : fallback;
}

function sanitizeMember(value) {
  if (!isRecord(value) || typeof value.id !== 'string' || !value.id.trim()) return null;
  const name = text(value.name);
  if (!name) return null;
  const now = new Date().toISOString();
  return {
    id: value.id.trim(),
    name,
    emoji: text(value.emoji) ?? '🍜',
    color: text(value.color) ?? '#C4452D',
    createdAt: stamp(value.createdAt, now),
    updatedAt: stamp(value.updatedAt, now),
    deletedAt: text(value.deletedAt),
  };
}

function sanitizeOrder(value) {
  if (!isRecord(value) || typeof value.id !== 'string' || !value.id.trim()) return null;
  const recipeId = text(value.recipeId);
  const recipeName = text(value.recipeName);
  const date = text(value.date);
  const slot = text(value.slot);
  const memberId = text(value.memberId);
  if (!recipeId || !recipeName || !date || !slot || !memberId) return null;
  if (typeof value.servings !== 'number' || !Number.isFinite(value.servings) || value.servings <= 0) return null;
  if (value.status !== 'planned' && value.status !== 'made') return null;
  const now = new Date().toISOString();
  return {
    id: value.id.trim(),
    recipeId,
    recipeName,
    date,
    slot,
    time: text(value.time),
    memberId,
    note: text(value.note),
    servings: Math.round(value.servings),
    status: value.status,
    createdAt: stamp(value.createdAt, now),
    updatedAt: stamp(value.updatedAt, now),
    deletedAt: text(value.deletedAt),
  };
}

function sanitizeCheck(value) {
  if (!isRecord(value) || typeof value.id !== 'string' || !value.id.trim()) return null;
  const rangeStart = text(value.rangeStart);
  const rangeEnd = text(value.rangeEnd);
  const itemKey = text(value.itemKey);
  if (!rangeStart || !rangeEnd || !itemKey || typeof value.checked !== 'boolean') return null;
  return {
    id: value.id.trim(),
    rangeStart,
    rangeEnd,
    itemKey,
    checked: value.checked,
    updatedAt: stamp(value.updatedAt, new Date().toISOString()),
  };
}

export function emptyDocument() {
  return { version: 1, members: [], orders: [], shoppingChecks: [] };
}

export function sanitizeDocument(value) {
  if (!isRecord(value)) return emptyDocument();
  return {
    version: 1,
    members: Array.isArray(value.members) ? value.members.map(sanitizeMember).filter(Boolean) : [],
    orders: Array.isArray(value.orders) ? value.orders.map(sanitizeOrder).filter(Boolean) : [],
    shoppingChecks: Array.isArray(value.shoppingChecks) ? value.shoppingChecks.map(sanitizeCheck).filter(Boolean) : [],
  };
}

function mergeById(local, remote) {
  const map = new Map();
  for (const item of local) map.set(item.id, item);
  for (const item of remote) {
    const existing = map.get(item.id);
    if (!existing || item.updatedAt > existing.updatedAt) map.set(item.id, item);
  }
  return [...map.values()];
}

export function mergeDocuments(local, remote) {
  const left = sanitizeDocument(local);
  const right = sanitizeDocument(remote);
  return {
    version: 1,
    members: mergeById(left.members, right.members),
    orders: mergeById(left.orders, right.orders),
    shoppingChecks: mergeById(left.shoppingChecks, right.shoppingChecks),
  };
}
