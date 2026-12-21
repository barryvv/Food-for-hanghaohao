import type { Amount, Quantity } from '@/data/types';

const DISCRETE_UNITS = new Set([
  '根',
  '瓣',
  '个',
  '只',
  '颗',
  '片',
  '棵',
  '条',
  '块',
  '勺',
  '茶匙',
  '汤匙',
]);

export function parseQuantityInput(input: string): Quantity | null {
  const cleaned = input.trim().replace(/[～–—]/g, '-').replace(/\s+/g, '');
  if (!cleaned) return null;

  const range = /^(\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)$/.exec(cleaned);
  if (range) {
    const start = Number(range[1]);
    const end = Number(range[2]);
    if (start <= 0 || end <= 0) return null;
    return start <= end ? [start, end] : [end, start];
  }

  if (!/^\d+(?:\.\d+)?$/.test(cleaned)) return null;
  const value = Number(cleaned);
  return value > 0 ? value : null;
}

function isRange(quantity: Quantity): quantity is readonly [number, number] {
  return Array.isArray(quantity);
}

export function formatQuantity(quantity: Quantity): string {
  const text = (value: number) => {
    const rounded = Math.round(value * 1000) / 1000;
    return Number.isInteger(rounded) ? String(rounded) : String(rounded);
  };
  if (isRange(quantity)) {
    return `${text(quantity[0])}–${text(quantity[1])}`;
  }
  return text(quantity);
}

function multiply(quantity: Quantity, factor: number): Quantity {
  if (isRange(quantity)) {
    return [quantity[0] * factor, quantity[1] * factor];
  }
  return quantity * factor;
}

/** 按倍数放大，不做四舍五入。采购清单会先加总再统一取整。 */
export function scaleQuantity(quantity: Quantity, factor: number): Quantity {
  if (factor === 1) return isRange(quantity) ? [quantity[0], quantity[1]] : quantity;
  return multiply(quantity, factor);
}

export function sumQuantities(values: readonly Quantity[]): Quantity {
  let start = 0;
  let end = 0;
  for (const value of values) {
    if (isRange(value)) {
      start += value[0];
      end += value[1];
    } else {
      start += value;
      end += value;
    }
  }
  if (start === end) return start;
  return [start, end];
}

function roundNumber(value: number, unit: string): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  if (DISCRETE_UNITS.has(unit)) {
    if (value < 1) return 0.5;
    return Math.max(1, Math.round(value));
  }
  if (value >= 100) return Math.round(value);
  if (value >= 10) return Math.round(value * 2) / 2;
  return Math.round(value * 10) / 10;
}

export function roundQuantity(quantity: Quantity, unit: string): Quantity {
  if (isRange(quantity)) {
    let start = roundNumber(quantity[0], unit);
    let end = roundNumber(quantity[1], unit);
    if (start > end) {
      const swap = start;
      start = end;
      end = swap;
    }
    if (start === end) return start || end;
    return [start, end];
  }
  return roundNumber(quantity, unit);
}

function joinUnit(quantityText: string, unit: string): string {
  if (unit === '适量') return '适量';
  const latin = /^[a-zA-Z°%]+$/.test(unit);
  return latin ? `${quantityText}${unit}` : `${quantityText} ${unit}`;
}

/** factor 为 1 时保留录入的原始数字，不另做四舍五入。 */
export function displayAmount(amount: Amount | undefined, factor = 1): string {
  if (!amount) return '';
  if (amount.unit === '适量') return '适量';
  const quantity =
    factor === 1 ? amount.quantity : roundQuantity(multiply(amount.quantity, factor), amount.unit);
  const text = formatQuantity(quantity);
  if (!text || text === '0') return '';
  return joinUnit(text, amount.unit);
}
