import { useState } from 'react';
import { Field, ResultPanel, ResultRow, Hint } from './ui';
import { parseAmount, formatUsd } from '@/lib/format';
import { useLang } from '@/lib/i18n';
import type { MarketState } from '@/lib/markets';

type Row = { key: string; qty: string };

const LABELS: Record<string, string> = {
  gram: 'Gold Grams',
  quarter: 'Quarter Gold Units',
  half: 'Half Gold Units',
  full: 'Full Gold Units',
  gram22: '22K Bullion Grams',
};

/** Gram weights relative to one gram of pure gold content. */
const MULT: Record<string, number> = {
  gram: 1,
  quarter: 1.75,
  half: 3.5,
  full: 7.0,
  gram22: 0.916,
};

export function GoldSavingsCalculator({ state }: { state: MarketState }) {
  const { t } = useLang();

  const [rows, setRows] = useState<Row[]>([
    { key: 'gram', qty: '' },
    { key: 'quarter', qty: '' },
    { key: 'half', qty: '' },
    { key: 'full', qty: '' },
    { key: 'gram22', qty: '' },
  ]);

  const setQty = (key: string) => (qty: string) =>
    setRows((r) => r.map((row) => (row.key === key ? { ...row, qty } : row)));

  const hasAny = rows.some((r) => {
    const q = parseAmount(r.qty);
    return q !== null && q > 0;
  });

  let totalUsd: number | null = null;
  if (hasAny) {
    totalUsd = 0;
    for (const row of rows) {
      const q = parseAmount(row.qty);
      if (q !== null && q > 0) {
        totalUsd += q * MULT[row.key] * (state.xauUsd / 31.1035);
      }
    }
  }

  return (
    <div>
      <div className="space-y-4">
        {rows.map((row) => (
          <Field
            key={row.key}
            label={LABELS[row.key]}
            value={row.qty}
            onChange={setQty(row.key)}
            placeholder="0"
            suffix={t.calc.units}
          />
        ))}
      </div>

      {!hasAny && <Hint text={t.calc.hintGoldSavings} />}

      {totalUsd !== null && (
        <ResultPanel>
          <ResultRow label={t.calc.goldTotalTry} value={formatUsd(totalUsd)} />
          {state.usingFallback && <p className="pt-2 text-xs text-amber-400/80">{t.refreshError}</p>}
        </ResultPanel>
      )}
    </div>
  );
}
