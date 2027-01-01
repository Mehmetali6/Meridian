export function parseAmount(raw: string): number | null {
  if (!raw) return null;
  const normalized = raw.replace(/\s/g, '').replace(',', '.');
  if (!/^-?\d+(\.\d+)?$/.test(normalized)) return null;
  const value = Number(normalized);
  if (!Number.isFinite(value)) return null;
  return value;
}

function fmt(value: number, opts: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat('en-US', opts).format(value);
}

export function formatUsd(value: number, precise = false): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: precise ? 6 : 2,
  }).format(value);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatRate(value: number): string {
  const decimals = value >= 100 ? 2 : value >= 10 ? 3 : value >= 1 ? 4 : 5;
  return fmt(value, { minimumFractionDigits: 2, maximumFractionDigits: decimals });
}

export function formatNumber(value: number, _lang?: string): string {
  const abs = Math.abs(value);
  const decimals = abs >= 1 ? 2 : abs >= 0.01 ? 4 : 8;
  return fmt(value, { minimumFractionDigits: 0, maximumFractionDigits: decimals });
}

export function formatPercent(value: number): string {
  return `${fmt(value, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
}

export function formatSigned(value: number, decimals = 2): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${fmt(value, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
}

export function formatSignedPct(value: number): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${fmt(value, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
}

export function formatQuantity(value: number): string {
  return fmt(value, { maximumFractionDigits: 6 });
}

export function formatRatio(value: number): string {
  return `1 : ${fmt(value, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
