export function formatDuration(totalMinutes: number, approximate = false): string {
  const minutes = Math.max(0, Math.round(totalMinutes));
  const prefix = approximate ? '约 ' : '';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  let body: string;
  if (hours <= 0) body = `${mins} 分钟`;
  else if (mins === 0) body = `${hours} 小时`;
  else body = `${hours} 小时 ${mins} 分钟`;
  return `${prefix}${body}`;
}

export function firstParam(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}
