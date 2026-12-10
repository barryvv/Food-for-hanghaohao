const WEEKDAY = ['日', '一', '二', '三', '四', '五', '六'] as const;

export function todayKey(now = new Date()): string {
  return toDateKey(now);
}

export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isDateKey(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = parseDateKey(value);
  return toDateKey(parsed) === value;
}

export function parseDateKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year || 1970, (month || 1) - 1, day || 1);
}

export function addDays(key: string, days: number): string {
  const date = parseDateKey(key);
  date.setDate(date.getDate() + days);
  return toDateKey(date);
}

/** 周一为一周的第一天。 */
export function startOfWeek(key: string): string {
  const date = parseDateKey(key);
  const weekday = date.getDay();
  const delta = weekday === 0 ? -6 : 1 - weekday;
  return addDays(key, delta);
}

export function weekdayLabel(key: string): string {
  return WEEKDAY[parseDateKey(key).getDay()] ?? '';
}

export function formatMonthDay(key: string): string {
  const date = parseDateKey(key);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

export function describeDate(key: string, today = todayKey()): string {
  const label = `${formatMonthDay(key)} 周${weekdayLabel(key)}`;
  if (key === today) return `今天 · ${label}`;
  if (key === addDays(today, 1)) return `明天 · ${label}`;
  return label;
}

export function parseClock(input: string): string | null | '' {
  const cleaned = input.trim();
  if (!cleaned) return '';
  const match = /^(\d{1,2}):(\d{2})$/.exec(cleaned);
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (hour > 23 || minute > 59) return null;
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}
